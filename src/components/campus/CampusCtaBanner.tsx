"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Campus } from "@/types";

interface CampusCtaBannerProps {
  currentCampus?: Campus;
  otherCampuses?: Campus[];
}

export default function CampusCtaBanner({
  otherCampuses = [],
}: CampusCtaBannerProps) {
  if (otherCampuses.length === 0) return null;

  return (
    <section className="py-16 lg:py-20 bg-white text-zinc-900 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-[15px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block font-sans text-xs uppercase tracking-[0.18em] text-[#00629f] mb-2">
              Continue Your Tour
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-zinc-950">
              Explore Other IMSR Campuses
            </h2>
          </div>
          <Link
            href="/campus-tour"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00629f] hover:text-[#00bcda] transition-colors"
          >
            <span>View All Campuses</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherCampuses.map((campus) => (
            <Link
              key={campus.id}
              href={`/campus-tour/${campus.slug}`}
              className="group block"
            >
              <div className="relative h-[280px] sm:h-[320px] w-full rounded-xl overflow-hidden bg-zinc-900 mb-4">
                <Image
                  src={campus.heroImage}
                  alt={campus.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/20 to-transparent" />
                <span className="absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md font-sans text-xs font-semibold uppercase tracking-[0.12em] text-zinc-950 shadow-md">
                  {campus.location}
                </span>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[20px] leading-snug font-medium text-zinc-950 group-hover:text-[#00629f] transition-colors">
                    {campus.name}
                  </h3>
                  <p className="text-[15px] text-zinc-600 font-normal mt-1">
                    {campus.programSlugs.length} Programmes Available
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#00629f] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
