"use client";

import React from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";

interface EventsSidebarFiltersProps {
  categories: string[];
  campuses: string[];
  selectedCategory: string;
  selectedCampus: string;
  onSelectCategory: (cat: string) => void;
  onSelectCampus: (campus: string) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function EventsSidebarFilters({
  categories,
  campuses,
  selectedCategory,
  selectedCampus,
  onSelectCategory,
  onSelectCampus,
  onReset,
  mobileOpen,
  onCloseMobile,
}: EventsSidebarFiltersProps) {
  const hasActiveFilter =
    selectedCampus !== "All Campuses" || selectedCategory !== "All Categories";

  return (
    <>
      {/* LEFT SIDEBAR FILTERS (DESKTOP) */}
      <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col gap-6 sticky top-28">
        <div className="p-6 rounded-3xl bg-white border border-zinc-200/80 shadow-xs">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-200/80">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-brand-primary" />
              <h3 className="font-kanit font-bold text-base text-zinc-900 uppercase tracking-wider">
                Filters
              </h3>
            </div>
            {hasActiveFilter && (
              <button
                onClick={onReset}
                className="text-xs font-kanit font-medium text-brand-primary hover:text-brand-secondary flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          <div>
            <h4 className="font-kanit font-bold text-xs text-zinc-400 uppercase tracking-wider mb-3">
              Event Category
            </h4>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    className={`w-full text-left px-[10px] py-[5px] rounded-[5px] border-b border-[#ccc] text-[14px] font-normal flex items-center justify-start gap-2.5 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-brand-primary text-white border-brand-primary"
                        : "text-zinc-700 hover:bg-zinc-100/80"
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                        isSelected
                          ? "border-white bg-white"
                          : "border-zinc-300"
                      }`}
                    >
                      {isSelected && (
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                      )}
                    </div>
                    <span className="truncate">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE FILTER MODAL / DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-xs bg-white h-full p-6 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-200">
                <h3 className="font-kanit font-bold text-lg text-zinc-900">
                  Filter Events
                </h3>
                <button
                  onClick={onCloseMobile}
                  className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-kanit font-bold text-xs text-zinc-400 uppercase tracking-wider mb-3">
                  Event Category
                </h4>
                <div className="flex flex-col gap-1.5">
                  {categories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          onSelectCategory(cat);
                          onCloseMobile();
                        }}
                        className={`w-full text-left px-[10px] py-[6px] rounded-[5px] border-b border-[#ccc] text-[15px] font-normal flex items-center justify-start gap-2.5 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-brand-primary text-white border-brand-primary"
                            : "text-zinc-700 hover:bg-zinc-100/80 bg-white"
                        }`}
                      >
                        <div
                          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                            isSelected
                              ? "border-white bg-white"
                              : "border-zinc-300"
                          }`}
                        >
                          {isSelected && (
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                          )}
                        </div>
                        <span className="truncate">{cat}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="font-kanit font-bold text-xs text-zinc-400 uppercase tracking-wider mb-3">
                  Select Campus
                </h4>
                <div className="flex flex-col gap-1.5">
                  {campuses.map((campus) => {
                    const isSelected = selectedCampus === campus;
                    return (
                      <button
                        key={campus}
                        onClick={() => {
                          onSelectCampus(campus);
                          onCloseMobile();
                        }}
                        className={`w-full text-left px-[10px] py-[6px] rounded-[5px] border-b border-[#ccc] text-[15px] font-normal flex items-center justify-start gap-2.5 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-zinc-950 text-white border-zinc-950"
                            : "text-zinc-700 hover:bg-zinc-100/80 bg-white"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isSelected ? "bg-brand-secondary" : "bg-zinc-300"
                          }`}
                        />
                        <span className="truncate">{campus}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={onCloseMobile}
              className="w-full mt-6 py-3.5 rounded-xl bg-zinc-900 text-white text-sm font-kanit font-semibold uppercase tracking-wider shadow-md active:scale-95 transition-transform"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
}
