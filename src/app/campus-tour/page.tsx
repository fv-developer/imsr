"use client";

import React from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CampusTourHero from "@/components/campus/CampusTourHero";
import CampusBentoGallery from "@/components/campus/CampusBentoGallery";
import CampusShowcaseRow from "@/components/campus/CampusShowcaseRow";
import {
  getAllCampusesStatic,
  getFaqsBySectionStatic,
} from "@/services";

const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

export default function CampusTourPage() {
  const allCampuses = getAllCampusesStatic();
  const campusFaqs = getFaqsBySectionStatic("campus-life");

  return (
    <main className="min-h-screen bg-white text-zinc-900 font-sans overflow-x-clip selection:bg-[#00bcda] selection:text-white">
      <Header activeNav="Campus Tour" />
      <CampusTourHero campuses={allCampuses} />
      <CampusBentoGallery />

      {/* Alternating Light & Dark Editorial Campus Chapters */}
      <div id="campus-directory">
        {allCampuses.map((campus, idx) => (
          <CampusShowcaseRow key={campus.id} campus={campus} index={idx} />
        ))}
      </div>

      <FAQs
        items={campusFaqs}
        subtitle="Common questions about IMSR Mumbai campuses, infrastructure, commute, and student facilities."
      />

      <Footer />
    </main>
  );
}
