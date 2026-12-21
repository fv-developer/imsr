"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  onToggleSidebar: () => void;
  theme?: "light" | "dark";
  showLogo?: boolean;
}

export default function ChatHeader({
  onToggleSidebar,
  theme = "light",
  showLogo = false,
}: ChatHeaderProps) {
  return (
    <header className="h-14 shrink-0 px-3 sm:px-5 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md flex items-center justify-between gap-3 z-20">
      {/* Left: Sidebar Toggle + Logo (only when sidebar is collapsed or on mobile) */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer shrink-0"
        >
          <PanelLeft className="w-4.5 h-4.5" />
        </button>

        <Link
          href="/"
          className={cn(
            "items-center gap-2.5 min-w-0 shrink-0",
            showLogo ? "flex" : "flex lg:hidden"
          )}
          title="IMSR Home"
        >
          <div className="relative h-6 sm:h-7 w-24 sm:w-28">
            <Image
              src="/images/logo.png"
              alt="IMSR"
              fill
              className={cn(
                "object-contain object-left transition-all",
                theme === "dark" && "brightness-0 invert"
              )}
              priority
            />
          </div>
        </Link>
      </div>
    </header>
  );
}
