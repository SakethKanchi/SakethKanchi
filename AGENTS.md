# portfolio

Personal engineer portfolio (repo `SakethKanchi/SakethKanchi`) — static Next.js
export served from both Vercel and GitHub Pages off the same commit.

## Stack
Next.js 16 App Router + React 19 + Tailwind v4 + TypeScript; pnpm 10.34.5 (`pnpm-lock.yaml`; not a monorepo).

## Commands
- Install: `pnpm install --frozen-lockfile`
- Dev: `pnpm dev` → http://localhost:3000
- Build: `pnpm build` (runs `sync:oss`, static export to `out/`)
- Lint: `pnpm lint`. No typecheck script — `pnpm exec tsc --noEmit`.
- QA: `pnpm qa` = 51 headless-Chromium checks (editorial + motion + a11y), all expect a server on `:3100`
- Tests: none besides `pnpm qa`.

## Verify a change
1. `pnpm dev` (:3000), then drive the changed route in a real browser per the
   `verify-web` skill — actual interaction, zero console errors. A green build is not verification.
2. `pnpm lint` and `pnpm build` clean.
3. Touched motion / a11y / editorial markup? `pnpm build`, serve the export
   (`cd out && python3 -m http.server 3100`), then `pnpm qa` → 51/51.

## Conventions
- Local branch is `master`, Pages deploys from `main`. Push `git push origin master:main` or nothing ships.
- Both hosts serve from the root with no basePath (Vercel: `sakethkanchi.vercel.app`; Pages: `saketh.is-a.dev`). Any routing/asset change must be checked on both.
- `pnpm start` does not work — `output: "export"` has no server runtime.
- All copy is typed in `content/index.ts`; `selectedWork` index strings ("01".."06") are manual, renumber every entry when adding one.
- Design tokens are Tailwind v4 `@theme` blocks in `app/globals.css` (Space Grotesk / Space Mono / Fraunces + shadcn semantic slots). No external design system.
- QA scripts assert on real selectors and rot silently. On a QA failure, confirm the selector still exists before "fixing" the component.
