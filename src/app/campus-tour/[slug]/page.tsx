import { notFound } from "next/navigation";
import CampusDetailClient from "./CampusDetailClient";
import { getAllCampusesStatic, getCampusBySlugStatic } from "@/services";

export function generateStaticParams() {
  return getAllCampusesStatic().map((campus) => ({
    slug: campus.slug,
  }));
}

export default async function CampusDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campus = getCampusBySlugStatic(slug);

  if (!campus) {
    notFound();
  }

  return <CampusDetailClient slug={slug} />;
}
