"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { Campus } from "@/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CampusShowcaseRowProps {
  campus: Campus;
  index: number;
}

export default function CampusShowcaseRow({
  campus,
  index,
}: CampusShowcaseRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  const isDark = index % 2 === 1;
  const isReversed = index % 2 === 1;

  useEffect(() => {
    if (!rowRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".campus-row-media",
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".campus-row-content",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rowRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, rowRef);
    return () => ctx.revert();
  }, []);

  const sectionBg = isDark
    ? "bg-[#0a1c33] text-white border-b border-white/10"
    : index === 2
      ? "bg-[#f7f9fc] text-zinc-950 border-b border-zinc-200/80"
      : "bg-white text-zinc-950 border-b border-zinc-200/80";

  return (
    <section
      ref={rowRef}
      id={campus.slug}
      className={`scroll-mt-24 relative py-20 lg:py-28 overflow-hidden ${sectionBg}`}
    >
      {/* Subtle Architectural Grid Texture on Dark Bands */}
      {isDark && (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
          <div
            className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[460px] rounded-full opacity-20"
            style={{
              background:
                "radial-gradient(circle, rgba(0, 188, 218, 0.4), transparent 70%)",
              filter: "blur(90px)",
            }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-[15px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* CLEAN ARCHITECTURAL MEDIA FRAME */}
          <div
            className={`campus-row-media lg:col-span-6 flex ${
              isReversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <Link
              href={`/campus-tour/${campus.slug}`}
              className={`block relative w-full h-full min-h-[360px] sm:min-h-[420px] lg:min-h-[490px] rounded-3xl overflow-hidden bg-zinc-900 group ${
                isDark
                  ? "ring-1 ring-white/15 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.7)]"
                  : "ring-1 ring-zinc-200/90 shadow-[0_24px_60px_-22px_rgba(10,28,51,0.18)]"
              }`}
            >
              <Image
                src={campus.heroImage}
                alt={`${campus.name} - ${campus.location}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </Link>
          </div>

          {/* EXECUTIVE CONTENT COLUMN */}
          <div
            className={`campus-row-content lg:col-span-6 ${
              isReversed ? "lg:order-1" : "lg:order-2"
            } flex flex-col items-start justify-center`}
          >
            {/* Campus Heading */}
            <h2
              className={`font-display font-medium text-3xl sm:text-4xl lg:text-[44px] tracking-tight leading-[1.1] mb-3 ${
                isDark ? "text-white" : "text-zinc-950"
              }`}
            >
              {campus.name}
            </h2>

            {/* Campus Narrative */}
            <p
              className={`font-sans font-light text-[15.5px] sm:text-[16.5px] leading-relaxed mb-5 ${
                isDark ? "text-zinc-300" : "text-zinc-600"
              }`}
            >
              {campus.shortIntro}
            </p>

            {/* Key Infrastructure & Facilities with Check Icons */}
            <div
              className={`w-full mb-5 pt-5 border-t ${
                isDark ? "border-white/12" : "border-zinc-200/90"
              }`}
            >
              <h3
                className={`font-sans text-[11.5px] font-medium uppercase tracking-[0.18em] mb-3.5 ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                Key Infrastructure &amp; Facilities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {campus.keyFacilitiesSummary.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-[14px] sm:text-[15px] font-sans font-normal leading-snug ${
                      isDark ? "text-zinc-200" : "text-zinc-800"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isDark ? "text-[#00bcda]" : "text-[#00629f]"
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clean Address Row */}
            <div
              className={`w-full flex items-start gap-2.5 text-[13.5px] sm:text-[14px] font-sans font-light leading-relaxed mb-6 pb-5 border-b ${
                isDark
                  ? "text-zinc-300/90 border-white/12"
                  : "text-zinc-600 border-zinc-200/90"
              }`}
            >
              <MapPin
                className={`w-4 h-4 mt-0.5 shrink-0 ${
                  isDark ? "text-[#00bcda]" : "text-[#00629f]"
                }`}
              />
              <span>{campus.address}</span>
            </div>

            {/* Action Row */}
            <div>
              <Link
                href={`/campus-tour/${campus.slug}`}
                className="px-7 py-3.5 rounded-full bg-[#00629f] hover:bg-[#00937e] text-white font-kanit font-normal text-[14px] uppercase tracking-[0.06em] transition-all duration-300 shadow-md hover:shadow-lg inline-flex items-center gap-2 group"
              >
                <span>Explore More</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
