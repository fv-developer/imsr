"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScholarshipsHero from "@/components/scholarships/ScholarshipsHero";
import ScholarshipOpportunitiesSection from "@/components/scholarships/ScholarshipOpportunitiesSection";
import ScholarshipsProgrammesSection, {
  ScholarshipsClosingBanner,
} from "@/components/scholarships/ScholarshipsProgrammesSection";
import { getFaqsBySectionStatic } from "@/services";

const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

export default function ScholarshipsPage() {
  const faqs = getFaqsBySectionStatic("scholarships");

  return (
    <main className="min-h-screen bg-white text-zinc-900 relative selection:bg-[#00bcda] selection:text-white font-sans overflow-x-hidden">
      <Header activeNav="Scholarships" />
      <ScholarshipsHero />
      <ScholarshipOpportunitiesSection />
      <ScholarshipsProgrammesSection />
      <FAQs
        items={faqs}
        titlePrefix="Frequently"
        titleHighlight="Asked Questions"
        subtitle="Everything you need to know about scholarships, eligibility, and early bird admission benefits at IMSR."
      />
      <ScholarshipsClosingBanner />
      <Footer />
    </main>
  );
}
