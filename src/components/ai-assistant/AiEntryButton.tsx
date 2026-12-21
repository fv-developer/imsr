"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AiEntryButtonProps {
  variant?: "header" | "header-scrolled" | "mobile" | "admin" | "inline";
  onClick?: () => void;
  className?: string;
}

export default function AiEntryButton({
  variant = "header",
  onClick,
  className,
}: AiEntryButtonProps) {
  if (variant === "mobile") {
    return (
      <Link
        href="/ai-assistant"
        onClick={onClick}
        className={cn(
          "flex items-center justify-between py-3 px-3.5 rounded-xl text-[17px] font-kanit font-medium transition-colors bg-[#00629f]/10 text-[#00629f] hover:bg-[#00629f] hover:text-white",
          className
        )}
      >
        <span>AI Assistant</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" />
      </Link>
    );
  }

  if (variant === "admin") {
    return (
      <Link
        href="/ai-assistant"
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#00629f] hover:bg-[#005185] text-white transition-colors",
          className
        )}
      >
        <span>Open Counsellor</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </Link>
    );
  }

  if (variant === "inline") {
    return (
      <Link
        href="/ai-assistant"
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00629f] hover:bg-[#00937e] text-white text-sm font-medium transition-colors shadow-sm",
          className
        )}
      >
        <span>AI Assistant</span>
        <ArrowUpRight className="w-4 h-4" />
      </Link>
    );
  }

  const isScrolled = variant === "header-scrolled";

  return (
    <Link
      href="/ai-assistant"
      onClick={onClick}
      className={cn(
        "hidden lg:inline-flex items-center justify-center px-[22px] py-[10px] rounded-full font-kanit font-medium text-[14px] uppercase tracking-[0.4px] transition-all duration-200 border whitespace-nowrap select-none",
        isScrolled
          ? "border-zinc-300 bg-white text-zinc-900 hover:border-[#00629f] hover:text-[#00629f] hover:bg-[#00629f]/5"
          : "border-white/35 bg-white/10 text-white hover:bg-white hover:text-zinc-900 backdrop-blur-sm",
        className
      )}
    >
      <span>Counsellor</span>
    </Link>
  );
}
