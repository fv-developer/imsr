"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, ChevronRight, MapPin } from "lucide-react";
import HeroSplitWords from "@/components/ui/HeroSplitWords";
import { Campus } from "@/types";

interface CampusDetailHeroProps {
  campus: Campus;
}

export default function CampusDetailHero({ campus }: CampusDetailHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".campus-detail-bg",
        { scale: 1.07, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.25, ease: "power3.out" }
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
        ".campus-detail-fade",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.35,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [campus.slug]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[88vh] w-full flex flex-col justify-end bg-zinc-950 text-white pt-36 pb-0 overflow-hidden"
    >
      {/* Background Campus Photography */}
      <div className="absolute inset-0 z-0 campus-detail-bg overflow-hidden">
        <Image
          src={campus.heroImage}
          alt={`${campus.name} – ${campus.location}`}
          fill
          sizes="100vw"
          priority
          className="object-cover object-center brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/92 via-zinc-950/60 to-zinc-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-[15px] w-full pb-14 lg:pb-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="campus-detail-fade flex flex-wrap items-center gap-2 text-sm text-zinc-400 mb-6 font-sans"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
          <Link
            href="/campus-tour"
            className="hover:text-white transition-colors"
          >
            Campus Tour
          </Link>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
          <span className="text-zinc-200 font-medium">{campus.shortName}</span>
        </nav>

        <h1
          ref={headingRef}
          className="font-display font-medium text-[26px] leading-[27px] sm:text-[48px] sm:leading-[45px] tracking-tight text-white text-left mb-5"
        >
          <span className="lg:whitespace-nowrap inline-block">
            <HeroSplitWords text={campus.name} />
          </span>
          <br className="hidden sm:inline" />
          <span
            className="font-medium inline-block pb-1 italic font-serif fade-up-scroll pr-3 opacity-0"
            style={{
              background:
                "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {campus.location}
          </span>
        </h1>

        {/* Full Address Line */}
        <div className="campus-detail-fade flex items-start gap-2.5 text-[16px] sm:text-[17px] text-zinc-200 font-light max-w-3xl mb-7">
          <MapPin className="w-4.5 h-4.5 text-[#00bcda] shrink-0 mt-1" />
          <span>{campus.address}</span>
        </div>

        {/* CTA Buttons Below Address */}
        <div className="campus-detail-fade flex flex-wrap items-center gap-4">
          <a
            href="#campus-programs"
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00629f] to-[#00bcda] text-white font-kanit font-medium text-[15px] uppercase tracking-[0.4px] hover:opacity-95 transition-all duration-300 shadow-lg shadow-[#00629f]/25 inline-flex items-center gap-2 group"
          >
            <span>View Programmes</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href={campus.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 rounded-full border border-white/25 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-kanit font-medium text-[15px] uppercase tracking-[0.4px] transition-all duration-300 inline-flex items-center gap-2 group"
          >
            <span>Directions</span>
            <ArrowUpRight className="w-4 h-4 text-[#00bcda] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Bottom 4-Column Quick Facts Bar */}
      <div className="relative z-10 w-full border-t border-white/15 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-[15px]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {campus.quickFacts.map((fact) => (
              <div key={fact.label} className="py-5 px-3 sm:px-5">
                <span className="block font-sans text-[11px] uppercase tracking-[0.16em] text-zinc-400 mb-1">
                  {fact.label}
                </span>
                <span className="block font-display text-base sm:text-lg font-medium text-white">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
