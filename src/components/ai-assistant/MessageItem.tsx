"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  CornerDownRight,
} from "lucide-react";
import { ChatMessage, FeedbackValue } from "@/types/ai-assistant";
import MarkdownRenderer from "./MarkdownRenderer";
import TypingIndicator from "./TypingIndicator";
import { cn } from "@/lib/utils";

interface MessageItemProps {
  message: ChatMessage;
  isLatestAssistant?: boolean;
  onRegenerate?: () => void;
  onFeedback?: (messageId: string, value: FeedbackValue) => void;
  onFollowUpSelect?: (prompt: string) => void;
}

export default function MessageItem({
  message,
  isLatestAssistant = false,
  onRegenerate,
  onFeedback,
  onFollowUpSelect,
}: MessageItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  if (message.role === "user") {
    return (
      <div className="w-full max-w-5xl mx-auto flex justify-end px-4 sm:px-6">
        <div className="max-w-[85%] sm:max-w-[75%] rounded-3xl rounded-tr-md bg-zinc-100 dark:bg-zinc-800/90 px-4.5 py-3 text-[15px] text-zinc-900 dark:text-zinc-100 leading-relaxed font-normal">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
      </div>
    );
  }

  const isEmptyStreaming = message.isStreaming && !message.content.trim();

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col">
        {/* Clean Institute Avatar + Sender Header Row */}
        <div className="flex items-center gap-2.5 mb-2">
          <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs">
            <Image
              src="/images/IMSR-favicon.jpg"
              alt="IMSR"
              width={24}
              height={24}
              className="w-5 h-5 object-contain rounded-full"
            />
          </div>
          <span className="text-[13px] font-normal text-zinc-900 dark:text-zinc-100">
            IMSR Assistant
          </span>
          <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
            {message.timestamp}
          </span>
        </div>

        {/* Full-Width Message Body (flush with input box) */}
        <div className="w-full min-w-0">

          {isEmptyStreaming ? (
            <TypingIndicator />
          ) : (
            <div className="relative">
              <MarkdownRenderer content={message.content} />
              {message.isStreaming && (
                <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-[#00629f] dark:bg-[#38bdf8] rounded-xs animate-pulse" />
              )}
            </div>
          )}

          {/* Message Action Bar (hidden while actively streaming) */}
          {!message.isStreaming && message.content && (
            <div className="mt-3 flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                title="Copy response"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      Copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>

              {isLatestAssistant && onRegenerate && (
                <button
                  type="button"
                  onClick={onRegenerate}
                  className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  title="Regenerate response"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Regenerate</span>
                </button>
              )}

              <div className="h-3.5 w-px bg-zinc-200 dark:bg-zinc-800 mx-1" />

              <button
                type="button"
                onClick={() =>
                  onFeedback?.(
                    message.id,
                    message.feedback === "up" ? null : "up"
                  )
                }
                aria-label="Helpful response"
                title="Helpful"
                className={cn(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  message.feedback === "up"
                    ? "text-[#00937e] dark:text-emerald-400 bg-[#00937e]/10"
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200"
                )}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onFeedback?.(
                    message.id,
                    message.feedback === "down" ? null : "down"
                  )
                }
                aria-label="Not helpful"
                title="Not helpful"
                className={cn(
                  "p-1.5 rounded-lg transition-colors cursor-pointer",
                  message.feedback === "down"
                    ? "text-[#e1523d] bg-[#e1523d]/10"
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-200"
                )}
              >
                <ThumbsDown className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Follow-up Suggestion Chips */}
          {!message.isStreaming &&
            isLatestAssistant &&
            message.followUpSuggestions &&
            message.followUpSuggestions.length > 0 &&
            onFollowUpSelect && (
              <div className="mt-4 flex flex-wrap gap-2">
                {message.followUpSuggestions.map((chip, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onFollowUpSelect(chip)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-normal text-zinc-700 dark:text-zinc-200 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-[#00629f]/50 dark:hover:border-[#38bdf8]/50 hover:bg-[#00629f]/5 dark:hover:bg-[#38bdf8]/10 transition-all cursor-pointer text-left"
                  >
                    <CornerDownRight className="w-3 h-3 text-[#00629f] dark:text-[#38bdf8] shrink-0" />
                    <span>{chip}</span>
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
