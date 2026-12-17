"use client";

import React from "react";
import { Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { ContactCampusInfo } from "@/data/contactData";

interface ContactMapSectionProps {
  campuses: ContactCampusInfo[];
  activeCampusId: string;
  onSelectCampus: (campusId: string) => void;
}

export default function ContactMapSection({
  campuses,
  activeCampusId,
  onSelectCampus,
}: ContactMapSectionProps) {
  const activeCampus =
    campuses.find((c) => c.id === activeCampusId) ?? campuses[0];

  return (
    <section
      id="campus-map"
      className="relative z-0 isolate pb-16 sm:pb-24 bg-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-[15px]">
        <div className="rounded-2xl overflow-hidden bg-[#0a1c33] text-white shadow-[0_20px_50px_rgba(10,28,51,0.18)] border border-white/10">
          {/* Top Navigation Bar */}
          <div className="px-6 sm:px-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="py-4">
              <h2 className="font-display font-medium text-[16px] sm:text-[17px] text-white tracking-wide">
                Campus Map &amp; Directions
              </h2>
            </div>

            {/* Campus Tabs */}
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
              {campuses.map((campus) => {
                const isActive = campus.id === activeCampus.id;
                return (
                  <button
                    key={campus.id}
                    type="button"
                    onClick={() => onSelectCampus(campus.id)}
                    className={`relative py-4 text-[13.5px] sm:text-[14px] font-sans whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "text-white font-medium"
                        : "text-zinc-400 hover:text-zinc-200 font-light"
                    }`}
                  >
                    {campus.areaBadge}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00bcda] rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Content: Left Details + Right Interactive Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between bg-[#0a1c33]">
              <div>
                <p className="text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-[#00bcda] mb-2.5">
                  CAMPUS {activeCampus.code} ·{" "}
                  {activeCampus.areaBadge.toUpperCase()}
                </p>

                <h3 className="font-display font-medium text-[24px] sm:text-[28px] leading-[1.2] text-white mb-4">
                  {activeCampus.title}
                </h3>

                <p className="text-[14.5px] font-sans font-light text-zinc-300 leading-relaxed">
                  {activeCampus.address}
                </p>

                <div className="border-t border-white/10 my-6" />

                <ul className="space-y-3.5 text-[14px] font-sans font-light text-zinc-200">
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#00bcda] flex-shrink-0" />
                    <a
                      href={`tel:${activeCampus.phones[0].replace(/\s+/g, "")}`}
                      className="hover:text-[#00bcda] transition-colors"
                    >
                      {activeCampus.phones[0]}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#00bcda] flex-shrink-0" />
                    <a
                      href={`mailto:${activeCampus.email}`}
                      className="hover:text-[#00bcda] transition-colors break-all"
                    >
                      {activeCampus.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#00bcda] flex-shrink-0" />
                    <span className="text-zinc-300">{activeCampus.hours}</span>
                  </li>
                </ul>
              </div>

              {/* Open in Google Maps CTA */}
              <div className="mt-8">
                <a
                  href={activeCampus.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-[#00629f] hover:bg-[#00937e] text-[14px] font-sans font-normal text-white shadow-lg shadow-[#00629f]/20 transition-all duration-300"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            {/* Right Google Map Embed */}
            <div className="lg:col-span-8 relative z-0 min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] bg-zinc-100">
              <iframe
                key={activeCampus.id}
                src={activeCampus.mapEmbedUrl}
                title={`Map of ${activeCampus.title}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] border-0"
                style={{ pointerEvents: "auto" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
