"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Campus, ProgramConfig } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CampusProgramsSectionProps {
  campus: Campus;
  programs: ProgramConfig[];
}

export default function CampusProgramsSection({
  programs,
}: CampusProgramsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = cardsContainerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>(
      ".campus-program-card"
    );
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      // Smooth heading entrance animation on scroll
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      // Exact same GSAP ScrollTrigger pin & shrink stacking animation as ExperientialLearning
      const cardStartOffset =
        window.innerWidth < 768 ? "top 90px" : "top 140px";

      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          const nextCard = cards[index + 1];
          gsap.to(card, {
            scale: 0.9,
            opacity: 0,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: cardStartOffset,
              endTrigger: nextCard,
              end: cardStartOffset,
              scrub: true,
              pin: true,
              pinSpacing: false,
            },
          });
        } else {
          ScrollTrigger.create({
            trigger: card,
            start: cardStartOffset,
            endTrigger: container,
            end: "bottom bottom",
            pin: true,
            pinSpacing: false,
          });
        }
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [programs]);

  return (
    <section
      ref={sectionRef}
      id="campus-programs"
      className="py-20 lg:py-28 relative overflow-x-clip text-white"
      style={{
        background:
          "linear-gradient(178deg, rgba(93, 212, 231, 1) 0%, rgba(0, 147, 126, 1) 100%)",
      }}
    >
      {/* Subtle Architectural Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.1]"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 90% at 50% 50%, black 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 90% at 50% 50%, black 50%, transparent 100%)",
        }}
      >
        <svg className="w-full h-full" width="100%" height="100%">
          <pattern
            id="campus-programs-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.1"
              opacity="0.8"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#campus-programs-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-[15px] relative z-10">
        {/* Centered Single-Line Heading */}
        <div className="text-center mb-14">
          <h2
            ref={headingRef}
            className="font-display font-medium text-3xl sm:text-4xl lg:text-[46px] text-white tracking-tight leading-tight md:whitespace-nowrap"
          >
            Programmes Offered{" "}
            <span className="italic font-serif font-medium text-teal-950">
              at This Campus
            </span>
          </h2>
        </div>

        {/* Stacking Horizontal Program Cards */}
        <div ref={cardsContainerRef} className="space-y-6 relative pb-12">
          {programs.map((prog) => {
            const levelLabel =
              prog.category === "Diploma" ? "Diploma" : "Undergraduate";

            return (
              <article
                key={prog.slug}
                className="campus-program-card group rounded-[24px] p-4 sm:p-6 border border-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] hover:shadow-[0_26px_60px_-20px_rgba(0,0,0,0.55)] transition-shadow duration-300 origin-top will-change-transform"
                style={{
                  background:
                    "linear-gradient(108deg, #064d2e 0%, #053939 52%, #072245 100%)",
                }}
              >
                <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-stretch">
                  {/* Left Program Image */}
                  <Link
                    href={`/programs/${prog.slug}`}
                    className="relative w-full md:w-[270px] lg:w-[310px] aspect-[16/10] md:aspect-auto md:min-h-[210px] rounded-2xl overflow-hidden bg-zinc-900 shrink-0 block"
                  >
                    <Image
                      src={prog.heroImage}
                      alt={prog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 310px"
                      loading="lazy"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </Link>

                  {/* Right Content Column */}
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      {/* Level Pill Badge */}
                      <div className="flex flex-wrap items-center gap-2 mb-3.5">
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-white text-xs font-sans font-medium tracking-wide">
                          {levelLabel}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-sans uppercase tracking-wider">
                          {prog.category}
                        </span>
                      </div>

                      {/* Program Title */}
                      <h3 className="font-display text-2xl sm:text-[28px] font-medium text-white leading-snug mb-2.5 group-hover:text-[#5dd4e7] transition-colors">
                        <Link href={`/programs/${prog.slug}`}>{prog.title}</Link>
                      </h3>

                      {/* Program Description */}
                      <p className="text-white/80 font-sans font-light text-sm sm:text-[15.5px] leading-relaxed line-clamp-2 max-w-3xl">
                        {prog.heroDescription}
                      </p>
                    </div>

                    {/* Hairline Divider + Bottom Meta & CTA Row */}
                    <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                      <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
                        <div>
                          <span className="block text-[11px] font-sans text-emerald-200/75 mb-0.5">
                            Duration
                          </span>
                          <span className="block text-sm sm:text-[15px] font-medium text-white">
                            {prog.duration} ({prog.durationSubtext})
                          </span>
                        </div>

                        <div>
                          <span className="block text-[11px] font-sans text-emerald-200/75 mb-0.5">
                            Eligibility
                          </span>
                          <span className="block text-sm sm:text-[15px] font-medium text-white">
                            Class 12th Pass (Any Stream)
                          </span>
                        </div>
                      </div>

                      {/* IMSR Theme Know More CTA Button */}
                      <div className="flex items-center shrink-0">
                        <Link
                          href={`/programs/${prog.slug}`}
                          className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00629f] to-[#00bcda] text-white font-kanit font-medium text-[14px] uppercase tracking-[0.4px] hover:opacity-95 transition-all duration-300 shadow-lg shadow-[#00629f]/30 inline-flex items-center gap-2 group/btn"
                        >
                          <span>Know More</span>
                          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
