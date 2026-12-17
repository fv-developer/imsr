"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import ProgramHeroSection from "./ProgramHeroSection";
import ProgramSubNav from "@/components/programs/bba-business-administration/ProgramSubNav";
import ProgramOverviewSection from "./ProgramOverviewSection";
import ProgramCareerStatsSection from "./ProgramCareerStatsSection";
import { getProgramFaqs } from "@/data/faqsData";
import Footer from "@/components/layout/Footer";
import { ProgramConfig } from "@/data/programsData";

const ProgramCurriculumSection = dynamic(
  () => import("./ProgramCurriculumSection")
);
const BbaExperienceLearningSection = dynamic(
  () =>
    import(
      "@/components/programs/bba-business-administration/BbaExperienceLearningSection"
    )
);
const ScholarshipOffersSection = dynamic(
  () => import("./ScholarshipOffersSection")
);
const BbaPlacementSection = dynamic(
  () =>
    import(
      "@/components/programs/bba-business-administration/BbaPlacementSection"
    )
);
const PlacementPartners = dynamic(
  () => import("@/components/home/PlacementPartners")
);
const BookingSection = dynamic(
  () => import("@/components/home/BookingSection")
);
const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

export default function ProgramPageTemplate({ config }: { config: ProgramConfig }) {
  return (
    <main className="min-h-screen bg-zinc-950 text-white relative selection:bg-[#00bcda] selection:text-white font-sans">
      {/* HEADER MATCHING ALL PAGES */}
      <Header activeNav="Programs" />

      {/* SECTION 1: HERO / PROGRAM HEADER */}
      <ProgramHeroSection config={config} />

      {/* STICKY PROGRAM SUB NAV */}
      <ProgramSubNav />

      {/* SECTION 2: PROGRAM OVERVIEW */}
      <ProgramOverviewSection config={config} />

      {/* SECTION 3: CAREER STATS */}
      <ProgramCareerStatsSection config={config} />

      {/* SECTION 4: PROGRAM CURRICULUM */}
      <ProgramCurriculumSection config={config} />

      {/* SECTION 5: EXPERIENTIAL LEARNING */}
      <BbaExperienceLearningSection />

      {/* SCHOLARSHIPS & EARLY BIRD OFFERS */}
      <ScholarshipOffersSection />

      {/* SECTION 6: INDUSTRY PLACEMENT */}
      <BbaPlacementSection />

      {/* STUDENT SUCCESS STORIES (Temporarily hidden as requested) */}
      {/* <StudentSuccessStories /> */}

      {/* SECTION 7: OUR INDUSTRY PLACEMENT PARTNERS */}
      <PlacementPartners />

      {/* SECTION 8: ADMISSIONS COUNSELING & CALENDLY BOOKING FORM */}
      <BookingSection />

      {/* SECTION 9: FREQUENTLY ASKED QUESTIONS */}
      <FAQs
        items={getProgramFaqs(config?.slug || "")}
        subtitle={`Frequently asked questions about the ${config?.title || "selected"} programme.`}
      />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}
