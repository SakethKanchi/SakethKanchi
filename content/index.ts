// Content module — single source of truth for the portfolio.
// Traceability: every string traces to ~/Code/resume:
//   Saketh_Kanchi_Resume.tex   experience, skills, education, certifications, open source
//   PROFILE.md, projects/*.md  project copy, and claims marked unverified (never use those)
// No fabricated metrics, quotes, PRs, or jobs. Last synced 2026-12-24.

export type Url = string;

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  github: Url;
  linkedin: Url;
  email: string;
  location: string;
}

export interface StackChip {
  label: string;
  note?: string;
}

export interface Project {
  /** Dossier route: /projects/[slug]. Also keys the artwork in lib/project-art.ts. */
  slug: string;
  title: string;
  oneLine: string;
  stack: string[];
  metric?: string;
  links: { href: Url; label: string }[];
}

export interface JourneyStop {
  company: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
}

export interface Degree {
  school: string;
  degree: string;
  date: string;
  location: string;
  gpa: string;
}

export interface OssEntry {
  repo: string; // "adi1090x/widgets"
  repoUrl: Url;
  /** Direct link to the merged PR, when there is a single one. */
  prUrl?: Url;
  prContext: string;
  // Hardcoded floor from resume — refreshed by scripts/sync-oss.ts at build time.
  starsFloor: number;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Cert {
  name: string;
  issuer: string;
  code?: string;
  date: string;
  /** Keys the official badge artwork in components/certifications.tsx. */
  badge: "aws" | "microsoft" | "oracle-oci" | "oracle-java";
}

export interface About {
  lead: string;
  body: string;
  skills: SkillGroup[];
  certifications: Cert[];
}

export interface SurfaceRow {
  route: string;
  name: string;
  role: string;
}

// SHELVED: RagBench is still WIP (no judged eval numbers yet), so it is not
// shown on the site. The site lists finished/shipped work only. Restore this
// interface, the ragbenchDetail value below, its projectDetails entry, and its
// selectedWork card once real metrics exist.
//
// export interface RagBenchDetail {
//   title: string;
//   disciplineTag: string;
//   stack: StackChip[];
//   whatItIs: string;
//   whyItExists: string;
//   surfaces: SurfaceRow[];
//   statusCallout: string;
// }

/**
 * ProjectDetail — the generalized "project dossier" shape behind
 * /projects/[slug]. RagBench shipped first as a bespoke page; this is the same
 * document structure widened so every project can have one.
 *
 * Content is sourced from the resume vault project cards
 * (~/Code/resume/projects/*.md). Sections are optional so a project only
 * renders what it genuinely has — no filler, and no invented metrics.
 */
export interface ProjectDetail {
  slug: string;
  title: string;
  /** Page title for search results and link previews. */
  seoTitle: string;
  disciplineTag: string;
  /** Short line under the title, used for <meta description> too. */
  summary: string;
  stack: StackChip[];
  whatItIs: string;
  whyItExists: string;
  /** Named surfaces/components, rendered as a two-column table. */
  surfaces?: SurfaceRow[];
  /** Notable engineering decisions or hard problems solved. */
  highlights?: { title: string; body: string }[];
  /** Honest status callout — WIP caveats live here rather than being hidden. */
  statusCallout: string;
  links: { label: string; href: string }[];
}

// ---------------------------------------------------------------------------
// profile
// ---------------------------------------------------------------------------

export const profile: Profile = {
  name: "Saketh Kanchi",
  role: "Full-Stack AI Engineer",
  tagline: "I build voice agents, RAG systems, and the production software around them.",
  github: "https://github.com/SakethKanchi",
  linkedin: "https://linkedin.com/in/saketh-kanchi/",
  email: "sakethkanchi3@gmail.com",
  location: "Plainsboro, NJ",
};

// ---------------------------------------------------------------------------
// selectedWork
// ---------------------------------------------------------------------------

export const selectedWork: Project[] = [
  {
    slug: "parley",
    title: "Parley",
    oneLine:
      "Self-hosted Discord bot that records several voice channels at once, tells speakers apart by their audio streams, transcribes locally, and writes the meeting notes and action items.",
    stack: ["Node.js", "Python", "faster-whisper", "FastAPI", "SQLite FTS5"],
    links: [
      { href: "https://github.com/SakethKanchi/parley", label: "GitHub" },
      { href: "https://sakethkanchi.github.io/parley-landing/", label: "Demo" },
    ],
  },
  {
    slug: "tracker",
    title: "AI Usage Tracker",
    oneLine:
      "Terminal dashboard for usage, quotas, and key health across six AI providers. Published on PyPI as ai-quota-tracker.",
    stack: ["Python", "SQLite", "OAuth/OIDC", "PyPI"],
    metric: "One schema fix took the database from 808 MB to 9.1 MB",
    links: [
      { href: "https://github.com/SakethKanchi/tracker", label: "GitHub" },
      { href: "https://pypi.org/project/ai-quota-tracker/", label: "PyPI" },
    ],
  },
  {
    slug: "kitty-vscode-theme",
    title: "Kitty for VS Code",
    oneLine:
      "Color theme covering editor colors, syntax scopes, and UI chrome, with color-blind fixes shipped from user feedback.",
    stack: ["VS Code Extension API", "JSON", "vsce"],
    metric: "15,000+ Marketplace installs",
    links: [
      { href: "https://marketplace.visualstudio.com/items?itemName=SakethKanchi.kitty-vscode-theme", label: "Marketplace" },
    ],
  },
  {
    slug: "drive-rag",
    title: "Drive RAG",
    oneLine:
      "Answers questions over a Google Drive folder from the web, a terminal, or Discord, using your own Cloudflare and Google accounts.",
    stack: ["Cloudflare Workers", "Workers AI", "Vectorize", "discord.js"],
    links: [{ href: "https://github.com/SakethKanchi/drive-rag", label: "GitHub" }],
  },
  {
    slug: "multiple-disease-prediction",
    title: "Multiple Disease Prediction",
    oneLine:
      "Streamlit app that predicts diabetes, heart disease, and Parkinson's from health metrics, with a separate classifier for each.",
    stack: ["Python", "scikit-learn", "Streamlit", "Pandas"],
    metric: "77.3% test accuracy on the diabetes set, best of 6 classifiers",
    links: [{ href: "https://github.com/SakethKanchi/Multiple_Disease_Prediction", label: "GitHub" }],
  },
];

// ---------------------------------------------------------------------------
// journey
// ---------------------------------------------------------------------------

export const experience: JourneyStop[] = [
  {
    company: "Fund Flow OS",
    role: "Full Stack AI Engineer",
    dates: "Dec 2025 – Present",
    location: "Jersey City, NJ",
    bullets: [
      "Built a multi-tenant AI voice receptionist with Vapi and TypeScript that routes calls by the number dialed.",
      "Added tools so callers can book meetings by voice. Built and tested the call brief for the custom LLM endpoint.",
      "Cut SMS inbox load from 1,144 ms to 472 ms on 200k test messages by rewriting and parallelizing SQL queries.",
      "Fixed HTML injection and races that let campaigns exceed quotas, repeat sends, or run up to 7 days after pause.",
      "Enforced consent, opt-outs, and calling hours for outreach. Gated releases on 216 local HTTP tests.",
      "Made Stripe ACH charges idempotent across overlapping jobs and queued payments in a retrying outbox.",
    ],
  },
  {
    company: "SideQuest",
    role: "Software Engineer, Automation",
    dates: "Jun 2025 – Dec 2025",
    location: "Jersey City, NJ",
    bullets: [
      "Generated quests from 10,000+ Foursquare places with Gemini, batching requests and retrying failures.",
      "Enabled Q&A over 40+ internal Drive docs (50+ queries/day) with Cloudflare Workers and Vectorize.",
      "Replaced 10+ hrs/week of manual data entry for engineers with Instagram scrapers and Apps Script jobs.",
      "Built Flutter leaderboard, friend, and post-upload services on GraphQL, with service test suites.",
      "Automated Mapbox tileset generation from PostgreSQL/GeoJSON for quest maps across 20+ cities.",
    ],
  },
  {
    company: "Montalvo Technologies",
    role: "Software Engineer",
    dates: "Jul 2023 – Mar 2024",
    location: "Hyderabad, India",
    bullets: [
      "Built internal dashboards on React, Node.js/Express, and MongoDB; owned auth, CRUD, and error handling.",
      "Engineered features and trained scikit-learn classifiers (75%+ accuracy) and clusterers; deployed with Docker.",
      "Tested AWS deployment templates to standardize launches; debugged config errors in production containers.",
    ],
  },
  {
    company: "TechBulls",
    role: "Web Development Intern",
    dates: "Jan 2022 – Jul 2022",
    location: "Hyderabad, India",
    bullets: [
      "Built React/TypeScript stock charts with Perspective, integrating a Python price feed.",
      "Caught null and missing ticks from the price API before they blanked or spiked charts; tested the calculations.",
    ],
  },
];

export const education: Degree[] = [
  {
    school: "Stevens Institute of Technology",
    degree: "M.S. Computer Science",
    date: "Dec 2025",
    location: "Hoboken, NJ",
    gpa: "3.83/4.0",
  },
  {
    school: "Gandhi Institute of Technology and Management",
    degree: "B.Tech in Computer Science",
    date: "Jun 2023",
    location: "Hyderabad, India",
    gpa: "8.29/10.0",
  },
];

// ---------------------------------------------------------------------------
// oss — hardcoded floors from resume; scripts/sync-oss.ts refreshes at build.
// ---------------------------------------------------------------------------

export const oss: OssEntry[] = [
  {
    repo: "OpenMouse-Project/mouse-protocol",
    repoUrl: "https://github.com/OpenMouse-Project/mouse-protocol",
    prUrl: "https://github.com/OpenMouse-Project/mouse-protocol/pull/44",
    prContext:
      "Fixed PAW3395 DPI decoding and VXE mouse detection in the TypeScript HID driver, with tests.",
    starsFloor: 50,
  },
  {
    repo: "nyxxbit/discord-quest-completer",
    repoUrl: "https://github.com/nyxxbit/discord-quest-completer",
    prUrl: "https://github.com/nyxxbit/discord-quest-completer/pull/41",
    prContext:
      "Added a standard-library Python port of the PowerShell relay for Linux and macOS.",
    starsFloor: 260,
  },
  {
    repo: "adi1090x/widgets",
    repoUrl: "https://github.com/adi1090x/widgets",
    prContext: "Added new color schemes to a Linux desktop customization framework.",
    starsFloor: 800,
  },
];

// ---------------------------------------------------------------------------
// about
// ---------------------------------------------------------------------------

export const about: About = {
  lead: "I take AI features from idea to production, and I keep owning them after deploy.",
  body: "At Fund Flow OS I built an AI voice receptionist that books meetings during the call, cut SMS inbox load from 1,144 ms to 472 ms, and made Stripe ACH charges safe to retry. Before that, at SideQuest, I turned 10,000+ places into quests with Gemini and set up Q&A over the team’s internal docs. I’m based in Plainsboro, NJ.",
  skills: [
    {
      label: "AI and LLMs",
      items: ["Claude API", "OpenAI API", "Gemini API", "AI agents (tool calling)", "RAG", "Embeddings", "Vector search", "Vapi", "Ollama"],
    },
    {
      label: "Languages and frontend",
      items: ["Python", "TypeScript", "JavaScript", "Dart", "SQL", "React", "Next.js", "Flutter", "Tailwind CSS", "Zod"],
    },
    {
      label: "Backend",
      items: ["Node.js", "Express", "FastAPI", "REST APIs", "GraphQL", "OAuth/OIDC", "Stripe", "Twilio"],
    },
    {
      label: "Databases",
      items: ["PostgreSQL", "Supabase (RLS)", "Drizzle ORM", "MongoDB", "SQLite"],
    },
    {
      label: "Cloud and DevOps",
      items: ["AWS", "Git", "GitHub Actions (CI/CD)", "Docker", "Linux", "Vercel", "Fly.io", "Cloudflare Workers", "Sentry"],
    },
    {
      label: "Build and testing",
      items: ["pnpm", "Turborepo", "Vite", "Chrome Extensions (MV3)", "Vitest", "Playwright", "unittest"],
    },
    {
      label: "AI coding tools",
      items: ["Claude Code", "GitHub Copilot", "Cursor"],
    },
  ],
  certifications: [
    {
      name: "AWS Certified Machine Learning Engineer - Associate",
      issuer: "Amazon Web Services",
      code: "MLA-C01",
      date: "Oct 2026",
      badge: "aws",
    },
    {
      name: "Azure AI Apps and Agents Developer Associate",
      issuer: "Microsoft",
      code: "AI-103",
      date: "Sep 2026",
      badge: "microsoft",
    },
    {
      name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "Sep 2025",
      badge: "oracle-oci",
    },
    {
      name: "Oracle Certified Associate, Java SE 8 Programmer",
      issuer: "Oracle",
      code: "1Z0-808",
      date: "Mar 2023",
      badge: "oracle-java",
    },
  ],
};

// ---------------------------------------------------------------------------
// ragbenchDetail — RagBench deep-dive route /projects/ragbench
// ---------------------------------------------------------------------------

// SHELVED with RagBenchDetail above — see note there.
// export const ragbenchDetail: RagBenchDetail = {
//   title: "RagBench",
//   disciplineTag: "RAG Quality Lab",
//   stack: [
//     { label: "FastAPI", note: "API surface + ablation endpoints" },
//     { label: "Postgres 16 + pgvector", note: "Vector + relational store" },
//     { label: "FTS + RRF (k=60)", note: "Hybrid retrieval fusion" },
//     { label: "bge-small-en-v1.5", note: "Local embeddings (CPU-friendly)" },
//     { label: "Ollama", note: "OpenAI-compatible local LLM via LLM_MODEL" },
//     { label: "React + Vite + TS", note: "Bench / Probe / Corpus UI" },
//   ],
//   // Verbatim from projects/ragbench.md §What it is.
//   whatItIs:
//     "A self-hostable **retrieval quality bench**: ablate dense vs keyword vs hybrid on a fixed golden set, tag failures by cause, probe bad cases side-by-side. Hybrid retrieval is commodity plumbing; the product surface is Bench / Probe / Corpus (not chat-first).",
//   // Verbatim from projects/ragbench.md §Why it exists.
//   whyItExists:
//     "Industry is saturated with doc-chat products (AnythingLLM, Onyx) and eval *libraries* (Ragas, DeepEval). The portfolio gap is a small full system where **measurement is the product surface**.",
//   surfaces: [
//     { route: "Bench (/)", name: "Bench", role: "Ablation matrix, metrics, failure taxonomy, worst items" },
//     { route: "Probe", name: "Probe", role: "Dual-config diagnosis + live strip" },
//     { route: "Corpus", name: "Corpus", role: "Seed/list handbook + golden summary" },
//   ],
//   // Honest WIP body — NO fabricated metrics. Brief §10.5/§10.6 + ragbench.md §Status.
//   statusCallout:
//     "MVP code landed. Vertical slice works: compose DB → migrate → seed Northstar handbook → probe with citations → ablation API. Still need a full judged ablation (Ollama up) before publishing metrics or resume numbers. No lift, recall@k, faithfulness, or abstain numbers exist yet — this page will be updated when they do.",
// };
// ---------------------------------------------------------------------------
// projectDetails — dossier pages at /projects/[slug]
//
// One entry per work item. Content is lifted from the resume vault project
// cards (~/Code/resume/projects/*.md) so the site and the resume never drift.
// Status callouts are deliberately honest: unfinished work says so.
// ---------------------------------------------------------------------------

export const projectDetails: ProjectDetail[] = [
  {
    slug: "drive-rag",
    title: "Drive RAG",
    seoTitle: "Drive RAG: Q&A over Google Drive on Cloudflare Workers",
    disciplineTag: "Applied AI / Retrieval",
    summary:
      "A BYOK Retrieval-Augmented Generation app that answers natural-language questions over a Google Drive folder, running entirely on Cloudflare's edge.",
    stack: [
      { label: "Cloudflare Workers", note: "Serverless edge query plane" },
      { label: "Workers AI", note: "bge-base-en-v1.5 embeddings, llama-3-8b-instruct" },
      { label: "Cloudflare Vectorize", note: "Managed vector DB, cosine metric" },
      { label: "Google Drive API + OAuth", note: "Folder walk and native export" },
      { label: "Node.js (ESM)", note: "Ingestion scripts" },
      { label: "discord.js", note: "/ask slash command" },
    ],
    whatItIs:
      "A bring-your-own-keys RAG app that answers natural-language questions over the documents in a Google Drive folder. It ingests the folder, embeds every file into a vector index, and answers questions via a Cloudflare Worker, a local CLI, or a Discord /ask slash command. It ships with no credentials — you supply your own Cloudflare account, Google OAuth client, and optional Discord bot.",
    whyItExists:
      "Most RAG demos assume you will paste your documents into someone else's cloud. This one treats your Drive as the source of truth and your own accounts as the runtime, so the whole system can be handed to someone else and stood up without trusting me with a single key.",
    surfaces: [
      { route: "POST /", name: "Worker endpoint", role: "HTTP query plane: embed → search → generate" },
      { route: "scripts/ask.mjs", name: "Terminal CLI", role: "Interactive local question loop" },
      { route: "bot/index.mjs", name: "Discord /ask", role: "Slash command over the same Worker" },
    ],
    highlights: [
      {
        title: "Two planes, cleanly split",
        body: "An ingestion plane (local Node: OAuth, Drive walk, extract, chunk, embed, upsert) and a query plane (Worker: embed query → Vectorize search → context → LLM). Ingestion is heavy and occasional; queries are light and constant, so they scale independently.",
      },
      {
        title: "Filename-aware retrieval",
        body: "Pure top-k fails when a question names a specific document — you get scattered chunks from everywhere. A Vectorize metadata index on filename lets the system pull all chunks of that file in order instead, alongside the semantic matches.",
      },
      {
        title: "Format coverage without a parsing service",
        body: "Text extraction spans PDF (pdf-parse), DOCX/DOC (mammoth), XLSX/XLS (xlsx), plain text, and native Google Docs/Sheets via auto-export — so a real, messy Drive folder ingests rather than erroring on the first spreadsheet.",
      },
    ],
    statusCallout:
      "Working end to end across all three query surfaces. BYOK by design: .env, .dev.vars, and secrets/ are gitignored, production credentials go through wrangler secret put, and no keys live in the repo. Worker tests run under @cloudflare/vitest-pool-workers.",
    links: [{ label: "GitHub", href: "https://github.com/SakethKanchi/drive-rag" }],
  },
  {
    slug: "parley",
    title: "Parley",
    seoTitle: "Parley: Self-Hosted Discord Meeting Notes Bot",
    disciplineTag: "Self-Hosted Systems / Audio",
    summary:
      "An open-source, self-hosted Discord bot that records voice channels, transcribes locally, and generates structured AI meeting notes — no cloud audio upload.",
    stack: [
      { label: "Node.js + discord.js", note: "Orchestrator, voice capture" },
      { label: "Python + faster-whisper", note: "Local transcription sidecar" },
      { label: "FastAPI", note: "Sidecar service boundary" },
      { label: "SQLite + FTS5", note: "Searchable meeting history" },
      { label: "Gemini / OpenAI / Ollama", note: "Pluggable summarizers" },
    ],
    whatItIs:
      "A self-hosted Discord bot that records voice channels, transcribes the audio locally, and turns it into structured meeting notes. Privacy is the point: transcription runs on the operator's own machine, and no audio is uploaded to a cloud service.",
    whyItExists:
      "Every meeting-notes product wants your audio on their servers. For a private Discord community or a small team, that trade is unacceptable — so the transcription step runs locally and the LLM backend is swappable, including a fully offline Ollama option.",
    surfaces: [
      { route: "Node orchestrator", name: "Recorder", role: "Per-speaker capture, auto join/leave, concurrent channels" },
      { route: "Python sidecar", name: "Transcriber", role: "faster-whisper over IPC behind FastAPI" },
      { route: "SQLite + FTS5", name: "Archive", role: "Full-text searchable meeting history" },
    ],
    highlights: [
      {
        title: "Multi-process by necessity",
        body: "Transcription is Python's world and Discord voice is Node's, so the system is a Node orchestrator coordinating a Python sidecar over IPC rather than compromising on one runtime for both.",
      },
      {
        title: "Per-speaker, concurrent capture",
        body: "Audio is captured per speaker and multiple channels record concurrently, which keeps attribution intact in the transcript instead of producing one undifferentiated blob.",
      },
      {
        title: "Swappable summarizers",
        body: "Gemini, OpenAI, and Ollama sit behind one interface, so the same deployment can run fully offline or use a hosted model without touching the recording pipeline.",
      },
    ],
    statusCallout:
      "Open source and self-hostable, with a landing page. Privacy-first by construction: audio never leaves the host machine during transcription.",
    links: [
      { label: "GitHub", href: "https://github.com/SakethKanchi/parley" },
      { label: "Landing", href: "https://sakethkanchi.github.io/parley-landing/" },
    ],
  },
  {
    slug: "tracker",
    title: "AI Usage Tracker",
    seoTitle: "AI Usage Tracker: Terminal Dashboard for AI Quotas",
    disciplineTag: "Developer Tool / CLI",
    summary:
      "One terminal command for usage, quotas, and key health across Claude, Grok, Codex, Gemini, OpenAI, and Z.ai. Published on PyPI as ai-quota-tracker.",
    stack: [
      { label: "Python 3.11+", note: "argparse CLI, rich TUI" },
      { label: "SQLite", note: "Usage samples, token history, backoff state" },
      { label: "OAuth 2.0 / OIDC", note: "Per-provider refresh with token rotation" },
      { label: "httpx", note: "Provider REST integrations" },
      { label: "GitHub Actions", note: "CI + PyPI trusted publishing (OIDC)" },
    ],
    whatItIs:
      "An open-source Python CLI that shows the remaining quota on every AI subscription you own in one terminal command. Instead of logging into Claude, Grok, Codex, Gemini, OpenAI, and Z.ai separately to answer \"who still has quota?\", tracker imports the credentials the official CLIs already wrote, polls each provider's usage endpoint, and renders one dashboard.",
    whyItExists:
      "Paying for several AI subscriptions means a separate dashboard for each and no single answer to the only question that matters mid-task: which account still has budget? The data already exists on disk in each CLI's credential store — it just was not being read in one place.",
    surfaces: [
      { route: "tracker list", name: "Dashboard", role: "Per-account progress bars across all six providers" },
      { route: "tracker status", name: "One-liner", role: "Compact summary plus the account with most headroom" },
      { route: "tracker list --watch", name: "Live mode", role: "In-place redraw on an interval" },
      { route: "tracker tokens", name: "History", role: "Token and cost history out of SQLite" },
      { route: "tracker webhook", name: "Discord bot", role: "Posts one message and edits it on a cycle" },
    ],
    highlights: [
      {
        title: "Hardest problem: single-use refresh tokens",
        body: "Grok's OIDC and Codex's ChatGPT grants rotate on every refresh. A naive refresh silently invalidated the provider CLI's own token and pushed the user into a refresh_token_reused re-login loop. The fix writes the rotated grant back to both tracker's store and the provider's file, making tracker a transparent read-only observer rather than a credential thief.",
      },
      {
        title: "A silent data bug found by profiling",
        body: "A slow refresh (18s) turned out not to be network-bound at all. insert_token_usage used INSERT OR IGNORE against a table with no UNIQUE constraint, so every sync re-inserted the full transcript history — 4.5M rows for 1,464 real events. Because the summary query SUMs those rows, reported lifetime cost was inflated 1,776x with nothing visibly wrong in the UI. A UNIQUE index, a one-time migration, a pre-filter before json.loads, and concurrent collection took refresh from 18.2s to 3.0s and the database from 808 MB to 9.1 MB.",
      },
      {
        title: "Never drops a row",
        body: "On HTTP 429 it honors the backoff window and renders the last-known sample tagged backing-off, so one rate-limited account cannot hide the rest of the fleet. Every rendered row carries its provenance: api, derived, cached, or backing-off.",
      },
    ],
    statusCallout:
      "Public, open source, and published on PyPI as ai-quota-tracker. Install with uv tool install, pipx, or pip. Releases are automated with GitHub Actions trusted publishing (OIDC, no stored token): pushing a version tag builds, verifies tag matches version, smoke-tests the wheel in a clean venv, then publishes. Regression tests run in CI on Python 3.11-3.13.",
    links: [
      { label: "GitHub", href: "https://github.com/SakethKanchi/tracker" },
      { label: "PyPI", href: "https://pypi.org/project/ai-quota-tracker/" },
    ],
  },
  {
    slug: "kitty-vscode-theme",
    title: "Kitty for VS Code",
    seoTitle: "Kitty: A Color Theme for VS Code",
    disciplineTag: "Developer Tool / Theme",
    summary:
      "A production VS Code color theme published on the Marketplace with 15,000+ installs.",
    stack: [
      { label: "VS Code Extension API", note: "Theme contribution points" },
      { label: "JSON token themes", note: "Editor, syntax scopes, UI chrome" },
      { label: "vsce", note: "Packaging and publishing" },
      { label: "Semantic versioning", note: "Release discipline" },
    ],
    whatItIs:
      "A production color theme extension for Visual Studio Code, published on the Marketplace with 15,000+ installs. It covers editor colors, syntax token scopes, and UI chrome as one coherent system.",
    whyItExists:
      "It started as a personal theme and became a maintained product once other developers depended on it. That shift is the interesting part: shipping to thousands of strangers turns color choices into accessibility decisions with real consequences.",
    highlights: [
      {
        title: "Accessibility-driven iteration",
        body: "Contrast and color-blind safety were revised in response to real user reports, not assumed at authoring time. Feedback from thousands of developers exposed cases no single author would have caught.",
      },
      {
        title: "Owned the full lifecycle",
        body: "Authoring, packaging, publishing, semantic versioning, releases, and user support — the parts of shipping software that are invisible until you are the one doing them.",
      },
    ],
    statusCallout:
      "Live and maintained on the VS Code Marketplace with a real, ongoing user base.",
    links: [
      {
        label: "Marketplace",
        href: "https://marketplace.visualstudio.com/items?itemName=SakethKanchi.kitty-vscode-theme",
      },
    ],
  },
  {
    slug: "multiple-disease-prediction",
    title: "Multiple Disease Prediction",
    seoTitle: "Multiple Disease Prediction: A Streamlit ML App",
    disciplineTag: "Machine Learning / Health",
    summary:
      "A Streamlit app predicting likelihood of diabetes, heart disease, and Parkinson's from user-entered health metrics, each backed by its own trained classifier.",
    stack: [
      { label: "Python", note: "Core language" },
      { label: "Scikit-learn", note: "Classification models" },
      { label: "Streamlit", note: "Multi-page web UI" },
      { label: "Pandas + NumPy", note: "Preprocessing" },
      { label: "Pickle", note: "Model serialization for runtime inference" },
    ],
    whatItIs:
      "A machine-learning web app that predicts the likelihood of multiple diseases — diabetes, heart disease, and Parkinson's — from user-entered health metrics, built as a multi-page Streamlit interface over pre-trained models.",
    whyItExists:
      "An academic project used to practice the full supervised-learning loop end to end: source real datasets, preprocess, train and compare classifiers, serialize the winners, and put them behind an interface a non-technical person can actually use.",
    surfaces: [
      { route: "Diabetes", name: "Predictor", role: "Classifier over diagnostic features" },
      { route: "Heart Disease", name: "Predictor", role: "Classifier over clinical features" },
      { route: "Parkinson's", name: "Predictor", role: "Classifier over voice-measure features" },
    ],
    highlights: [
      {
        title: "Six classifiers, one winner",
        body: "I benchmarked six classifiers on the diabetes set. Logistic regression led at 77.3% test accuracy, ahead of SVM at 76.6% and KNN at 75.3%.",
      },
    ],
    statusCallout:
      "Complete academic project. Models are trained offline on public Kaggle datasets, serialized, and loaded at runtime for inference. It is a learning exercise, not a medical device, and makes no clinical claims.",
    links: [
      { label: "GitHub", href: "https://github.com/SakethKanchi/Multiple_Disease_Prediction" },
    ],
  },
];

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails.find((p) => p.slug === slug);
}
