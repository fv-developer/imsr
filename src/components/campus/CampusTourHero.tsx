"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ChevronRight } from "lucide-react";
import HeroSplitWords from "@/components/ui/HeroSplitWords";
import { Campus } from "@/types";

interface CampusTourHeroProps {
  campuses: Campus[];
}

export default function CampusTourHero({ campuses }: CampusTourHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".campus-hero-bg",
        { scale: 1.07, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.3, ease: "power3.out" }
      );

      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll(".anim-word");
        gsap.fromTo(
          words,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 0.85,
            stagger: 0.06,
            ease: "power3.out",
            delay: 0.1,
          }
        );

        const accent = headingRef.current.querySelector(".fade-up-scroll");
        if (accent) {
          gsap.fromTo(
            accent,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, delay: 0.35, ease: "power3.out" }
          );
        }
      }

      gsap.fromTo(
        ".campus-hero-fade",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          delay: 0.35,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[88vh] w-full flex flex-col justify-end bg-zinc-950 text-white pt-36 pb-0 overflow-hidden"
    >
      {/* Background Architectural Visual */}
      <div className="absolute inset-0 z-0 campus-hero-bg overflow-hidden">
        <Image
          src="/images/campus_explore.jpg"
          alt="IMSR Mumbai Campuses"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center brightness-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/55 to-zinc-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/35 to-transparent" />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto px-[15px] w-full flex flex-col items-start text-left pb-14 lg:pb-16">
        <div className="campus-hero-fade flex items-center gap-2 text-sm text-zinc-400 mb-6 font-sans">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
          <span className="text-zinc-200 font-medium">Campus Tour</span>
        </div>

        <div className="max-w-6xl w-full">
          <h1
            ref={headingRef}
            className="font-display font-medium text-[26px] leading-[27px] sm:text-[48px] sm:leading-[45px] tracking-tight text-white text-left mb-6"
          >
            <HeroSplitWords text="Four Mumbai Campuses," />
            <br className="hidden sm:inline" />
            <span
              className="font-medium inline-block pb-1 italic font-serif fade-up-scroll pr-3 opacity-0 lg:whitespace-nowrap"
              style={{
                background:
                  "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Designed for Modern Business Learning
            </span>
          </h1>

          <p className="campus-hero-fade text-zinc-300 font-sans font-light text-[18px] leading-relaxed max-w-3xl text-left">
            Step inside Future Varsity – IMSR learning spaces across Malad West,
            Kandivali East, Ghatkopar East, and Bhandup East. Explore smart
            classrooms, technology labs, libraries, and campus-specific
            programmes.
          </p>
        </div>
      </div>

      {/* Architectural Campus Quick-Jump Index Strip */}
      <div className="relative z-10 w-full border-t border-white/15 bg-zinc-950/75 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-[15px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {campuses.map((campus) => (
              <a
                key={campus.id}
                href={`#${campus.slug}`}
                className="campus-hero-fade group py-5 px-3 sm:px-5 flex items-center justify-between gap-3 hover:bg-white/[0.04] transition-colors"
              >
                <div className="min-w-0">
                  <span className="block font-sans text-[11px] uppercase tracking-[0.18em] text-[#00bcda] mb-1">
                    {campus.code} / {campus.zone}
                  </span>
                  <span className="block font-display font-medium text-base sm:text-lg text-white group-hover:text-[#00bcda] transition-colors truncate">
                    {campus.shortName}
                  </span>
                  <span className="block font-sans text-xs text-zinc-400 truncate mt-0.5">
                    {campus.name}
                  </span>
                </div>
                <ArrowDownRight className="w-4 h-4 text-zinc-500 group-hover:text-[#00bcda] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
