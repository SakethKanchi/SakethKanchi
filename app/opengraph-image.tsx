import { profile } from "@/content";
import { ogCard, ogSize } from "@/lib/og";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = `${profile.name}, ${profile.role}`;

export default function Og() {
  return ogCard(profile.name, profile.role);
}
