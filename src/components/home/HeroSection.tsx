"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import SplitText from "@/components/ui/SplitText";
import { HOME_HERO_SLIDES } from "@/data/homeData";
import { HeroSlide } from "@/types";

interface HeroSectionProps {
  slides?: HeroSlide[];
}

function SlideCtaIcon({ icon }: { icon: HeroSlide["ctaIcon"] }) {
  if (icon === "download") {
    return (
      <svg
        className="w-4.5 h-4.5 group-hover:translate-y-0.5 transition-transform duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
    );
  }
  if (icon === "map-pin") {
    return (
      <svg
        className="w-4.5 h-4.5 group-hover:scale-110 transition-transform duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    );
  }
  return (
    <svg
      className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform duration-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

export default function HeroSection({
  slides = HOME_HERO_SLIDES,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const isInitialSlide = useRef(true);
  const heroRef = useRef<HTMLElement>(null);

  // Automatic hero slide changer (every 6 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        ".hero-bg",
        { scale: 1.05, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.4, ease: "power3.out" }
      );
      tl.fromTo(
        ".hero-cta",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.9"
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // Slide change CTA animation
  useEffect(() => {
    if (isInitialSlide.current) {
      isInitialSlide.current = false;
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-cta",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [activeSlide]);

  const currentSlide = slides[activeSlide] ?? slides[0];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-center pt-28 pb-16 overflow-hidden select-none"
    >
      {/* Background Slider Images with Ken Burns effect */}
      <div className="absolute inset-0 z-0 overflow-hidden hero-bg">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.bgImage}
              alt={`IMSR Campus Slide ${idx + 1}`}
              fill
              sizes="100vw"
              className={`object-cover object-center brightness-[0.42] ${
                idx === activeSlide ? "animate-ken-burns" : ""
              }`}
              priority={idx === 0}
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Diagonal Light Leak overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-transparent to-transparent opacity-80 z-10" />

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-[15px] flex flex-col justify-center items-start min-h-[calc(100vh-180px)]">
        <div className="max-w-4xl flex flex-col items-start text-left text-white pr-4">
          <h1 className="hero-title-part font-display font-medium text-5xl sm:text-7xl md:text-[90px] tracking-tight leading-[0.85] text-white select-none flex flex-col items-start gap-y-0">
            <SplitText
              text={currentSlide.titleFirst}
              active={true}
              className="text-white"
            />
            <SplitText
              text={currentSlide.titleSecond}
              active={true}
              className="text-brand-secondary"
            />
          </h1>

          <div className="hero-cta mt-12 flex flex-wrap gap-4 items-center">
            <Link
              href={currentSlide.ctaHref}
              className="btn-fill-effect group flex items-center justify-center gap-2.5 px-6.5 h-[50px] rounded-full border border-white/20 bg-white/10 text-white font-kanit text-[15px] font-medium uppercase tracking-[0.4px] shadow-lg transition-all duration-300 select-none active:scale-[0.98]"
              style={
                {
                  "--btn-hover-bg": "#00bcda",
                  height: "50px",
                } as React.CSSProperties
              }
            >
              <div className="relative z-10 flex items-center gap-2.5">
                <span>{currentSlide.ctaLabel}</span>
                <SlideCtaIcon icon={currentSlide.ctaIcon} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
