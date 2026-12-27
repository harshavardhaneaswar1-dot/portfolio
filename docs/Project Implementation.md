# Project Implementation

## 1. Status

- **Current stage:** Implementation started after user approval ("ok build i accept all your recomendations").
- **Mode:** Build (Plan approved 2026-12-27).
- **Plan source:** Approved plan in conversation: Next.js App Router, Tailwind CSS, direct Three.js hero, GitHub Pages project site `/portfolio`, palette `ink/paper/amber`, email + GitHub only, all 10 approved credentials published.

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
| 2026-12-27 | Three.js direct, one hero scene; no R3F | User instruction + approved default |
| 2026-12-27 | GitHub Pages project site `/portfolio` | User accepted recommended defaults |
| 2026-12-27 | Ink / Paper / Burnt Amber palette | User accepted recommended defaults |
| 2026-12-27 | Public contact = email + GitHub only; no phone, no résumé download | User accepted recommended defaults |
| 2026-12-27 | Publish all 10 credential previews + originals | User accepted recommended defaults |
| 2026-12-27 | Single page + accessible certificate viewer | User accepted recommended defaults |
| 2026-12-27 | Disable Next `cacheComponents` and `partialPrefetching` for `output: "export"` | Verified in local Next.js 16.5.3 static-export docs |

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
| Portfolio implementation | `src/app/*`, `src/components/*`, `src/content/*`, `src/lib/*` | Single page; no data layer |
| CI/deploy | `.github/workflows/deploy.yml`, `public/.nojekyll` | GitHub Pages only |

## 6. Milestones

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

(Unchecked items are updated as work completes.)
