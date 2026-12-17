"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import BbaBusinessAdminHeroSection from "@/components/programs/bba-business-administration/BbaBusinessAdminHeroSection";
import ProgramSubNav from "@/components/programs/bba-business-administration/ProgramSubNav";
import BbaOverviewSection from "@/components/programs/bba-business-administration/BbaOverviewSection";
import BbaCareerStatsSection from "@/components/programs/bba-business-administration/BbaCareerStatsSection";
import { BBA_BUSINESS_ADMIN_FAQS } from "@/data/faqsData";
import Footer from "@/components/layout/Footer";

const BbaCurriculumSection = dynamic(
  () =>
    import(
      "@/components/programs/bba-business-administration/BbaCurriculumSection"
    )
);
const BbaExperienceLearningSection = dynamic(
  () =>
    import(
      "@/components/programs/bba-business-administration/BbaExperienceLearningSection"
    )
);
const ScholarshipOffersSection = dynamic(
  () => import("@/components/programs/templates/ScholarshipOffersSection")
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

export default function BbaBusinessAdminPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white relative selection:bg-[#00bcda] selection:text-white font-sans">
      {/* HEADER MATCHING HOME & ABOUT US */}
      <Header activeNav="Programs" />

      {/* SECTION 1: HERO / PROGRAM HEADER */}
      <BbaBusinessAdminHeroSection />

      {/* STICKY PROGRAM SUB NAV */}
      <ProgramSubNav />

      {/* SECTION 2: PROGRAM OVERVIEW */}
      <BbaOverviewSection />

      {/* SECTION 3: CAREER STATS */}
      <BbaCareerStatsSection />

      {/* SECTION 4: PROGRAM CURRICULUM */}
      <BbaCurriculumSection />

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
        items={BBA_BUSINESS_ADMIN_FAQS}
        subtitle="Everything you need to know about the BBA in Business Administration curriculum, outcomes, and admissions."
      />

      {/* FOOTER */}
      <Footer />

    </main>
  );
}
