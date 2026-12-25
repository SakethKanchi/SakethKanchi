import type { MetadataRoute } from "next";
import { projectDetails } from "@/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Trailing slashes match the exported pages; without them every URL is a redirect.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projectDetails.map((p) => `/projects/${p.slug}/`)].map((path) => ({ url: SITE_URL + path }));
}
