"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, ArrowUp } from "lucide-react";

export default function FloatingSupport() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  const isDedicatedWorkspace = pathname?.startsWith("/ai-assistant");

  useEffect(() => {
    if (isDedicatedWorkspace) return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDedicatedWorkspace]);

  if (isDedicatedWorkspace) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ============================================================ */}
      {/* FLOATING ACTION BUTTONS STACK (BOTTOM RIGHT) */}
      {/* ORDER: 1. WHATSAPP  2. AI COUNSELLOR  3. BACK TO TOP */}
      {/* ALL THREE BUTTONS MAINTAIN THE EXACT SAME SIZE */}
      {/* ============================================================ */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-center gap-3 select-none pointer-events-auto">
        
        {/* 1. WHATSAPP FLOATING BUTTON */}
        <div className="relative group flex items-center justify-center">
          {/* DESKTOP HOVER TOOLTIP */}
          <div className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-zinc-900/95 backdrop-blur-md text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl border border-white/10">
            WhatsApp (+91 9320556600)
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-zinc-900/95" />
          </div>

          <a
            href="https://wa.me/919320556600?text=Hello%20IMSR%2C%20I%20would%20like%20to%20inquire%20about%20the%20programs."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp +91 9320556600"
            className="w-[48px] h-[48px] rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl shadow-[#25D366]/30 hover:shadow-2xl hover:shadow-[#25D366]/50 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer relative shrink-0"
            style={{ width: "48px", height: "48px" }}
          >
            {/* AMBIENT PULSING AURA RING */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />

            {/* OFFICIAL WHATSAPP ICON */}
            <svg
              className="w-6 h-6 fill-current text-white relative z-10"
              viewBox="0 0 24 24"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </a>
        </div>

        {/* 2. AI ASSISTANT FLOATING BUTTON */}
        <div className="relative group flex items-center justify-center">
          {/* DESKTOP HOVER TOOLTIP */}
          <div className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-zinc-900/95 backdrop-blur-md text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl border border-white/10">
            AI Assistant
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-zinc-900/95" />
          </div>

          <Link
            href="/ai-assistant"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open AI Assistant"
            className="w-[48px] h-[48px] rounded-full text-white shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer shrink-0 bg-gradient-to-r from-[#00629f] to-[#00bcda] shadow-[#00bcda]/30 hover:shadow-[#00bcda]/50"
            style={{ width: "48px", height: "48px" }}
          >
            <MessageSquare className="w-5.5 h-5.5 text-white" />
          </Link>
        </div>

        {/* 3. BACK TO TOP BUTTON (SAME EXACT SIZE: 48px x 48px) */}
        <div className="relative group flex items-center justify-center">
          {/* DESKTOP HOVER TOOLTIP */}
          <div className="hidden sm:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-zinc-900/95 backdrop-blur-md text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl border border-white/10">
            Back to Top
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-zinc-900/95" />
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`w-[48px] h-[48px] rounded-full border border-white/20 bg-zinc-950/85 backdrop-blur-md text-white/90 shadow-xl shadow-black/40 hover:bg-white hover:border-white hover:text-zinc-950 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer shrink-0 ${
              isScrolled
                ? "opacity-100 scale-100"
                : "opacity-75 hover:opacity-100 scale-100"
            }`}
            style={{ width: "48px", height: "48px" }}
          >
            <ArrowUp className="w-5.5 h-5.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </>
  );
}
