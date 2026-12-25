import { getProjectDetail, profile, projectDetails } from "@/content";
import { ogCard, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projectDetails.map((p) => ({ slug: p.slug }));
}

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogCard(getProjectDetail(slug)?.title ?? "Project", profile.name);
}
