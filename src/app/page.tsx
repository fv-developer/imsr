"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AdmissionsTicker from "@/components/layout/AdmissionsTicker";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import Programs from "@/components/home/Programs";
import StatsOverview from "@/components/home/StatsOverview";
import { getHomeFaqCategories } from "@/services";

// Code-split heavy below-the-fold sections for faster initial load
const ExploreCampusHorizontal = dynamic(
  () => import("@/components/home/ExploreCampusHorizontal")
);
const StudentLifeBannerSection = dynamic(
  () => import("@/components/home/StudentLifeBannerSection")
);
const CampusActivity = dynamic(
  () => import("@/components/home/CampusActivity")
);
const BbaPlacementSection = dynamic(
  () =>
    import(
      "@/components/programs/bba-business-administration/BbaPlacementSection"
    )
);
const StudentTestimonials = dynamic(
  () => import("@/components/home/StudentTestimonials")
);
const PlacementPartners = dynamic(
  () => import("@/components/home/PlacementPartners")
);
const BookingSection = dynamic(
  () => import("@/components/home/BookingSection")
);
const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const faqCategories = getHomeFaqCategories();

  // Shared GSAP scroll reveal animations for homepage sections
  useEffect(() => {
    const ctx = gsap.context(() => {
      document.querySelectorAll(".reveal-container").forEach((container) => {
        const img = container.querySelector(".reveal-img");
        if (!img) return;
        gsap.set(container, { clipPath: "inset(0% 100% 0% 0%)" });
        gsap.set(img, { scale: 1.3 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
        tl.to(container, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: "power2.inOut",
        }).to(img, { scale: 1, duration: 1.5, ease: "power2.out" }, "<");
      });

      const scrollAnimations: Array<[string, gsap.TweenVars, gsap.TweenVars]> = [
        [".fade-up-scroll", { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }],
        [".fade-up", { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }],
        [".fade-down", { y: -35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }],
        [".fade-left", { x: 35, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8 }],
        [".fade-right", { x: -35, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8 }],
        [".scale-in", { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8 }],
      ];

      scrollAnimations.forEach(([selector, fromVars, toVars]) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(el, fromVars, {
            ...toVars,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          });
        });
      });

      document.querySelectorAll(".stat-count").forEach((stat) => {
        const targetVal = parseInt(stat.getAttribute("data-target") || "0", 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: stat, start: "top 85%", once: true },
          onUpdate: () => {
            stat.textContent = `${Math.floor(obj.val)}+`;
          },
        });
      });

      document.querySelectorAll(".stat-line").forEach((line) => {
        gsap.to(line, {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: line, start: "top 90%", once: true },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden text-zinc-900 font-sans">
      <Header activeNav="Home" />
      <HeroSection />
      <AdmissionsTicker />
      <AboutSection />
      <Programs />
      <StatsOverview />
      <ExploreCampusHorizontal />
      <StudentLifeBannerSection />
      <CampusActivity />
      <BbaPlacementSection />
      <StudentTestimonials />
      <PlacementPartners />
      <BookingSection />
      <FAQs
        categories={faqCategories}
        subtitle="Everything you need to know about FV - IMSR Admissions, Programmes, and Campus Life."
      />
      <Footer />
    </div>
  );
}
