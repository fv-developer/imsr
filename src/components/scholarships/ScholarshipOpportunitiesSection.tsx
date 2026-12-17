"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, PhoneCall } from "lucide-react";
import {
  EARLY_BIRD_BENEFITS,
  SCHOLARSHIP_ELIGIBILITY_STEPS,
} from "@/data/scholarshipsData";

const ACCENT_STYLES = {
  emerald: {
    border: "hover:border-emerald-400/50",
    num: "group-hover:text-emerald-400",
    badge: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    title: "group-hover:text-emerald-300",
  },
  cyan: {
    border: "hover:border-cyan-400/50",
    num: "group-hover:text-cyan-400",
    badge: "text-cyan-300 bg-cyan-500/15 border-cyan-400/30",
    title: "group-hover:text-cyan-300",
  },
  teal: {
    border: "hover:border-teal-400/50",
    num: "group-hover:text-teal-400",
    badge: "text-teal-300 bg-teal-500/15 border-teal-400/30",
    title: "group-hover:text-teal-300",
  },
};

export default function ScholarshipOpportunitiesSection() {
  return (
    <>
      {/* INTRO: MAKE YOUR FUTURE COUNT */}
      <section className="py-20 sm:py-24 relative overflow-hidden bg-white text-zinc-900 border-b border-zinc-200">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-100/50 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-emerald-100/40 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="w-full flex flex-col items-start text-left">
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-zinc-950 tracking-tight leading-[1.2] mb-6 max-w-5xl">
              Make Your Future Count with{" "}
              <span
                className="font-medium inline-block pr-3 italic font-serif"
                style={{
                  background: "linear-gradient(135deg, #00629f, #00bcda)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Scholarships and Early Admission Benefits
              </span>
            </h2>

            <div className="space-y-5 text-zinc-600 font-light text-base sm:text-lg lg:text-[19px] leading-relaxed mb-8 w-full max-w-5xl">
              <p>
                At Future Varsity – Institute of Management Studies &amp;
                Research (IMSR), we believe that access to quality education can
                open doors to meaningful opportunities. Our scholarship
                initiatives and early bird admission offers are designed to help
                eligible students take the next step towards their academic and
                professional goals.
              </p>
              <p>
                Whether you aspire to pursue business administration, commerce,
                entrepreneurship, artificial intelligence, or digital media and
                marketing, explore the available financial assistance and early
                admission benefits that may help make your educational journey
                more accessible.
              </p>
              <p className="text-zinc-950 font-medium text-base sm:text-lg lg:text-[19px] pt-1">
                Start your journey early. Explore your opportunities. Invest in
                your future.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <Link
                href="#enquire"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#00629f] to-[#00bcda] text-white font-kanit font-medium text-[15px] uppercase tracking-[0.4px] hover:opacity-95 transition-all duration-300 shadow-lg shadow-[#00629f]/25 inline-flex items-center justify-center gap-2.5 group hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="#enquire"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-zinc-300 hover:border-zinc-900 text-zinc-800 font-kanit font-medium text-[15px] uppercase tracking-[0.4px] hover:bg-zinc-50 transition-all duration-300 inline-flex items-center justify-center gap-2.5 group"
              >
                <span>Enquire About Scholarships</span>
                <PhoneCall className="w-4.5 h-4.5 text-[#00629f]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCHOLARSHIP OPPORTUNITIES AT IMSR */}
      <section className="py-20 sm:py-24 relative overflow-hidden bg-zinc-950 text-white border-b border-zinc-900">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#00629f]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-[#42d392]/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl lg:max-w-6xl mx-auto mb-16">
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-3">
              Scholarship Opportunities{" "}
              <span
                className="font-medium inline-block pr-3 italic font-serif"
                style={{
                  background:
                    "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                at IMSR
              </span>
            </h2>
            <h3 className="text-lg sm:text-xl font-medium text-cyan-300 mb-6">
              Supporting Your Academic Ambitions
            </h3>
            <div className="text-zinc-300 font-light text-base sm:text-lg leading-relaxed space-y-3 max-w-4xl mx-auto">
              <p>
                A student&apos;s potential goes beyond academic achievements. At
                IMSR, scholarship opportunities can help eligible students
                pursue their educational aspirations while working towards their
                career goals.
              </p>
              <p className="text-sm sm:text-base text-zinc-400">
                Students are encouraged to enquire about the available
                scholarship schemes, eligibility requirements, supporting
                documents, and application timelines before applying.
              </p>
            </div>
          </div>

          <div
            className="rounded-3xl border border-white/15 p-8 sm:p-12 lg:p-14 shadow-2xl backdrop-blur-sm w-full relative overflow-hidden"
            style={{
              background:
                "linear-gradient(28deg, rgb(7, 116, 130) 0%, rgb(0, 59, 77) 48%, rgb(79, 7, 65) 100%)",
            }}
          >
            <div className="text-center max-w-4xl mx-auto mb-12">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-medium text-white mb-3">
                Who Can Apply for Scholarships?
              </h3>
              <p className="text-sm sm:text-base text-white/85 font-light max-w-3xl mx-auto">
                Scholarship eligibility may vary depending on the scheme and its
                applicable criteria. Depending on the available opportunities,
                students may be considered based on:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {SCHOLARSHIP_ELIGIBILITY_STEPS.map((item) => {
                const style = ACCENT_STYLES[item.accent];
                return (
                  <div
                    key={item.step}
                    className={`rounded-2xl p-6 sm:p-8 bg-black/25 backdrop-blur-md border border-white/15 ${style.border} hover:bg-black/35 transition-all duration-300 flex flex-col justify-between group shadow-lg`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span
                          className={`font-mono text-3xl sm:text-4xl font-bold text-white/50 ${style.num} transition-colors`}
                        >
                          {item.step}
                        </span>
                        <span
                          className={`text-[11px] font-mono font-medium uppercase tracking-wider px-2.5 py-1 rounded-full border ${style.badge}`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <h4
                        className={`text-lg font-medium text-white mb-2.5 ${style.title} transition-colors`}
                      >
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/80 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 pt-8 border-t border-white/15 flex flex-col items-center justify-center text-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="#enquire"
                  className="px-8 py-4 rounded-full bg-white text-zinc-950 hover:bg-zinc-100 font-kanit font-medium text-[15px] uppercase tracking-[0.4px] transition-all duration-300 shadow-xl inline-flex items-center justify-center gap-2.5 group hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Apply For Scholarship</span>
                  <ArrowUpRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <Link
                  href="#enquire"
                  className="px-8 py-4 rounded-full border border-white/30 hover:border-white/60 text-white font-kanit font-medium text-[15px] uppercase tracking-[0.4px] hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2.5 group"
                >
                  <span>Enquire About Scholarships</span>
                  <PhoneCall className="w-4.5 h-4.5 text-cyan-300" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-white/80 font-light italic max-w-2xl text-center">
                Please contact the admissions team to confirm which scholarship
                categories are currently available and whether you meet the
                applicable criteria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EARLY BIRD OFFERS */}
      <section
        className="py-20 sm:py-28 relative overflow-hidden text-white select-none shadow-inner"
        style={{
          background:
            "linear-gradient(178deg, rgba(93, 212, 231, 1) 0%, rgba(0, 147, 126, 1) 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.12]"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 90% at 50% 50%, black 50%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 90% at 50% 50%, black 50%, transparent 100%)",
          }}
        >
          <svg className="w-full h-full" width="100%" height="100%">
            <pattern
              id="early-bird-grid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.2"
                opacity="0.8"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#early-bird-grid)" />
          </svg>
        </div>

        <div className="absolute top-0 right-10 w-[450px] h-[450px] bg-white/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-teal-900/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-3">
                Early Bird Admission Offers
              </h2>
              <h3 className="text-xl sm:text-2xl text-teal-950 font-medium mb-6">
                Plan Ahead. Apply Early. Explore the Benefits.
              </h3>
              <div className="space-y-4 text-white/95 font-light text-base sm:text-lg leading-relaxed mb-8">
                <p>
                  Taking the first step towards your future early can help you
                  plan your education with greater confidence. IMSR&apos;s early
                  bird admission offers, when available, provide prospective
                  students with an opportunity to explore applicable admission
                  benefits by completing the admission process within the
                  specified promotional period.
                </p>
                <p>
                  Students interested in undergraduate programmes are encouraged
                  to enquire about early admission opportunities for the
                  upcoming academic session and understand the applicable
                  deadlines, conditions, and benefits.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="#enquire"
                  className="px-8 py-4 rounded-full bg-zinc-950 text-white hover:bg-zinc-900 font-kanit font-medium text-[15px] uppercase tracking-[0.4px] transition-all duration-300 shadow-xl inline-flex items-center justify-center gap-2.5 group hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Enquire About Early Bird Offers</span>
                  <ArrowUpRight className="w-4.5 h-4.5 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl p-7 sm:p-9 bg-black/25 backdrop-blur-xl border border-white/30 shadow-2xl text-white">
                <h4 className="text-xl font-display font-medium text-white mb-6">
                  Why Consider Early Admission?
                </h4>
                <ul className="space-y-4">
                  {EARLY_BIRD_BENEFITS.map((benefit) => (
                    <li
                      key={benefit.title}
                      className="flex items-start gap-3.5 text-sm sm:text-base text-white/90"
                    >
                      <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white font-medium block">
                          {benefit.title}
                        </strong>
                        <span className="font-light text-white/85 text-xs sm:text-sm">
                          {benefit.description}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/20">
            <p className="text-xs sm:text-sm text-white/80 font-light italic">
              * Early bird offers, if available, are subject to
              programme-specific eligibility, deadlines, availability, and
              applicable terms and conditions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
