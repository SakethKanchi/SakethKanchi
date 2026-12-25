import type { StaticImageData } from "next/image";
import disease from "@/assets/projects/disease.webp";
import driveRag from "@/assets/projects/drive-rag.webp";
import kitty from "@/assets/projects/kitty.webp";
import parley from "@/assets/projects/parley.webp";
import tracker from "@/assets/projects/tracker.webp";

export interface ProjectArt {
  /** 1600x1000, shown on a laptop screen. */
  src: StaticImageData;
  alt: string;
  /** Backdrop behind the laptop. */
  color: string;
}

// Kept out of content/index.ts because scripts/sync-oss.ts loads that file in plain Node.
export const projectArt: Record<string, ProjectArt> = {
  parley: {
    src: parley,
    alt: "Parley dashboard with meeting totals, activity, top speakers, and recent meetings",
    color: "#6f6ae0",
  },
  tracker: {
    src: tracker,
    alt: "Terminal running tracker list, with a quota bar for each AI account",
    color: "#e2a23b",
  },
  "kitty-vscode-theme": {
    src: kitty,
    alt: "JavaScript project open in VS Code with the Kitty theme",
    color: "#cf93e3",
  },
  "drive-rag": {
    src: driveRag,
    alt: "Diagram: Google Drive files are ingested into Vectorize, then a Cloudflare Worker answers questions from the matching chunks",
    color: "#4a8be6",
  },
  "multiple-disease-prediction": {
    src: disease,
    alt: "Heart disease form in the Streamlit app, filled in, with a prediction below it",
    color: "#f0846c",
  },
};
