"use client";

import React, { useRef, useEffect, useState } from "react";
import { ArrowUp, Square, Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onStopGenerating: () => void;
  isStreaming: boolean;
  disabled?: boolean;
  dailyQuotaUsed?: number;
  dailyQuotaLimit?: number;
}

export default function MessageInput({
  value,
  onChange,
  onSend,
  onStopGenerating,
  isStreaming,
  disabled = false,
  dailyQuotaUsed = 0,
  dailyQuotaLimit = 15,
}: MessageInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isListening, setIsListening] = useState(false);
  const voiceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-expand textarea height up to 180px
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  }, [value]);

  useEffect(() => {
    return () => {
      if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
    };
  }, []);

  const handleVoiceToggle = () => {
    if (isStreaming || disabled) return;

    if (isListening) {
      if (voiceTimerRef.current) clearTimeout(voiceTimerRef.current);
      setIsListening(false);
      return;
    }

    // Use native Web Speech API when available; otherwise simulate voice dictation for Phase 1 demo
    const SpeechRecognitionAPI =
      typeof window !== "undefined"
        ? (window as any).SpeechRecognition ||
          (window as any).webkitSpeechRecognition
        : null;

    if (SpeechRecognitionAPI) {
      try {
        const recognition = new SpeechRecognitionAPI();
        recognition.lang = "en-IN";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        setIsListening(true);
        recognition.onresult = (event: any) => {
          const transcript = event?.results?.[0]?.[0]?.transcript;
          if (transcript) {
            onChange(value ? `${value} ${transcript}` : transcript);
          }
          setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognition.start();
        return;
      } catch {
        setIsListening(false);
      }
    }

    // Clean mock voice dictation fallback for Phase 1 UI prototype
    setIsListening(true);
    voiceTimerRef.current = setTimeout(() => {
      const sample =
        "Compare BBA in Artificial Intelligence and BBA in Marketing Management.";
      onChange(value ? `${value} ${sample}` : sample);
      setIsListening(false);
    }, 1600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && value.trim() && !disabled) {
        onSend();
      }
    }
  };

  const isQuotaReached = dailyQuotaUsed >= dailyQuotaLimit;
  const isInputDisabled = disabled || isQuotaReached;
  const canSend = value.trim().length > 0 && !isInputDisabled;

  return (
    <div className="shrink-0 w-full bg-gradient-to-t from-white via-white to-white/80 dark:from-[#0b0c0e] dark:via-[#0b0c0e] dark:to-[#0b0c0e]/80 pt-2 pb-3 sm:pb-4">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative flex items-end gap-1.5 rounded-3xl border border-zinc-200/95 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/90 focus-within:border-[#00629f]/60 dark:focus-within:border-[#38bdf8]/50 focus-within:bg-white dark:focus-within:bg-zinc-900 shadow-xs transition-all pl-4 pr-2.5 py-2">
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isInputDisabled}
            placeholder={
              isQuotaReached
                ? `Daily limit of ${dailyQuotaLimit} questions reached. Resets tomorrow.`
                : isListening
                ? "Listening... speak your question"
                : "Ask about IMSR programmes, eligibility, fees, or career guidance..."
            }
            className="flex-1 resize-none bg-transparent text-[15px] text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none leading-6 max-h-[180px] py-1.5 overflow-y-auto no-scrollbar disabled:opacity-60"
            aria-label="Message input"
          />

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={handleVoiceToggle}
            disabled={isStreaming || isInputDisabled}
            aria-label={isListening ? "Stop voice input" : "Voice input"}
            title={isListening ? "Stop listening" : "Voice input"}
            className={cn(
              "w-9 h-9 rounded-full flex items-center justify-center transition-all shrink-0 mb-0.5 cursor-pointer",
              isListening
                ? "bg-[#e1523d]/15 text-[#e1523d] ring-2 ring-[#e1523d]/30 animate-pulse"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-100 hover:bg-zinc-200/70 dark:hover:bg-zinc-800",
              (isStreaming || isInputDisabled) && "opacity-40 cursor-not-allowed"
            )}
          >
            {isListening ? (
              <MicOff className="w-4.5 h-4.5" />
            ) : (
              <Mic className="w-4.5 h-4.5" />
            )}
          </button>

          {/* Send / Stop Generating Button */}
          {isStreaming ? (
            <button
              type="button"
              onClick={onStopGenerating}
              aria-label="Stop generating"
              title="Stop generating"
              className="w-9 h-9 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center hover:opacity-90 active:scale-95 transition-all shrink-0 cursor-pointer mb-0.5"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSend}
              disabled={!canSend}
              aria-label="Send message"
              title="Send message (Enter)"
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center transition-all shrink-0 mb-0.5",
                canSend
                  ? "bg-[#00629f] hover:bg-[#005083] dark:bg-[#38bdf8] dark:hover:bg-[#0ea5e9] text-white dark:text-zinc-950 active:scale-95 cursor-pointer shadow-xs"
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-600 cursor-not-allowed"
              )}
            >
              <ArrowUp className="w-4.5 h-4.5 stroke-[2.25]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
