"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CampusDetailHero from "@/components/campus/CampusDetailHero";
import CampusInfrastructureSection from "@/components/campus/CampusInfrastructureSection";
import {
  getCampusBySlugStatic,
  getCampusProgramsStatic,
  getFaqsBySectionStatic,
  getOtherCampusesStatic,
} from "@/services";

const CampusProgramsSection = dynamic(
  () => import("@/components/campus/CampusProgramsSection")
);
const CampusExperienceSection = dynamic(
  () => import("@/components/campus/CampusExperienceSection")
);
const CampusCtaBanner = dynamic(
  () => import("@/components/campus/CampusCtaBanner")
);
const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

interface CampusDetailClientProps {
  slug: string;
}

export default function CampusDetailClient({ slug }: CampusDetailClientProps) {
  const campus = getCampusBySlugStatic(slug);

  if (!campus) return null;

  const programs = getCampusProgramsStatic(campus);
  const otherCampuses = getOtherCampusesStatic(slug);
  const campusFaqs = getFaqsBySectionStatic("campus-life");

  return (
    <main className="min-h-screen bg-white text-zinc-900 font-sans overflow-x-hidden selection:bg-[#00bcda] selection:text-white">
      <Header activeNav="Campus Tour" />
      <CampusDetailHero campus={campus} />
      <CampusInfrastructureSection campus={campus} />
      <CampusProgramsSection campus={campus} programs={programs} />
      <CampusExperienceSection campus={campus} />
      <CampusCtaBanner currentCampus={campus} otherCampuses={otherCampuses} />
      <FAQs
        items={campusFaqs}
        subtitle={`Frequently asked questions about ${campus.name} (${campus.location}), facilities, and campus life.`}
      />
      <Footer />
    </main>
  );
}
