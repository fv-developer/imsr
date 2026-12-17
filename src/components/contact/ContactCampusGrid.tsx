"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { ContactCampusInfo } from "@/data/contactData";

interface ContactCampusGridProps {
  campuses: ContactCampusInfo[];
  onEnquireCampus: (campusId: string) => void;
  onSelectMapCampus: (campusId: string) => void;
}

export default function ContactCampusGrid({
  campuses,
  onEnquireCampus,
  onSelectMapCampus,
}: ContactCampusGridProps) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-[15px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8">
          {campuses.map((campus) => (
            <article
              key={campus.id}
              className="group bg-white rounded-2xl border border-zinc-200/90 shadow-[0_2px_16px_rgba(10,28,51,0.04)] hover:shadow-[0_14px_38px_rgba(10,28,51,0.10)] transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Top Campus Image Banner */}
              <div className="relative h-[220px] sm:h-[245px] w-full overflow-hidden bg-zinc-900">
                <Image
                  src={campus.image}
                  alt={campus.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Subtle Scrims */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25" />

                {/* Top-Left Area Pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-sans font-normal tracking-wide border border-white/10">
                    {campus.areaBadge}
                  </span>
                </div>

                {/* Top-Right Index Number */}
                <div className="absolute top-4 right-4">
                  <span className="text-white/90 text-xs sm:text-[13px] font-display font-medium tracking-wider">
                    {campus.code}
                  </span>
                </div>

                {/* Bottom-Left Campus Tag */}
                <div className="absolute bottom-3.5 left-4">
                  <span className="text-white text-[11px] font-sans font-medium uppercase tracking-[0.18em] drop-shadow">
                    {campus.shortTag}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h2 className="font-display font-medium text-[21px] sm:text-[24px] leading-snug text-zinc-950 mb-3.5">
                  {campus.title}
                </h2>

                {/* Address */}
                <div className="flex items-start gap-2.5 text-[14px] text-zinc-600 font-sans font-light leading-relaxed pb-5 mb-5 border-b border-zinc-100">
                  <MapPin className="w-4 h-4 text-[#00629f] mt-0.5 flex-shrink-0" />
                  <span>{campus.address}</span>
                </div>

                {/* Contact Info Rows */}
                <div className="space-y-2.5 text-[14px] font-sans font-light text-zinc-700">
                  {/* Email */}
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#00629f] flex-shrink-0" />
                    <a
                      href={`mailto:${campus.email}`}
                      className="text-zinc-800 hover:text-[#00629f] transition-colors break-all"
                    >
                      {campus.email}
                    </a>
                  </div>

                  {/* Phones */}
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <Phone className="w-4 h-4 text-[#00629f] flex-shrink-0" />
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-1">
                      {campus.phones.map((phone, idx) => (
                        <React.Fragment key={phone}>
                          {idx > 0 && (
                            <span
                              className="text-zinc-300 select-none"
                              aria-hidden="true"
                            >
                              |
                            </span>
                          )}
                          <a
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            className="text-zinc-800 hover:text-[#00629f] transition-colors"
                          >
                            {phone}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#00629f] flex-shrink-0" />
                    <span className="text-zinc-600">{campus.hours}</span>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-auto pt-7 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectMapCampus(campus.id)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-sans font-normal text-zinc-600 hover:text-[#00629f] transition-colors cursor-pointer"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireCampus(campus.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00629f] hover:bg-[#00937e] text-white text-[13.5px] font-sans font-normal tracking-wide transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
                  >
                    <span>Enquire for Campus</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
