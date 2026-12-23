import type { MetadataRoute } from "next";
import { projectDetails } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Home + one dossier per project (/projects/[slug]).
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://saketh.is-a.dev";

  const lastModified = new Date();

  return [
    { url: origin, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projectDetails.map((p) => ({
      url: `${origin}/projects/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
