# Checkpoint — 2026-12-25

## Now

The site is redesigned and its content is synced from the resume repo. Pushing `master` to `main` deploys both hosts. All five project images are generated photos with the real screens placed on the monitor. Next action: update the Parley text when v3.0.0 ships.

## Changed

- `app/globals.css`: new theme tokens (dark green, light green accent, colors sampled from the hero photo). Replaces all earlier custom CSS.
- `components/`: every section rebuilt on shadcn/ui. The splash screen, custom cursor, film grain, and magnetic buttons are gone. `motion` and `lenis` drive the reveals, the project photo zoom (`scene.tsx`), and smooth scrolling.
- `components/ui/`: added card, badge, separator, item, table, alert. Button, card, badge, and item sizes are tuned there.
- `content/index.ts`: skills, projects, open source, education, and four certifications from the 2026-12-15 resume. Experience lists only Fund Flow OS and SideQuest, both as internships, with short bullets. Saketh asked to leave Montalvo Technologies and TechBulls off for now. The About text covers him as a whole and leaves job metrics to the Experience section.
- `public/resume.pdf`: the internship resume (`Saketh_Kanchi_Resume_Intern.pdf`), which matches the Experience section.
- `public/logos/`, `lib/tech-icons.ts`: logos for every skill and stack item.
- `assets/`: hero photo (2x upscale of the 1024x1536 original in `~/Downloads`), project photos (sources and the compositing script are in `~/Code/scratch/portfolio-scenes-2026-12-25`), official certification badges, social card fonts.
- `lib/og.tsx`, `app/og/`: share cards as JPEG files, and the link preview tags for each page. `lib/json-ld.tsx`: structured data.
- `scripts/qa.cjs`: replaces the three earlier QA scripts, which tested removed effects.

## Verified

`pnpm qa` 49/49, plus clean `pnpm lint` and `pnpm build`, all after the copy edits on 2026-12-25 in headless Chromium against the static export. Not verified: a physical phone and Safari.

## Locked

- Published history was rewritten on 2026-12-25 to remove a phone number. Do not push commits or stashes made before that date.
- Two hosts serve the same commit from the root: Vercel (`sakethkanchi.vercel.app`, printed on the resume) and GitHub Pages (`saketh.is-a.dev`). Pages deploys from `main`; the local branch is `master`.
- The Pages custom domain is set in the repo's Pages settings. DNS is `domains/saketh.json` in `is-a-dev/register`. Do not set a base path while the custom domain is active.
- Design direction: "Night shift", chosen by Saketh from three drafts. Layout reference: aahil-khan.xyz.
- shadcn/ui for components, no per-component CSS.
- RagBench stays off the site until it has judged evaluation numbers.

## Open

- The Parley photo shows the 3.0 interface from the `rust-rewrite` branch. The Parley text still describes the released Node.js version. Update it when v3.0.0 ships.
- The certification badges have no verification links. The public credential URLs are not in the resume repo.
- `saketh.is-a.dev` is not verified in GitHub account settings. That needs a TXT record PR to `is-a-dev/register`.
- The diabetes page of `Multiple_Disease_Prediction` raises a `ValueError` with scikit-learn 1.2.2 because it sends text inputs to the model. That bug is in its own repo.
