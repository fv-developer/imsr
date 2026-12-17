"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import HeroSplitWords from "@/components/ui/HeroSplitWords";

export default function ScholarshipsHero() {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".scholarships-hero-bg",
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
      );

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

      gsap.fromTo(
        ".scholarships-hero-animate",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[85vh] w-full flex flex-col justify-end bg-zinc-950 text-white pt-32 pb-[60px] overflow-hidden"
    >
      <div className="absolute inset-0 z-0 scholarships-hero-bg overflow-hidden">
        <Image
          src="/images/student-life/student-life.webp"
          alt="Scholarships & Early Bird Offers at Future Varsity – IMSR"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.38]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-[15px] w-full flex flex-col items-start text-left">
        <div className="scholarships-hero-animate flex items-center gap-2 text-sm text-zinc-400 mb-6 font-sans">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
          <span className="text-zinc-200 font-medium truncate">
            Scholarships
          </span>
        </div>

        <div className="max-w-4xl w-full flex flex-col items-start text-left">
          <h1
            ref={headingRef}
            className="font-display font-medium text-[26px] leading-[27px] sm:text-[48px] sm:leading-[45px] tracking-tight text-white text-left mb-6"
          >
            <HeroSplitWords text="Scholarships & Early Bird Offers at" />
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
              Future Varsity – IMSR
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
