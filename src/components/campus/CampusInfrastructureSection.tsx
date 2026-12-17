"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Campus } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CampusInfrastructureSectionProps {
  campus: Campus;
}

export default function CampusInfrastructureSection({
  campus,
}: CampusInfrastructureSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFacility = campus.facilities[activeIndex] ?? campus.facilities[0];

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".infra-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [campus.slug]);

  return (
    <section
      ref={sectionRef}
      id="infrastructure"
      className="py-20 lg:py-28 bg-white text-zinc-900 border-b border-zinc-200/80"
    >
      <div className="max-w-7xl mx-auto px-[15px]">
        {/* Section Editorial Header + Campus Overview Narrative */}
        <div className="infra-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-16 pb-12 border-b border-zinc-200">
          <div className="lg:col-span-5">
            <span className="block font-sans text-xs uppercase tracking-[0.18em] text-[#00629f] mb-3">
              Infrastructure &amp; Facilities
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-[44px] text-zinc-950 tracking-tight leading-[1.08]">
              Spaces Built for{" "}
              <span
                className="italic font-serif font-medium inline-block pr-2"
                style={{
                  background: "linear-gradient(135deg, #00629f, #00bcda)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Focused Learning
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4 text-zinc-600 font-sans font-light text-base sm:text-lg leading-relaxed">
            {campus.overview.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* Interactive Architectural Facility Showcase */}
        <div className="infra-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Clean Architectural Index Selector */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {campus.facilities.map((facility, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={facility.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left py-5 px-4 transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? "bg-[#faf6f3] border-l-2 border-l-[#00629f]"
                      : "hover:bg-zinc-50 border-l-2 border-l-transparent"
                  }`}
                >
                  <span
                    className={`font-sans text-xs mt-1 shrink-0 ${
                      isSelected ? "text-[#00629f] font-semibold" : "text-zinc-400"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-sans uppercase tracking-[0.14em] text-[#00937e] font-medium">
                        {facility.category}
                      </span>
                      {facility.capacity && (
                        <span className="text-[11px] font-sans text-zinc-400">
                          {facility.capacity}
                        </span>
                      )}
                    </div>
                    <h3
                      className={`font-display text-lg sm:text-xl font-medium transition-colors ${
                        isSelected ? "text-zinc-950" : "text-zinc-700"
                      }`}
                    >
                      {facility.title}
                    </h3>
                    {isSelected && (
                      <p className="mt-2 text-sm text-zinc-600 font-light leading-relaxed lg:hidden">
                        {facility.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Large Framed Architectural Visual + Caption */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-950 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.28)]">
              {campus.facilities.map((facility, idx) => (
                <Image
                  key={facility.id}
                  src={facility.image}
                  alt={`${facility.title} at ${campus.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={`object-cover object-center transition-all duration-500 ease-out ${
                    idx === activeIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/10 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <span className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#00bcda] mb-1">
                    {activeFacility.category}
                  </span>
                  <h3 className="font-display text-[20px] leading-snug font-medium">
                    {activeFacility.title}
                  </h3>
                </div>
                {activeFacility.capacity && (
                  <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 font-sans text-xs text-white shrink-0">
                    {activeFacility.capacity}
                  </span>
                )}
              </div>
            </div>

            <p className="mt-5 text-zinc-600 font-sans font-light text-base sm:text-[17px] leading-relaxed">
              {activeFacility.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
