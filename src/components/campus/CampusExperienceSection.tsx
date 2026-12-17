"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, PhoneCall } from "lucide-react";
import WorkshopsSection, {
  WorkshopItem,
} from "@/components/student-life/WorkshopsSection";
import { Campus } from "@/types";

interface CampusExperienceSectionProps {
  campus: Campus;
}

export default function CampusExperienceSection({
  campus,
}: CampusExperienceSectionProps) {
  const sliderItems: WorkshopItem[] = [
    ...campus.experienceHighlights.map((item, idx) => ({
      number: String(idx + 1).padStart(2, "0"),
      title: item.title,
      desc: item.description,
      src: item.image,
    })),
    ...campus.facilities.slice(0, 3).map((facility, idx) => ({
      number: String(campus.experienceHighlights.length + idx + 1).padStart(
        2,
        "0"
      ),
      title: facility.title,
      desc: facility.description,
      src: facility.image,
    })),
  ];

  return (
    <>
      {/* CAMPUS LIFE & ENVIRONMENT (3D PERSPECTIVE SLIDER MATCHING STUDENT LIFE) */}
      <WorkshopsSection
        id="campus-experience"
        title="Campus Life &"
        gradientTitle="Environment."
        description={`Experience a vibrant learning environment at ${campus.name} (${campus.location})-combining practitioner masterclasses, student-led clubs, modern spaces, and holistic campus life.`}
        items={sliderItems}
        className="border-t-0"
        style={{
          background:
            "linear-gradient(28deg, rgba(7, 116, 130, 1) 0%, rgba(0, 59, 77, 1) 48%, rgb(79 7 65) 100%)",
        }}
      />

      {/* LOCATION & CONNECTIVITY BAND */}
      <section className="py-16 lg:py-20 bg-[#faf6f3] text-zinc-900 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-[15px]">
          <div className="relative overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 p-7 sm:p-10 lg:p-12 shadow-2xl text-white">
            {/* Subtle Dot Pattern Overlay */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(255 255 255 / 15%) 1.25px, transparent 1.25px)",
                backgroundSize: "16px 16px",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
              <span className="block font-sans text-xs uppercase tracking-[0.16em] text-[#00bcda] mb-2">
                Location &amp; Connectivity
              </span>
              <h3 className="font-display text-[22px] leading-snug font-medium text-white mb-3">
                Visit {campus.name}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-5 flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00bcda] shrink-0 mt-1" />
                <span>{campus.address}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={campus.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#00bcda] hover:text-[#42d392] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <span className="text-zinc-600">|</span>
                <a
                  href={`tel:${campus.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#00bcda] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#42d392]" />
                  <span>{campus.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-8 lg:border-l border-white/15">
              <h4 className="font-sans text-xs uppercase tracking-[0.16em] text-zinc-400 font-semibold mb-4">
                Transit &amp; Neighbourhood Advantages
              </h4>
              <ul className="space-y-3 mb-7">
                {campus.connectivityNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-200 font-normal"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00bcda] shrink-0 mt-2" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              {/* Compact Schedule Your Visit Row */}
              <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block font-sans text-xs uppercase tracking-[0.16em] text-[#00bcda] mb-0.5">
                    Schedule Your Visit
                  </span>
                  <p className="text-sm text-zinc-300 font-light">
                    Tour {campus.shortName} &amp; meet our admissions team.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <Link
                    href="/contact-us"
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00629f] to-[#00bcda] text-white font-kanit text-xs font-medium uppercase tracking-[0.5px] hover:opacity-95 transition-all inline-flex items-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`tel:${campus.phone.replace(/\s+/g, "")}`}
                    className="px-5 py-2.5 rounded-full border border-white/25 hover:border-white/60 bg-white/5 hover:bg-white/10 text-white font-kanit text-xs font-medium uppercase tracking-[0.5px] transition-all inline-flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#42d392]" />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
