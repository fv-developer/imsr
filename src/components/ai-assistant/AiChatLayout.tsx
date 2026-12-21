"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ChatMessage,
  Conversation,
  FeedbackValue,
} from "@/types/ai-assistant";
import {
  DEFAULT_SUGGESTED_PROMPTS,
  INITIAL_CONVERSATIONS,
  streamMockAiResponse,
} from "@/services/mockAiService";
import AiSidebar from "./AiSidebar";
import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import { cn } from "@/lib/utils";

function formatNowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function generateTitleFromPrompt(prompt: string): string {
  const cleaned = prompt.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 44) return cleaned;
  return `${cleaned.slice(0, 44).trim()}...`;
}

const DAILY_QUOTA_LIMIT = 15;

export default function AiChatLayout() {
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS
  );
  // Start on Welcome Screen (null = new empty chat) so stakeholders see the empty state immediately,
  // while sample conversations are ready in the left sidebar!
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoadingConversation, setIsLoadingConversation] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [dailyQuotaUsed, setDailyQuotaUsed] = useState(0);

  const abortStreamRef = useRef<(() => void) | null>(null);

  // Restore theme preference & today's daily quota usage for the AI workspace
  useEffect(() => {
    try {
      const saved = localStorage.getItem("imsr-ai-theme");
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
      }
      const todayKey = `imsr-ai-quota-${new Date().toISOString().slice(0, 10)}`;
      const savedQuota = Number(localStorage.getItem(todayKey) || "0");
      if (!Number.isNaN(savedQuota) && savedQuota >= 0) {
        setDailyQuotaUsed(Math.min(savedQuota, DAILY_QUOTA_LIMIT));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("imsr-ai-theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const stopGenerating = useCallback(() => {
    if (abortStreamRef.current) {
      abortStreamRef.current();
      abortStreamRef.current = null;
    }
    setIsStreaming(false);
    setConversations((prev) =>
      prev.map((conv) => ({
        ...conv,
        messages: conv.messages.map((m) =>
          m.isStreaming
            ? {
                ...m,
                isStreaming: false,
                content:
                  m.content.trim() ||
                  "*Response generation stopped by user.*",
              }
            : m
        ),
      }))
    );
  }, []);

  // Cleanup active stream on unmount
  useEffect(() => {
    return () => {
      if (abortStreamRef.current) {
        abortStreamRef.current();
      }
    };
  }, []);

  const handleNewChat = useCallback(() => {
    stopGenerating();
    setActiveConversationId(null);
    setInputValue("");
  }, [stopGenerating]);

  // Keyboard shortcut: Cmd/Ctrl + K for New Chat
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleNewChat();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNewChat]);

  const handleSelectConversation = (id: string) => {
    if (id === activeConversationId) return;
    stopGenerating();
    setIsLoadingConversation(true);
    setActiveConversationId(id);
    setTimeout(() => {
      setIsLoadingConversation(false);
    }, 220);
  };

  const handleRenameConversation = (id: string, newTitle: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
    );
  };

  const handleDeleteConversation = (id: string) => {
    if (id === activeConversationId) {
      stopGenerating();
      setActiveConversationId(null);
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));
  };

  const triggerAssistantStream = (
    conversationId: string,
    promptText: string,
    assistantMsgId: string
  ) => {
    setIsStreaming(true);

    abortStreamRef.current = streamMockAiResponse(promptText, {
      onChunk: (accumulatedText) => {
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  messages: conv.messages.map((m) =>
                    m.id === assistantMsgId
                      ? { ...m, content: accumulatedText }
                      : m
                  ),
                }
              : conv
          )
        );
      },
      onComplete: (fullText, followUps) => {
        abortStreamRef.current = null;
        setIsStreaming(false);
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  updatedAt: formatNowTime(),
                  messages: conv.messages.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          content: fullText,
                          isStreaming: false,
                          followUpSuggestions: followUps,
                        }
                      : m
                  ),
                }
              : conv
          )
        );
      },
    });
  };

  const handleSendMessage = (overridePrompt?: string) => {
    const text = (overridePrompt ?? inputValue).trim();
    if (!text || isStreaming || dailyQuotaUsed >= DAILY_QUOTA_LIMIT) return;

    setDailyQuotaUsed((prev) => {
      const next = Math.min(prev + 1, DAILY_QUOTA_LIMIT);
      try {
        const todayKey = `imsr-ai-quota-${new Date().toISOString().slice(0, 10)}`;
        localStorage.setItem(todayKey, String(next));
      } catch {
        // ignore
      }
      return next;
    });

    const now = formatNowTime();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: now,
    };
    const assistantMsgId = `a-${Date.now() + 1}`;
    const placeholderAssistant: ChatMessage = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      timestamp: now,
      isStreaming: true,
    };

    let targetConvId = activeConversationId;

    if (!targetConvId) {
      const newConvId = `conv-${Date.now()}`;
      const newConv: Conversation = {
        id: newConvId,
        title: generateTitleFromPrompt(text),
        dateGroup: "Today",
        updatedAt: now,
        messages: [userMsg, placeholderAssistant],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(newConvId);
      targetConvId = newConvId;
    } else {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? {
                ...conv,
                dateGroup: "Today",
                updatedAt: now,
                messages: [...conv.messages, userMsg, placeholderAssistant],
              }
            : conv
        )
      );
    }

    setInputValue("");
    triggerAssistantStream(targetConvId, text, assistantMsgId);
  };

  const handleRegenerate = () => {
    if (!activeConversationId || isStreaming) return;
    const conv = conversations.find((c) => c.id === activeConversationId);
    if (!conv || conv.messages.length === 0) return;

    const lastUserMessage = [...conv.messages]
      .reverse()
      .find((m) => m.role === "user");
    if (!lastUserMessage) return;

    const lastMsg = conv.messages[conv.messages.length - 1];
    const now = formatNowTime();
    const assistantMsgId = `a-regen-${Date.now()}`;

    const trimmedMessages =
      lastMsg.role === "assistant"
        ? conv.messages.slice(0, -1)
        : conv.messages;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversationId
          ? {
              ...c,
              messages: [
                ...trimmedMessages,
                {
                  id: assistantMsgId,
                  role: "assistant",
                  content: "",
                  timestamp: now,
                  isStreaming: true,
                },
              ],
            }
          : c
      )
    );

    triggerAssistantStream(
      activeConversationId,
      lastUserMessage.content,
      assistantMsgId
    );
  };

  const handleFeedback = (messageId: string, value: FeedbackValue) => {
    if (!activeConversationId) return;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: conv.messages.map((m) =>
                m.id === messageId ? { ...m, feedback: value } : m
              ),
            }
          : conv
      )
    );
  };

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  const handleToggleSidebar = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsMobileSidebarOpen((prev) => !prev);
    } else {
      setIsDesktopSidebarOpen((prev) => !prev);
    }
  };

  return (
    <div className={cn("h-[100dvh] w-full overflow-hidden", theme === "dark" && "dark")}>
      <div className="h-full w-full flex bg-white dark:bg-[#0b0c0e] text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-200">
        {/* Left Collapsible Sidebar */}
        <AiSidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectConversation={handleSelectConversation}
          onNewChat={handleNewChat}
          onRenameConversation={handleRenameConversation}
          onDeleteConversation={handleDeleteConversation}
          theme={theme}
          onToggleTheme={toggleTheme}
          dailyQuotaUsed={dailyQuotaUsed}
          dailyQuotaLimit={DAILY_QUOTA_LIMIT}
          isDesktopOpen={isDesktopSidebarOpen}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Main Conversational Column */}
        <div className="flex-1 min-w-0 flex flex-col h-full relative">
          <ChatHeader
            onToggleSidebar={handleToggleSidebar}
            theme={theme}
            showLogo={!isDesktopSidebarOpen}
          />

          {/* Welcome Screen vs Active Conversation */}
          {!activeConversation ? (
            <div className="flex-1 overflow-y-auto flex flex-col" data-lenis-prevent>
              <WelcomeScreen
                prompts={DEFAULT_SUGGESTED_PROMPTS}
                onSelectPrompt={(promptText) => handleSendMessage(promptText)}
                theme={theme}
              />
            </div>
          ) : (
            <MessageList
              messages={activeConversation.messages}
              isLoadingConversation={isLoadingConversation}
              onRegenerate={handleRegenerate}
              onFeedback={handleFeedback}
              onFollowUpSelect={(prompt) => handleSendMessage(prompt)}
            />
          )}

          {/* Sticky Bottom Input */}
          <MessageInput
            value={inputValue}
            onChange={setInputValue}
            onSend={() => handleSendMessage()}
            onStopGenerating={stopGenerating}
            isStreaming={isStreaming}
            dailyQuotaUsed={dailyQuotaUsed}
            dailyQuotaLimit={DAILY_QUOTA_LIMIT}
          />
        </div>
      </div>
    </div>
  );
}
