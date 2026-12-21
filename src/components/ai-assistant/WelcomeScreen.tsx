"use client";

import React from "react";
import SuggestedPrompts from "./SuggestedPrompts";
import { SuggestedPrompt } from "@/types/ai-assistant";

interface WelcomeScreenProps {
  prompts: SuggestedPrompt[];
  onSelectPrompt: (promptText: string) => void;
  theme?: "light" | "dark";
}

export default function WelcomeScreen({
  prompts,
  onSelectPrompt,
}: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Clean Centered Greeting */}
        <h1 className="font-display text-2xl sm:text-[32px] font-medium tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
          Hi! How can I help you today?
        </h1>

        <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed font-normal">
          I&apos;m here to help you explore programmes, understand admissions and
          make informed education and career decisions.
        </p>

        {/* Compact Suggested Prompt Cards */}
        <div className="mt-7 w-full">
          <SuggestedPrompts
            prompts={prompts}
            onSelectPrompt={onSelectPrompt}
          />
        </div>
      </div>
    </div>
  );
}
