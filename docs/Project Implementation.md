# Project Implementation

## 1. Status

- **Current stage:** v2 "Midnight Aurum" implemented and QA'd (desktop 1440×900, tablet 820×620, mobile 390×844, reduced-motion, interactions, contrast, privacy). Audit and deployment pending (2026-12-27).
- **Mode:** Build (Plan approved 2026-12-27); v2 requested by user after reviewing v1 ("make it special — premium colours, transitions, 3D effects"; "make it mobile compactable").
- **Plan source:** Approved plan in conversation: Next.js App Router, Tailwind CSS, direct Three.js hero, GitHub Pages project site `/portfolio`, core palette `ink/paper/amber` + decorative `iris/aqua` lights (v2), email + GitHub only, all 10 approved credentials published.
- **v2 deltas:** palette refresh, "Aurum Prism" hero + desktop-only "Aurum Knot" contact scene, 3D tilt cards, count-ups, marquee, mini-dashboard visuals, gold scroll progress/scroll spy, compact mobile layout. All v1 content, privacy exclusions and static-export contract unchanged.

## 2. Baseline (before major code changes)

- Commit `b6f2804` — `chore: scaffold Next.js portfolio and prepare public certificate assets`
  - Next.js 16.5.3 / React 19.3.1 scaffolded via `create-next-app`.
  - `scripts/prepare_assets.py` created and run against `D:\certificates`.
  - 10 WebP previews and 10 original files generated under `public/credentials/`.
  - No source files in `D:\certificates` were modified.
- `three@0.188.0` and `@types/three@0.188.0` installed after baseline.

## 3. Decisions Log

| Date | Decision | Source |
|---|---|---|
| 2026-12-27 | Next.js App Router + TypeScript + Tailwind CSS | User instruction + approved plan |
| 2026-12-27 | Three.js direct, no R3F | User instruction + approved default |
| 2026-12-27 | GitHub Pages project site `/portfolio` | User accepted recommended defaults |
| 2026-12-27 | Ink / Paper / Burnt Amber palette (v1) | User accepted recommended defaults |
| 2026-12-27 | Public contact = email + GitHub only; no phone, no résumé download | User accepted recommended defaults |
| 2026-12-27 | Publish all 10 credential previews + originals | User accepted recommended defaults |
| 2026-12-27 | Single page + accessible certificate viewer | User accepted recommended defaults |
| 2026-12-27 | Disable Next `cacheComponents` and `partialPrefetching` for `output: "export"` | Verified in local Next.js 16.5.3 static-export docs |
| 2026-12-27 | **v2 redesign approved by user feedback:** "make it special — premium colours, transitions, 3D effects; make it mobile compactable" | User message after reviewing v1 sections |
| 2026-12-27 | v2 palette: Obsidian Ink `#070B14` / Ivory Paper `#F7F2E8` / Champagne Gold `#D9A441` + decorative Aurora lights Iris `#7B6CFF` & Aqua `#3FD6C4` | User requested premium colours; supersedes strict 3-colour v1 rule |
| 2026-12-27 | v2 3D: upgraded hero scene + desktop-only Contact Three.js scene + pointer-driven 3D tilt cards | User requested 3D effects |
| 2026-12-27 | v2 transitions: gold scroll progress, scroll-spy nav, count-ups, marquee ticker, float/glow/aurora motion, shine CTAs | User requested transitions |
| 2026-12-27 | v2 mobile: compact spacing/typography, ~180px hero scene, 2-col tiles, margins `px-4`, contact orb hidden below `lg` | User requested mobile compactness |
| 2026-12-27 | v2 keeps all v1 content, privacy exclusions, accessibility and static-export contract unchanged | Rulebook + PRD constraints |

## 4. Credential Verification Notes

- AWS: `Foundations of Prompt Engineering`, AWS Training & Certification, completed December 26, 2026 (text extracted from PDF).
- Kaggle: `Pandas`, December 26, 2026 (image reviewed).
- Tata/Forage: `Data Visualisation: Empowering Business with Effective Insights`, December 25, 2026; tasks: framing business scenario, choosing visuals, creating effective visuals, communicating insights (text extracted + preview reviewed).
- Elevate Labs: certificate dated 23 August 2026; program 29 June–17 August 2026; Best Performer badge appears on source image. Cropped to Harsha's certificate only.
- Simplilearn Free Data Analyst Course: 30 July 2026, certificate code 10535657.
- Simplilearn Power BI for Beginners: 26 July 2026, certificate code 10512937; Microsoft logo shown on certificate.
- Deloitte/Forage: Data Analytics Job Simulation, July 5, 2026; tasks: data analysis, forensic technology.
- IBM/Cognitive Class: Prompt Engineering for Everyone, April 26, 2026; verification URL printed on certificate.
- Reliance Foundation Skilling Academy: Python Programming, 90 Hours, completed April 23, 2026, via Skill India Digital Hub (image-based PDF reviewed).
- Mindluster: certificate title in Spanish "Cómo crear enlaces con imágenes en HTML" (Creating image links in HTML), course duration 1 hour, certified 2026-04-23, Cert No. 18e4530c (image-based PDF reviewed).

## 5. Change Impact Log

| Change | Files affected | Notes |
|---|---|---|
| Docs-first | `docs/*`, `README.md`, `AGENTS.md` | No runtime impact |
| Static export config | `next.config.ts` | Disables cacheComponents/partialPrefetching; adds basePath, output export, unoptimized images |
| v1 portfolio implementation (`5e098ed`) | `src/app/*`, `src/components/*`, `src/content/*`, `src/lib/*`, `scripts/make_og_image.py`, `public/og-image.png` | Single page; no data layer; lint/typecheck/build pass |
| v2 docs update | `docs/DESIGN.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/Project Implementation.md` | Committed before v2 code |
| v2 design system | `src/app/globals.css`, `src/app/layout.tsx`, `src/app/icon.svg`, `scripts/make_og_image.py`, `public/og-image.png` | New palette tokens, aurora/gold effects, marquee/tilt/dialog styles |
| v2 3D & motion | `src/components/three/*`, `TiltCard`, `CountUp`, `Marquee`, `SimulationVisual`, `Header`, sections | Hero + Contact scenes, tilt/glare, counters, marquee, mini charts |
| v2 mobile compaction | all sections + `Header`, `Footer`, `CredentialsExplorer` | Smaller padding/type, compact hero scene, hidden contact orb below `lg` |
| CI/deploy | `.github/workflows/deploy.yml`, `public/.nojekyll` | GitHub Pages only |
| Audit fixes | `README.md`, `docs/PRD.md`, `docs/Feature Development.md`, `docs/Testing & QA.md`, `.opencode/agents/auditor.md`, `src/components/sections/Experience.tsx` | Minor doc inconsistencies fixed; `<dl>` order in experience metrics corrected; re-verified lint/typecheck/build/browser |

## 6. Milestones

### v1 (commit `5e098ed`)
- [x] Inspect environment, source folders, credentials
- [x] Scaffold + baseline commit
- [x] Asset pipeline + visual review of generated previews
- [x] Documentation set
- [x] Isolated Three.js spike + test
- [x] Build sections + credential explorer
- [x] lint / typecheck / build / browser QA
- [x] Independent audit + fixes + re-verification
- [x] GitHub repo + Pages deployment + live verification
- [x] Final report

### v2 "Midnight Aurum" (docs commit `73c3d33`)
- [x] v2 docs written and committed before code (`DESIGN`, `PRD`, `ARCHITECTURE`, this log)
- [x] Design tokens, utilities, icon and OG image refreshed
- [x] New UI components: `TiltCard`, `CountUp`, `Marquee`, `SimulationVisual`; `SectionHeading` v2
- [x] Three.js: shared procedural environment, `HeroScene` v2, `ContactScene` + desktop-only lazy wrapper
- [x] Header scroll-progress + scroll-spy; Footer; all sections + `CredentialsExplorer` restyled and compacted
- [x] lint / typecheck / build
- [x] Browser QA: 390×844 mobile, 820×620 tablet, 1440×900 desktop, reduced motion, interactions, contrast, privacy (`docs/Testing & QA.md`)
- [x] Independent audit + fixes + re-verification
- [ ] Commit, push, GitHub Pages deploy and live verification
- [ ] Final 6-part report

(Unchecked items are updated as work completes.)
