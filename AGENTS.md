# portfolio

Personal engineer portfolio (repo `SakethKanchi/SakethKanchi`) — static Next.js
export served from both Vercel and GitHub Pages off the same commit.

## Stack
Next.js 16 App Router + React 19 + Tailwind v4 + shadcn/ui (`base-nova` style, on Base UI) + TypeScript; pnpm 10.34.5 (`pnpm-lock.yaml`; not a monorepo).

## Commands
- Install: `pnpm install --frozen-lockfile`
- Dev: `pnpm dev` → http://localhost:3000
- Build: `pnpm build` (runs `sync:oss`, static export to `out/`)
- Lint: `pnpm lint`. No typecheck script — `pnpm exec tsc --noEmit`.
- QA: `pnpm qa` = 49 headless-Chromium checks (`scripts/qa.cjs`: 10 viewports, phone menu, smooth scroll, contrast, links, domain, sitemap, link previews). Expects a server on `:3100`. Set `CHROMIUM_PATH` if Playwright's own browser is not installed.
- Tests: none besides `pnpm qa`.

## Verify a change
1. `pnpm dev` (:3000), then drive the changed route in a real browser per the
   `verify-web` skill — actual interaction, zero console errors. A green build is not verification.
2. `pnpm lint` and `pnpm build` clean.
3. Touched layout, components, or content? `pnpm build`, serve the export
   (`cd out && python3 -m http.server 3100`), then `pnpm qa` → 49/49.

## Conventions
- Local branch is `master`, Pages deploys from `main`. Push `git push origin master:main` or nothing ships.
- Both hosts serve from the root with no basePath (Vercel: `sakethkanchi.vercel.app`; Pages: `saketh.is-a.dev`). Any routing/asset change must be checked on both.
- `pnpm start` does not work — `output: "export"` has no server runtime.
- All copy is typed in `content/index.ts` and synced from `~/Code/resume` (`Saketh_Kanchi_Resume.tex`, `PROFILE.md`, `projects/*.md`). Use only claims confirmed there. `public/resume.pdf` is a copy of `pdfs/resumes/Saketh_Kanchi_Resume_Intern.pdf` there. It must not contain a phone number.
- A new project needs a `selectedWork` entry, a `projectDetails` entry, and an image in `lib/project-art.ts`, all with the same slug. Do not import images in `content/index.ts`: `scripts/sync-oss.ts` loads it in plain Node.
- SEO: each page sets its tags with `shareMeta` (`lib/og.tsx`) and its structured data from `lib/json-ld.tsx`. Share cards are `/og/<slug>.jpg`; keep the extension, because Pages serves extensionless files as `application/octet-stream`. Page URLs in tags and the sitemap end with `/`.
- A new project image also needs a 1200x800 copy in `assets/projects/small/` for phones.
- Theme: semantic shadcn tokens in `app/globals.css`, switched by `data-theme` on `<html>`. Dark is the default. The hero and contact sections set `data-theme="dark"` and stay dark in both themes.
- Restyle a component in `components/ui/`, not at each use. Use Tailwind utilities for layout. Do not add per-component CSS.
- Project images are 2400x1600 generated photos with the project's real screen placed on the monitor (`components/scene.tsx`). All five share one camera, monitor, and film look; the room and props carry one idea per project. Never generate the interface itself. A new skill or stack item needs an entry in `lib/tech-icons.ts` (logos: `public/logos`, from svgl.app).
- Motion: Lenis for scrolling, `motion/react` for reveals and the project photo zoom. Every animation needs a `motion-reduce:` fallback. Section links must be plain `<a>` tags so Lenis can handle them.
- `shadcn add` writes `import { cn } from "cn"` and installs `cn`. Change the import to `@/lib/utils` and remove the package.
- QA scripts assert on real selectors and rot silently. On a QA failure, confirm the selector still exists before "fixing" the component.
