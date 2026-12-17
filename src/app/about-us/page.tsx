"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutStickyStorySection from "@/components/about/AboutStickyStorySection";
import HeroSplitWords from "@/components/ui/HeroSplitWords";
import { getFaqsBySectionStatic } from "@/services";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ChevronRight } from "lucide-react";

const AboutImageTextRevealSection = dynamic(
  () => import("@/components/about/AboutImageTextRevealSection")
);
const AboutBentoGridSection = dynamic(
  () => import("@/components/about/AboutBentoGridSection")
);
const AboutVisionMissionParallax = dynamic(
  () => import("@/components/about/AboutVisionMissionParallax")
);
const AboutAcademicCouncilSection = dynamic(
  () => import("@/components/about/AboutAcademicCouncilSection")
);
const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutUsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in hero background
      gsap.fromTo(
        ".about-hero-bg",
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
      );

      // 1. Heading text reveal
      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll(".anim-word");
        gsap.fromTo(
          words,
          { y: "100%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 0.8,
            stagger: 0.06,
            ease: "power3.out",
            delay: 0.1,
          }
        );

        const gradientSpan = headingRef.current.querySelector(".fade-up-scroll");
        if (gradientSpan) {
          gsap.fromTo(
            gradientSpan,
            { y: 25, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: 0.35,
              ease: "power3.out",
            }
          );
        }
      }

      // Hero text stagger
      gsap.fromTo(
        ".about-hero-animate",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden text-zinc-900 font-sans">
      {/* HEADER MATCHING HOME & PROGRAM PAGES */}
      <Header activeNav="About Us" />

      {/* HERO BANNER */}
      <section ref={heroRef} className="relative min-h-[85vh] w-full flex flex-col justify-end pt-32 pb-[60px] overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 z-0 about-hero-bg overflow-hidden">
          <Image
            src="/images/hero-slider/hero-slider2.jpg"
            alt="IMSR Campus Leadership"
            fill
            className="object-cover object-center brightness-[0.38]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-[15px] w-full flex flex-col items-start text-left">
          {/* BREADCRUMB MATCHING STUDENT LIFE PAGE */}
          <div className="about-hero-animate flex items-center gap-2 text-sm text-zinc-400 mb-6 font-sans">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-zinc-600" />
            <span className="text-zinc-200 font-medium truncate">
              About Us
            </span>
          </div>

          {/* HERO TITLE & SUBTITLE */}
          <div className="max-w-4xl w-full flex flex-col items-start text-left">
            <h1
              ref={headingRef}
              className="font-display font-medium text-[26px] leading-[27px] sm:text-[48px] sm:leading-[45px] tracking-tight text-white text-left mb-6"
            >
              <HeroSplitWords text="Shaping Future Leaders in" />
              <br className="hidden sm:inline" />
              <span
                className="font-medium inline-block pb-1 italic font-serif fade-up-scroll pr-3 opacity-0"
                style={{
                  background: "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Business &amp; Innovation
              </span>
            </h1>

            <p className="about-hero-animate text-zinc-300 font-sans font-light text-[18px] leading-relaxed max-w-3xl mb-4 text-left">
              The Institute of Management Studies and Research (IMSR) empowers aspiring leaders and professionals with practical leadership and business excellence.
            </p>
          </div>
        </div>
      </section>

      {/* DUAL-COLUMN STICKY STORY SECTION */}
      <AboutStickyStorySection />

       {/* VISION & MISSION PARALLAX SCROLL SECTION */}
      <AboutVisionMissionParallax />

       {/* BENTO GRID STATS & MISSION SECTION */}
      <AboutBentoGridSection />

      {/* ACADEMIC AND INDUSTRY COUNCIL SECTION */}
      <AboutAcademicCouncilSection />

      {/* SCROLL TEXT IMAGE REVEAL ANIMATION SECTION */}
      <AboutImageTextRevealSection />

      {/* FREQUENTLY ASKED QUESTIONS (FAQS) SECTION */}
      <FAQs
        items={getFaqsBySectionStatic("about")}
        subtitle="Everything you need to know about Future Varsity - IMSR's legacy, academic excellence, and campus infrastructure."
      />

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
