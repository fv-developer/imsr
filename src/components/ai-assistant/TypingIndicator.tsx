"use client";

import React from "react";

export default function TypingIndicator() {
  return (
    <div
      className="inline-flex items-center gap-1.5 py-2"
      role="status"
      aria-label="Assistant is typing"
    >
      <span className="w-2 h-2 rounded-full bg-[#00629f]/70 dark:bg-[#38bdf8]/80 animate-bounce [animation-delay:-0.3s]" />
      <span className="w-2 h-2 rounded-full bg-[#00629f]/70 dark:bg-[#38bdf8]/80 animate-bounce [animation-delay:-0.15s]" />
      <span className="w-2 h-2 rounded-full bg-[#00629f]/70 dark:bg-[#38bdf8]/80 animate-bounce" />
      <span className="ml-1.5 text-xs text-zinc-400 dark:text-zinc-500 font-normal">
        Drafting guidance...
      </span>
    </div>
  );
}
