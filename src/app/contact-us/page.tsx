"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactCampusGrid from "@/components/contact/ContactCampusGrid";
import ContactMapSection from "@/components/contact/ContactMapSection";
import ContactEnquirySection from "@/components/contact/ContactEnquirySection";
import { CONTACT_CAMPUSES } from "@/data/contactData";
import { getFaqsBySectionStatic } from "@/services";

const FAQs = dynamic(() => import("@/components/ui/text-reveal-faqs"));

export default function ContactUsPage() {
  const contactFaqs = getFaqsBySectionStatic("contact");
  const [selectedCampusId, setSelectedCampusId] = useState<string>(
    CONTACT_CAMPUSES[0].id
  );

  const handleEnquireCampus = (campusId: string) => {
    setSelectedCampusId(campusId);
    const el = document.getElementById("enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectMapCampus = (campusId: string) => {
    setSelectedCampusId(campusId);
    const el = document.getElementById("campus-map");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-white text-zinc-900 font-sans overflow-x-hidden selection:bg-[#00bcda] selection:text-white">
      <Header activeNav="Contact Us" />
      <ContactHero />
      <ContactCampusGrid
        campuses={CONTACT_CAMPUSES}
        onEnquireCampus={handleEnquireCampus}
        onSelectMapCampus={handleSelectMapCampus}
      />
      <ContactMapSection
        campuses={CONTACT_CAMPUSES}
        activeCampusId={selectedCampusId}
        onSelectCampus={setSelectedCampusId}
      />
      <ContactEnquirySection
        campuses={CONTACT_CAMPUSES}
        selectedCampusId={selectedCampusId}
        onSelectCampus={setSelectedCampusId}
      />
      <FAQs
        items={contactFaqs}
        subtitle="Answers to common questions about contacting our admissions team, campus locations, and visiting IMSR."
      />
      <Footer />
    </main>
  );
}
