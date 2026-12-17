"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import HeroSplitWords from "@/components/ui/HeroSplitWords";

export default function ContactHero() {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-hero-bg",
        { scale: 1.06, opacity: 0 },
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

        const accent = headingRef.current.querySelector(".fade-up-scroll");
        if (accent) {
          gsap.fromTo(
            accent,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, delay: 0.3, ease: "power3.out" }
          );
        }
      }

      gsap.fromTo(
        ".contact-hero-fade",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.3,
          ease: "power3.out",
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[54vh] sm:min-h-[58vh] w-full flex flex-col justify-end bg-[#0a1c33] text-white pt-36 pb-14 sm:pb-16 overflow-hidden"
    >
      {/* Background Visual */}
      <div className="absolute inset-0 z-0 contact-hero-bg overflow-hidden">
        <Image
          src="/images/campus_explore.jpg"
          alt="Contact Future Varsity – IMSR Mumbai Campuses"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center brightness-[0.32]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1c33]/95 via-[#0a1c33]/75 to-[#0a1c33]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1c33] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-[15px] w-full flex flex-col items-start text-left">
        <div className="contact-hero-fade flex items-center gap-2 text-sm text-zinc-400 mb-5 font-sans">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
          <span className="text-zinc-200 font-medium">Contact Us</span>
        </div>

        <div className="max-w-4xl w-full">
          <h1
            ref={headingRef}
            className="font-display font-medium text-[26px] leading-[27px] sm:text-[48px] sm:leading-[45px] tracking-tight text-white text-left mb-6"
          >
            <HeroSplitWords text="Get in Touch With" />
            <br />
            <span
              className="font-medium inline-block pb-1 italic font-serif fade-up-scroll pr-2 opacity-0"
              style={{
                background:
                  "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Our Mumbai Campuses
            </span>
          </h1>

          <p className="contact-hero-fade text-zinc-300 font-sans font-light text-[16px] sm:text-[18px] leading-relaxed max-w-2xl text-left">
            Reach out to our admissions advisors across Malad West, Kandivali
            East, Ghatkopar East, and Bhandup East for programme guidance,
            scholarships, or a guided campus visit.
          </p>
        </div>
      </div>
    </section>
  );
}
