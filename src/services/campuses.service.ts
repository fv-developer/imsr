import { CAMPUSES_DATA } from "@/data/campusesData";
import { PROGRAMS_CONFIG, ProgramConfig } from "@/data/programsData";
import { apiFetch, isBackendConfigured } from "@/lib/api-client";
import { Campus } from "@/types";

export function getAllCampusesStatic(): Campus[] {
  return CAMPUSES_DATA;
}

export function getCampusBySlugStatic(slug: string): Campus | undefined {
  return CAMPUSES_DATA.find((c) => c.slug === slug);
}

export function getOtherCampusesStatic(currentSlug: string): Campus[] {
  return CAMPUSES_DATA.filter((c) => c.slug !== currentSlug);
}

export function getCampusProgramsStatic(campus: Campus): ProgramConfig[] {
  return campus.programSlugs
    .map((slug) => PROGRAMS_CONFIG[slug])
    .filter((p): p is ProgramConfig => Boolean(p));
}

export async function fetchAllCampuses(): Promise<Campus[]> {
  if (!isBackendConfigured()) return getAllCampusesStatic();
  try {
    return await apiFetch<Campus[]>("/campuses");
  } catch {
    return getAllCampusesStatic();
  }
}

export async function fetchCampusBySlug(
  slug: string
): Promise<Campus | undefined> {
  if (!isBackendConfigured()) return getCampusBySlugStatic(slug);
  try {
    return await apiFetch<Campus>(`/campuses/${encodeURIComponent(slug)}`);
  } catch {
    return getCampusBySlugStatic(slug);
  }
}
