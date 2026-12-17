import {
  HOME_FAQS,
  ADMISSIONS_FAQS,
  CAMPUS_LIFE_FAQS,
  EXPERIENTIAL_LEARNING_FAQS,
  CONTACT_US_FAQS,
  ABOUT_US_FAQS,
  SCHOLARSHIPS_FAQS,
  BLOG_NEWS_EVENTS_FAQS,
  FaqItem,
} from "@/data/faqsData";
import { FaqCategoryGroup } from "@/types";
import { apiFetch, isBackendConfigured } from "@/lib/api-client";

export type FaqSectionKey =
  | "home"
  | "about"
  | "admissions"
  | "campus-life"
  | "experiential-learning"
  | "contact"
  | "scholarships"
  | "blog-news-events";

const FAQ_MAP: Record<FaqSectionKey, FaqItem[]> = {
  home: HOME_FAQS,
  about: ABOUT_US_FAQS,
  admissions: ADMISSIONS_FAQS,
  "campus-life": CAMPUS_LIFE_FAQS,
  "experiential-learning": EXPERIENTIAL_LEARNING_FAQS,
  contact: CONTACT_US_FAQS,
  scholarships: SCHOLARSHIPS_FAQS,
  "blog-news-events": BLOG_NEWS_EVENTS_FAQS,
};

export function getHomeFaqCategories(): FaqCategoryGroup[] {
  return [
    { name: "General", items: HOME_FAQS },
    { name: "Admissions", items: ADMISSIONS_FAQS },
    { name: "Campus Life", items: CAMPUS_LIFE_FAQS },
    { name: "Experiential Learning", items: EXPERIENTIAL_LEARNING_FAQS },
    { name: "Contact & Campuses", items: CONTACT_US_FAQS },
  ];
}

export function getFaqsBySectionStatic(section: FaqSectionKey): FaqItem[] {
  return FAQ_MAP[section] ?? [];
}

export async function fetchFaqsBySection(
  section: FaqSectionKey
): Promise<FaqItem[]> {
  if (!isBackendConfigured()) return getFaqsBySectionStatic(section);
  try {
    return await apiFetch<FaqItem[]>(`/faqs?section=${encodeURIComponent(section)}`);
  } catch {
    return getFaqsBySectionStatic(section);
  }
}
