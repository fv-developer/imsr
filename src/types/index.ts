export type { Article, ArticleFaq } from "@/data/articlesData";
export type { EventItem } from "@/data/eventsData";
export type { FaqItem } from "@/data/faqsData";
export type { ProgramConfig } from "@/data/programsData";

export interface HeroSlide {
  id: string;
  titleFirst: string;
  titleSecond: string;
  bgImage: string;
  ctaLabel: string;
  ctaHref: string;
  ctaIcon: "download" | "map-pin" | "eye";
}

export interface FaqCategoryGroup {
  name: string;
  items: import("@/data/faqsData").FaqItem[];
}

export interface ApiResponse<T> {
  data: T;
  source: "api" | "static";
  error?: string;
}

export interface LeadSubmissionPayload {
  fullName: string;
  email: string;
  phone: string;
  program?: string;
  campus?: string;
  source?: string;
  message?: string;
}

export interface CampusFacility {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  capacity?: string;
}

export interface CampusExperienceHighlight {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface CampusQuickFact {
  label: string;
  value: string;
}

export interface Campus {
  id: string;
  slug: string;
  code: string;
  name: string;
  shortName: string;
  location: string;
  zone: "Western Suburbs" | "Central Suburbs";
  address: string;
  phone: string;
  mapUrl: string;
  partnerName: string;
  partnerLogo: string;
  tagline: string;
  shortIntro: string;
  overview: string[];
  heroImage: string;
  secondaryImage: string;
  heroVideo?: string;
  quickFacts: CampusQuickFact[];
  keyFacilitiesSummary: string[];
  facilities: CampusFacility[];
  programSlugs: string[];
  experienceHighlights: CampusExperienceHighlight[];
  connectivityNotes: string[];
}
