import {
  EVENTS_DATA,
  EVENT_CATEGORIES,
  CAMPUS_OPTIONS,
  EventItem,
  checkIsPastEvent,
} from "@/data/eventsData";
import { apiFetch, isBackendConfigured } from "@/lib/api-client";

export interface EventFilterParams {
  tab: "upcoming" | "past";
  campus: string;
  category: string;
  searchQuery?: string;
}

export function getEventsStatic(): EventItem[] {
  return EVENTS_DATA;
}

export function getEventCategories(): string[] {
  return EVENT_CATEGORIES;
}

export function getCampusOptions(): string[] {
  return CAMPUS_OPTIONS;
}

export function filterEvents(
  events: EventItem[],
  { tab, campus, category, searchQuery = "" }: EventFilterParams
): EventItem[] {
  const query = searchQuery.trim().toLowerCase();

  return events.filter((evt) => {
    const isPast = checkIsPastEvent(evt);
    if (tab === "upcoming" && isPast) return false;
    if (tab === "past" && !isPast) return false;

    if (
      campus !== "All Campuses" &&
      evt.campus.toLowerCase() !== campus.toLowerCase()
    ) {
      return false;
    }

    if (
      category !== "All Categories" &&
      evt.category.toLowerCase() !== category.toLowerCase()
    ) {
      return false;
    }

    if (query) {
      const haystack = `${evt.title} ${evt.description} ${evt.category} ${evt.speaker.name} ${evt.campus}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export async function fetchEvents(): Promise<EventItem[]> {
  if (!isBackendConfigured()) return getEventsStatic();
  try {
    return await apiFetch<EventItem[]>("/events");
  } catch {
    return getEventsStatic();
  }
}
