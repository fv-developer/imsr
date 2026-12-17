import { PROGRAMS_CONFIG, ProgramConfig } from "@/data/programsData";
import { apiFetch, isBackendConfigured } from "@/lib/api-client";

export function getAllProgramsStatic(): ProgramConfig[] {
  return Object.values(PROGRAMS_CONFIG);
}

export function getProgramBySlugStatic(slug: string): ProgramConfig | undefined {
  return PROGRAMS_CONFIG[slug];
}

export function getProgramsByCategoryStatic(
  category: ProgramConfig["category"]
): ProgramConfig[] {
  return Object.values(PROGRAMS_CONFIG).filter((p) => p.category === category);
}

export async function fetchAllPrograms(): Promise<ProgramConfig[]> {
  if (!isBackendConfigured()) return getAllProgramsStatic();
  try {
    return await apiFetch<ProgramConfig[]>("/programs");
  } catch {
    return getAllProgramsStatic();
  }
}

export async function fetchProgramBySlug(
  slug: string
): Promise<ProgramConfig | undefined> {
  if (!isBackendConfigured()) return getProgramBySlugStatic(slug);
  try {
    return await apiFetch<ProgramConfig>(`/programs/${encodeURIComponent(slug)}`);
  } catch {
    return getProgramBySlugStatic(slug);
  }
}
