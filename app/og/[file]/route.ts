import { getProjectDetail, profile, projectDetails } from "@/content";
import { ogCard } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

// A real .jpg name: GitHub Pages serves extensionless files as octet-stream, which link previews reject.
export function generateStaticParams() {
  return ["home", ...projectDetails.map((p) => p.slug)].map((name) => ({ file: `${name}.jpg` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const project = getProjectDetail((await params).file.replace(/\.jpg$/, ""));
  return project ? ogCard(project.title, profile.name) : ogCard(profile.name, profile.role);
}
