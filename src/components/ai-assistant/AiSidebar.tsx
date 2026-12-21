"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Trash2,
  Sun,
  Moon,
  ArrowLeft,
  X,
  Check,
  MessageSquare,
} from "lucide-react";
import { Conversation, DateGroup } from "@/types/ai-assistant";
import { cn } from "@/lib/utils";

interface AiSidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onRenameConversation: (id: string, newTitle: string) => void;
  onDeleteConversation: (id: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  dailyQuotaUsed: number;
  dailyQuotaLimit: number;
  isDesktopOpen: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const DATE_GROUP_ORDER: DateGroup[] = [
  "Today",
  "Yesterday",
  "Previous 7 Days",
  "Older",
];

export default function AiSidebar({
  conversations,
  activeConversationId,
  searchQuery,
  onSearchChange,
  onSelectConversation,
  onNewChat,
  onRenameConversation,
  onDeleteConversation,
  theme,
  onToggleTheme,
  dailyQuotaUsed,
  dailyQuotaLimit,
  isDesktopOpen,
  isMobileOpen,
  onCloseMobile,
}: AiSidebarProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    if (openMenuId) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [openMenuId]);

  const filteredConversations = conversations.filter((conv) =>
    conv.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const grouped = DATE_GROUP_ORDER.map((group) => ({
    group,
    items: filteredConversations.filter((c) => c.dateGroup === group),
  })).filter((g) => g.items.length > 0);

  const startRename = (conv: Conversation) => {
    setEditingId(conv.id);
    setEditValue(conv.title);
    setOpenMenuId(null);
  };

  const commitRename = () => {
    if (editingId && editValue.trim()) {
      onRenameConversation(editingId, editValue.trim());
    }
    setEditingId(null);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#f8fafc] dark:bg-[#111215] border-r border-zinc-200/90 dark:border-zinc-800/90 text-zinc-800 dark:text-zinc-200 select-none">
      {/* Top Brand + New Chat */}
      <div className="p-3.5 space-y-3 shrink-0">
        <div className="flex items-center justify-between px-1">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            title="IMSR Home"
          >
            <div className="relative h-7 w-28">
              <Image
                src="/images/logo.png"
                alt="IMSR"
                fill
                className={cn(
                  "object-contain object-left transition-all",
                  theme === "dark" && "brightness-0 invert"
                )}
              />
            </div>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* New Chat Button */}
        <button
          type="button"
          onClick={() => {
            onNewChat();
            onCloseMobile();
          }}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 hover:border-[#00629f]/40 dark:hover:border-[#38bdf8]/40 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 text-sm font-medium text-zinc-900 dark:text-zinc-100 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            <Plus className="w-4 h-4 text-[#00629f] dark:text-[#38bdf8]" />
            <span>New Chat</span>
          </span>
          <span className="text-[11px] text-zinc-400 dark:text-zinc-500 font-normal">
            ⌘K
          </span>
        </button>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-8.5 pr-7 py-2 rounded-lg bg-zinc-200/50 dark:bg-zinc-900/90 border border-transparent focus:border-[#00629f]/40 dark:focus:border-[#38bdf8]/40 focus:bg-white dark:focus:bg-zinc-900 text-[13px] text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Chat History List (Scrollable) */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar px-2.5 pb-4 space-y-5"
        data-lenis-prevent
      >
        {grouped.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <MessageSquare className="w-5 h-5 text-zinc-300 dark:text-zinc-700 mx-auto mb-2" />
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              {searchQuery
                ? "No matching conversations"
                : "Your counselling chats will appear here"}
            </p>
          </div>
        ) : (
          grouped.map(({ group, items }) => (
            <div key={group}>
              <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map((conv) => {
                  const isActive = conv.id === activeConversationId;
                  const isEditing = editingId === conv.id;

                  return (
                    <div
                      key={conv.id}
                      className={cn(
                        "group relative flex items-center rounded-lg transition-colors",
                        isActive
                          ? "bg-[#00629f]/10 dark:bg-[#38bdf8]/12 text-[#00629f] dark:text-zinc-50 font-medium"
                          : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60"
                      )}
                    >
                      {isEditing ? (
                        <div className="flex items-center gap-1 w-full px-2 py-1.5">
                          <input
                            ref={editInputRef}
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commitRename();
                              if (e.key === "Escape") setEditingId(null);
                            }}
                            onBlur={commitRename}
                            className="flex-1 min-w-0 bg-white dark:bg-zinc-900 border border-[#00629f]/50 rounded px-2 py-0.5 text-[13px] text-zinc-900 dark:text-zinc-100 focus:outline-none"
                          />
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={commitRename}
                            className="p-1 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 rounded cursor-pointer"
                            aria-label="Save title"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectConversation(conv.id);
                              onCloseMobile();
                            }}
                            className="flex-1 min-w-0 text-left px-2.5 py-2 text-[13.5px] truncate cursor-pointer"
                            title={conv.title}
                          >
                            {conv.title}
                          </button>

                          {/* Per-conversation (...) menu trigger */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(
                                openMenuId === conv.id ? null : conv.id
                              );
                            }}
                            aria-label="Conversation options"
                            className={cn(
                              "mr-1.5 p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/70 transition-opacity cursor-pointer",
                              openMenuId === conv.id || isActive
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100"
                            )}
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>

                          {openMenuId === conv.id && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-2 top-9 z-40 w-36 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg py-1 text-[13px]"
                            >
                              <button
                                type="button"
                                onClick={() => startRename(conv)}
                                className="w-full flex items-center gap-2 px-3 py-1.5 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5 text-zinc-400" />
                                <span>Rename</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onDeleteConversation(conv.id);
                                }}
                                className="w-full flex items-center gap-2 px-3 py-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Controls: Daily Quota, Theme Toggle, Admin Console, Back to Website, Student Profile */}
      <div className="p-3 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-1 shrink-0">
        {/* Daily Quota Indicator */}
        <div className="px-2.5 py-2 mb-1 rounded-xl bg-white dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800">
          <div className="flex items-center justify-between text-[11.5px] mb-1.5">
            <span className="font-medium text-zinc-600 dark:text-zinc-300">
              Daily Quota
            </span>
            <span
              className={cn(
                "font-semibold tabular-nums",
                dailyQuotaUsed >= dailyQuotaLimit
                  ? "text-[#e1523d]"
                  : "text-[#00629f] dark:text-[#38bdf8]"
              )}
            >
              {dailyQuotaUsed} / {dailyQuotaLimit}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              style={{
                width: `${Math.min(100, Math.round((dailyQuotaUsed / dailyQuotaLimit) * 100))}%`,
              }}
              className={cn(
                "h-full rounded-full transition-all duration-300",
                dailyQuotaUsed >= dailyQuotaLimit
                  ? "bg-[#e1523d]"
                  : "bg-[#00629f] dark:bg-[#38bdf8]"
              )}
            />
          </div>
          <p className="text-[10.5px] text-zinc-400 dark:text-zinc-500 mt-1">
            {Math.max(0, dailyQuotaLimit - dailyQuotaUsed)} questions remaining today
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-500" />
            )}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </span>
          <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
            {theme === "dark" ? "Dark" : "Light"}
          </span>
        </button>

        <Link
          href="/"
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-zinc-400" />
          <span>Back to IMSR Website</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden lg:block shrink-0 h-full transition-all duration-250 ease-out overflow-hidden",
          isDesktopOpen ? "w-[272px]" : "w-0"
        )}
      >
        <div className="w-[272px] h-full">{sidebarContent}</div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-50 transition-opacity duration-200",
          isMobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          onClick={onCloseMobile}
        />
        <aside
          className={cn(
            "relative w-[280px] max-w-[85vw] h-full shadow-2xl transition-transform duration-250 ease-out",
            isMobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
}
