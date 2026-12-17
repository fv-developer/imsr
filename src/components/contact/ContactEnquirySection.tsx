"use client";

import React, { useEffect, useState } from "react";
import { Phone, Mail, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  ContactCampusInfo,
  DIRECT_CONTACT,
  ENQUIRY_TYPES,
} from "@/data/contactData";
import { PROGRAMS_CONFIG } from "@/data/programsData";
import { submitLeadEnquiry } from "@/services/leads.service";

interface ContactEnquirySectionProps {
  campuses: ContactCampusInfo[];
  selectedCampusId: string;
  onSelectCampus: (campusId: string) => void;
}

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Share Your Details",
    description:
      "Select your preferred Mumbai campus and business or management programme of interest.",
  },
  {
    number: "02",
    title: "Personalised Counselling",
    description:
      "An IMSR admissions advisor connects with you within one working day.",
  },
  {
    number: "03",
    title: "Guided Campus Visit",
    description:
      "Tour our smart classrooms, AI & analytics labs, and meet faculty in person.",
  },
];

export default function ContactEnquirySection({
  campuses,
  selectedCampusId,
  onSelectCampus,
}: ContactEnquirySectionProps) {
  const programmeTitles = Array.from(
    new Set(Object.values(PROGRAMS_CONFIG).map((p) => p.title))
  );
  const selectedCampusObj =
    campuses.find((c) => c.id === selectedCampusId) ?? campuses[0];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0]);
  const [campusName, setCampusName] = useState<string>(
    selectedCampusObj.areaBadge
  );
  const [programme, setProgramme] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const match = campuses.find((c) => c.id === selectedCampusId);
    if (match) {
      setCampusName(match.areaBadge);
    }
  }, [selectedCampusId, campuses]);

  const handleCampusChange = (value: string) => {
    setCampusName(value);
    const match = campuses.find((c) => c.areaBadge === value);
    if (match) {
      onSelectCampus(match.id);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const result = await submitLeadEnquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        campus: campusName,
        program: programme || undefined,
        source: `contact-us:${enquiryType.toLowerCase().replace(/\s+/g, "-")}`,
        message: message.trim() || undefined,
      });

      setSubmittedMessage(
        result.message ||
          "Thank you! Our admissions team will get in touch with you shortly."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setProgramme("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Something went wrong while submitting your enquiry. Please try again or call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry-form"
      className="relative py-20 sm:py-24 overflow-hidden scroll-mt-20"
      style={{
        background:
          "linear-gradient(125deg, #0b1636 0%, #15254e 48%, #0f3a47 100%)",
      }}
    >
      {/* Subtle Architectural Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#00629f]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#00937e]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-[15px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN: Admissions & Counselling Copy */}
          <div className="lg:col-span-7 text-white">
            <p className="text-[12px] font-sans font-medium uppercase tracking-[0.2em] text-[#00bcda] mb-4">
              ADMISSIONS &amp; COUNSELLING
            </p>

            <h2 className="font-display font-medium text-[36px] sm:text-[48px] lg:text-[52px] leading-[1.1] tracking-tight text-white">
              Start a{" "}
              <span
                className="font-medium inline-block pb-1 italic font-serif pr-2"
                style={{
                  background:
                    "linear-gradient(135deg, rgb(66, 211, 146), rgb(0, 188, 218))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Conversation
              </span>
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17px] font-sans font-light text-zinc-300 leading-relaxed max-w-xl">
              Whether you are exploring undergraduate degrees, professional
              diplomas, fee structures, scholarships, or a guided campus visit,
              our admissions team is here to assist.
            </p>

            <div className="border-t border-white/15 my-9 sm:my-10" />

            {/* 3-Step Process */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number}>
                  <span className="block text-[12px] font-sans font-medium tracking-widest text-[#00bcda] mb-2">
                    {step.number}
                  </span>
                  <h3 className="font-display font-medium text-[16px] text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14px] font-sans font-light text-zinc-300/90 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Contact Bar */}
            <div className="mt-10 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
              <span className="text-[14px] font-sans font-light text-zinc-300">
                Prefer speaking directly?
              </span>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-sans">
                <a
                  href={`tel:${(selectedCampusObj.phones[0] || DIRECT_CONTACT.phone).replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-white hover:text-[#00bcda] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00bcda]" />
                  <span>{selectedCampusObj.phones[0] || DIRECT_CONTACT.phone}</span>
                </a>
                <a
                  href={`mailto:${selectedCampusObj.email || DIRECT_CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-white hover:text-[#00bcda] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#00bcda]" />
                  <span>{selectedCampusObj.email || DIRECT_CONTACT.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Enquiry Form Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-zinc-900 rounded-3xl p-7 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
              <div className="pb-5 mb-6 border-b border-zinc-100">
                <h3 className="font-display font-medium text-[24px] text-zinc-950 leading-tight">
                  Enquiry Form
                </h3>
                <p className="text-[14px] font-sans font-light text-zinc-500 mt-1">
                  Get a callback from our admissions team.
                </p>
              </div>

              {submittedMessage ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-[#00937e]/10 text-[#00937e] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-display font-medium text-[22px] text-zinc-950 mb-2">
                    Enquiry Received!
                  </h4>
                  <p className="text-[14.5px] font-sans font-light text-zinc-600 max-w-xs leading-relaxed mb-6">
                    {submittedMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="px-6 py-2.5 rounded-full bg-[#00629f] hover:bg-[#00937e] text-white text-[14px] font-sans transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full h-11 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200/90 text-[14px] font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                      >
                        Phone or WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200/90 text-[14px] font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200/90 text-[14px] font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                    />
                  </div>

                  {/* Enquiry Type & Preferred Campus */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-enquiry-type"
                        className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="contact-enquiry-type"
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-white border border-zinc-200/90 text-[14px] font-sans text-zinc-900 focus:outline-none focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                      >
                        {ENQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-campus"
                        className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                      >
                        Preferred Campus
                      </label>
                      <select
                        id="contact-campus"
                        value={campusName}
                        onChange={(e) => handleCampusChange(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-white border border-zinc-200/90 text-[14px] font-sans text-zinc-900 focus:outline-none focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                      >
                        {campuses.map((c) => (
                          <option key={c.id} value={c.areaBadge}>
                            {c.areaBadge}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Programme of Interest */}
                  <div>
                    <label
                      htmlFor="contact-programme"
                      className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                    >
                      Programme of Interest
                    </label>
                    <select
                      id="contact-programme"
                      value={programme}
                      onChange={(e) => setProgramme(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-zinc-200/90 text-[14px] font-sans text-zinc-900 focus:outline-none focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all"
                    >
                      <option value="">Select a programme</option>
                      {programmeTitles.map((title) => (
                        <option key={title} value={title}>
                          {title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12.5px] font-sans font-normal text-zinc-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Your questions (optional)"
                      className="w-full p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/90 text-[14px] font-sans text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#00629f] focus:ring-2 focus:ring-[#00629f]/15 transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-[13px] text-red-600 font-sans">
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-12 mt-2 rounded-full bg-[#00629f] hover:bg-[#00937e] disabled:opacity-70 text-white font-sans font-normal text-[15px] tracking-wide flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
