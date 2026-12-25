import type { StaticImageData } from "next/image";
import disease from "@/assets/projects/disease.webp";
import diseaseSmall from "@/assets/projects/small/disease.webp";
import driveRag from "@/assets/projects/drive-rag.webp";
import driveRagSmall from "@/assets/projects/small/drive-rag.webp";
import kitty from "@/assets/projects/kitty.webp";
import kittySmall from "@/assets/projects/small/kitty.webp";
import parley from "@/assets/projects/parley.webp";
import parleySmall from "@/assets/projects/small/parley.webp";
import tracker from "@/assets/projects/tracker.webp";
import trackerSmall from "@/assets/projects/small/tracker.webp";

export interface ProjectArt {
  /** 2400x1600 generated photo with the project's real screen placed on the monitor. */
  src: StaticImageData;
  /** The same photo at 1200x800, for phones. */
  small: StaticImageData;
  alt: string;
}

// Kept out of content/index.ts because scripts/sync-oss.ts loads that file in plain Node.
export const projectArt: Record<string, ProjectArt> = {
  parley: {
    src: parley,
    small: parleySmall,
    alt: "Four headsets on a table, each in the color of one speaker on the monitor above them. The screen shows Parley's notes for a meeting: a timeline of its four speakers, a summary, topics, and action items",
  },
  tracker: {
    src: tracker,
    small: trackerSmall,
    alt: "Six shrinking stacks of coins on a laundromat counter. The monitor behind them shows tracker list in a terminal, with a quota bar for each AI account",
  },
  "kitty-vscode-theme": {
    src: kitty,
    small: kittySmall,
    alt: "A cat sitting beside a monitor in a violet-lit bedroom. The screen shows a JavaScript project in VS Code with the Kitty theme",
  },
  "drive-rag": {
    src: driveRag,
    small: driveRagSmall,
    alt: "A file archive at night with one lit folder pulled from its drawer. The monitor shows a diagram: Google Drive files are ingested into Vectorize, then a Cloudflare Worker answers questions from the matching chunks",
  },
  "multiple-disease-prediction": {
    src: disease,
    small: diseaseSmall,
    alt: "A glucose meter, a stethoscope, and a reflex hammer on a clinic desk. The monitor shows the app's heart disease form, filled in, with a prediction below it",
  },
};
