"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { ChatMessage, FeedbackValue } from "@/types/ai-assistant";
import MessageItem from "./MessageItem";

interface MessageListProps {
  messages: ChatMessage[];
  isLoadingConversation?: boolean;
  onRegenerate: () => void;
  onFeedback: (messageId: string, value: FeedbackValue) => void;
  onFollowUpSelect: (prompt: string) => void;
}

export default function MessageList({
  messages,
  isLoadingConversation = false,
  onRegenerate,
  onFeedback,
  onFollowUpSelect,
}: MessageListProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" });
  };

  useEffect(() => {
    scrollToBottom("smooth");
  }, [messages.length, messages[messages.length - 1]?.content]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollButton(distanceFromBottom > 180);
  };

  if (isLoadingConversation) {
    return (
      <div className="flex-1 overflow-y-auto py-8">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 space-y-8 animate-pulse">
          <div className="flex justify-end">
            <div className="h-11 w-64 rounded-3xl bg-zinc-200/80 dark:bg-zinc-800" />
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-zinc-200/80 dark:bg-zinc-800 shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="h-4 w-3/4 rounded bg-zinc-200/80 dark:bg-zinc-800" />
              <div className="h-4 w-full rounded bg-zinc-200/80 dark:bg-zinc-800" />
              <div className="h-4 w-5/6 rounded bg-zinc-200/80 dark:bg-zinc-800" />
              <div className="h-24 w-full rounded-xl bg-zinc-200/60 dark:bg-zinc-800/70 mt-4" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === "assistant")?.id;

  return (
    <div className="relative flex-1 min-h-0 flex flex-col">
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        data-lenis-prevent
        className="flex-1 overflow-y-auto py-6 sm:py-8 space-y-7 sm:space-y-8 scroll-smooth"
      >
        {messages.map((msg) => (
          <MessageItem
            key={msg.id}
            message={msg}
            isLatestAssistant={msg.id === lastAssistantId}
            onRegenerate={onRegenerate}
            onFeedback={onFeedback}
            onFollowUpSelect={onFollowUpSelect}
          />
        ))}
        <div ref={bottomRef} className="h-2" />
      </div>

      {/* Scroll to Bottom Floating Pill */}
      {showScrollButton && (
        <button
          type="button"
          onClick={() => scrollToBottom("smooth")}
          aria-label="Scroll to latest message"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-md flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all cursor-pointer z-10"
        >
          <ArrowDown className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
