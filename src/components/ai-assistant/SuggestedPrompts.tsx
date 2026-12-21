"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SuggestedPrompt } from "@/types/ai-assistant";

interface SuggestedPromptsProps {
  prompts: SuggestedPrompt[];
  onSelectPrompt: (promptText: string) => void;
}

export default function SuggestedPrompts({
  prompts,
  onSelectPrompt,
}: SuggestedPromptsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 w-full max-w-4xl mx-auto">
      {prompts.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectPrompt(item.promptText)}
          className="group text-left px-3.5 py-2.5 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 hover:border-[#00629f]/45 dark:hover:border-[#38bdf8]/45 transition-all duration-150 flex flex-col justify-between gap-1 shadow-[0_1px_2px_rgba(0,0,0,0.02)] cursor-pointer"
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[13px] font-medium text-zinc-800 dark:text-zinc-100 leading-snug">
              {item.title}
            </h3>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 dark:text-zinc-600 group-hover:text-[#00629f] dark:group-hover:text-[#38bdf8] shrink-0 mt-0.5 transition-colors" />
          </div>
          <p className="text-[11.5px] text-zinc-500 dark:text-zinc-400 leading-snug line-clamp-1 font-normal">
            {item.description}
          </p>
        </button>
      ))}
    </div>
  );
}
