import { CAMPUSES_DATA } from "./campusesData";

export interface ContactCampusInfo {
  id: string;
  slug: string;
  code: string;
  shortTag: string;
  areaBadge: string;
  title: string;
  address: string;
  email: string;
  phones: string[];
  hours: string;
  image: string;
  mapUrl: string;
  mapEmbedUrl: string;
}

const CAMPUS_CONTACT_EXTRAS: Record<
  string,
  {
    shortTag: string;
    areaBadge: string;
    title: string;
    email: string;
    phones: string[];
    hours: string;
    mapEmbedUrl: string;
  }
> = {
  "mkes-malad": {
    shortTag: "MKES CAMPUS",
    areaBadge: "Malad (West)",
    title: "MKES Nagindas Khandwala College",
    email: "som.mkes@futurevarsity.edu.in",
    phones: ["+91 85081 73333", "+91 86459 35555"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Nagindas+Khandwala+College+Malad+West+Mumbai+400064&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  "timsr-kandivali": {
    shortTag: "TIMSR CAMPUS",
    areaBadge: "Kandivali (East)",
    title: "TIMSR – Thakur Educational Campus",
    email: "som.timsr@futurevarsity.edu.in",
    phones: ["+91 78689 42000", "+91 83309 42000"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Thakur+Institute+of+Management+Studies+and+Research+Kandivali+East+Mumbai+400101&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  "rav-ghatkopar": {
    shortTag: "RAV CAMPUS",
    areaBadge: "Ghatkopar (East)",
    title: "Laxmichand Golwala College (RAV Campus)",
    email: "som.rav@futurevarsity.edu.in",
    phones: ["+91 73044 81301", "+91 89857 94000"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Laxmichand+Golwala+College+Ghatkopar+East+Mumbai+400077&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  "radav-bhandup": {
    shortTag: "RADAV CAMPUS",
    areaBadge: "Bhandup (East)",
    title: "Ramanand Arya D. A. V. College (RADAV)",
    email: "som.radav@futurevarsity.edu.in",
    phones: ["+91 85260 53333", "+91 74012 73333"],
    hours: "Mon – Sat · 10:00 AM – 6:00 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Ramanand+Arya+DAV+College+Bhandup+East+Mumbai+400042&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
};

export const CONTACT_CAMPUSES: ContactCampusInfo[] = CAMPUSES_DATA.map(
  (campus) => {
    const extra = CAMPUS_CONTACT_EXTRAS[campus.id];
    return {
      id: campus.id,
      slug: campus.slug,
      code: campus.code,
      shortTag: extra?.shortTag ?? `${campus.name.toUpperCase()}`,
      areaBadge: extra?.areaBadge ?? campus.shortName,
      title: extra?.title ?? campus.name,
      address: campus.address,
      email: extra?.email ?? "som.mkes@futurevarsity.edu.in",
      phones: extra?.phones ?? [campus.phone],
      hours: extra?.hours ?? "Mon – Sat · 10:00 AM – 6:00 PM",
      image: campus.heroImage,
      mapUrl: campus.mapUrl,
      mapEmbedUrl:
        extra?.mapEmbedUrl ??
        `https://maps.google.com/maps?q=${encodeURIComponent(campus.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
    };
  }
);

export const ENQUIRY_TYPES = [
  "Admissions",
  "Campus Visit",
  "Scholarships & Fees",
  "Placements & Corporate",
  "General Enquiry",
] as const;

export const DIRECT_CONTACT = {
  phone: "+91 85081 73333",
  email: "som.mkes@futurevarsity.edu.in",
};
