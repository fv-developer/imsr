"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  PhoneCall,
  TrendingUp,
} from "lucide-react";
import {
  ApplicationStepItem,
  SCHOLARSHIP_APPLICATION_STEPS,
  SCHOLARSHIP_PROGRAMMES,
  ScholarshipProgrammeItem,
} from "@/data/scholarshipsData";

function ProgrammeIcon({ name }: { name: ScholarshipProgrammeItem["iconName"] }) {
  switch (name) {
    case "briefcase":
      return <Briefcase className="w-6 h-6 text-[#00629f]" />;
    case "trending-up":
      return <TrendingUp className="w-6 h-6 text-[#00a876]" />;
    case "lightbulb":
      return <Lightbulb className="w-6 h-6 text-amber-500" />;
    case "cpu":
      return <Cpu className="w-6 h-6 text-teal-600" />;
    case "layers":
      return <Layers className="w-6 h-6 text-fuchsia-600" />;
  }
}

function StepIcon({ name }: { name: ApplicationStepItem["iconName"] }) {
  switch (name) {
    case "compass":
      return <Compass className="w-6 h-6 text-emerald-400" />;
    case "file-text":
      return <FileText className="w-6 h-6 text-cyan-400" />;
    case "check-circle":
      return <CheckCircle2 className="w-6 h-6 text-amber-400" />;
    case "book-open":
      return <BookOpen className="w-6 h-6 text-teal-400" />;
    case "graduation-cap":
      return <GraduationCap className="w-6 h-6 text-fuchsia-400" />;
  }
}

export default function ScholarshipsProgrammesSection() {
  return (
    <>
      {/* EXPLORE PROGRAMMES AT IMSR */}
      <section className="py-20 sm:py-24 relative overflow-hidden bg-white text-zinc-900 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-zinc-950 tracking-tight leading-tight mb-4">
              Explore Programmes{" "}
              <span
                className="font-medium inline-block pr-3 italic font-serif"
                style={{
                  background: "linear-gradient(135deg, #00629f, #00bcda)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                at IMSR
              </span>
            </h2>
            <p className="text-zinc-600 font-light text-base sm:text-lg leading-relaxed">
              Discover programmes designed to help you develop relevant
              knowledge, practical skills, and industry-oriented perspectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SCHOLARSHIP_PROGRAMMES.map((prog) => (
              <div
                key={prog.title}
                className="rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-[#00bcda]/60 hover:bg-white hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div className="relative w-full h-44 overflow-hidden bg-zinc-950">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-white/90 shadow-md">
                    <ProgrammeIcon name={prog.iconName} />
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-display font-medium text-xl text-zinc-950 mb-2.5 group-hover:text-[#00629f] transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-base sm:text-lg text-zinc-600 font-light leading-relaxed mb-6">
                      {prog.description}
                    </p>
                  </div>

                  <Link
                    href={prog.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00629f] hover:text-[#00bcda] transition-colors group/link"
                  >
                    <span>View Programme</span>
                    <ArrowUpRight className="w-4 h-4 group-link-hover:translate-x-0.5 group-link-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-slate-100 border border-slate-200 text-center">
            <p className="text-xs sm:text-sm text-zinc-700 font-light italic">
              Contact the admissions team to confirm programme availability,
              applicable scholarship schemes, and early bird offers for your
              chosen course.
            </p>
          </div>
        </div>
      </section>

      {/* HOW TO APPLY */}
      <section
        className="py-20 sm:py-24 relative overflow-hidden text-white border-b border-zinc-900"
        style={{
          background:
            "linear-gradient(135deg, #072a38 0%, #031c26 50%, #09131f 100%)",
        }}
      >
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#00bcda]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
              How to Apply for Scholarships and Early Bird Offers
            </h2>
            <p className="text-zinc-300 font-light text-base sm:text-lg leading-relaxed">
              Getting started is simple. Follow these steps to explore the
              opportunities available to you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SCHOLARSHIP_APPLICATION_STEPS.map((stepItem, idx) => (
              <div
                key={stepItem.step}
                className={`rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/10 p-8 hover:border-emerald-400/50 hover:bg-white/[0.07] transition-all duration-300 shadow-xl flex flex-col justify-between group ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-bold text-zinc-500 group-hover:text-emerald-400 transition-colors">
                      {stepItem.step}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/10 border border-white/15 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30 transition-colors">
                      <StepIcon name={stepItem.iconName} />
                    </div>
                  </div>
                  <h3 className="font-display font-medium text-lg text-white mb-3">
                    Step {idx + 1}: {stepItem.title}
                  </h3>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">
                    {stepItem.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ScholarshipsClosingBanner() {
  return (
    <section
      id="enquire"
      className="py-20 sm:py-28 relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(135deg, #02384d 0%, #00567a 50%, #008fa8 100%)",
      }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-white/10 blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="p-8 sm:p-14 lg:p-16 rounded-3xl bg-black/25 backdrop-blur-xl border border-white/20 shadow-2xl relative overflow-hidden">
          <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-6">
            Take the First Step Towards Your Future
          </h2>

          <div className="max-w-2xl mx-auto text-white/90 font-light text-base sm:text-lg leading-relaxed space-y-4 mb-8">
            <p>
              Your ambitions deserve the right opportunities. Connect with
              Future Varsity – Institute of Management Studies &amp; Research to
              learn more about available scholarships, early bird admission
              offers, and the programmes that can help you work towards your
              goals.
            </p>
            <p className="text-white font-medium text-base sm:text-lg">
              Enquire today to understand your options and plan your next step
              with confidence.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/programs/bba-in-business-administration#apply"
              className="px-8 py-4 rounded-full bg-white text-zinc-950 hover:bg-zinc-100 font-kanit font-medium text-[15px] uppercase tracking-[0.4px] transition-all duration-300 shadow-2xl inline-flex items-center justify-center gap-2.5 group hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4.5 h-4.5 text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <a
              href="tel:+918526053333"
              className="px-8 py-4 rounded-full border border-white/30 hover:border-white/60 text-white font-kanit font-medium text-[15px] uppercase tracking-[0.4px] hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2.5"
            >
              <PhoneCall className="w-4.5 h-4.5 text-emerald-300" />
              <span>Talk To An Admission Counsellor</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
