# Goram Harsha Vardhan Naik — Portfolio

A single-page portfolio for an aspiring Data Analyst & Web Developer (B.Tech AI & Data Science, 2024–2028). It presents a 50-day Data Analyst internship, two Forage job simulations and 10 certificates/trainings in a **v2 "Midnight Aurum"** design (obsidian ink, ivory paper, champagne gold, iris/aqua accent light) with two Three.js scenes.

**Live site:** <https://harshavardhaneaswar1-dot.github.io/portfolio/>

## Features

- Next.js 16 App Router static export hosted on GitHub Pages
- Tailwind CSS 4 with the v2 "Midnight Aurum" token system (three core colours + two decorative light accents)
- Custom Three.js "Aurum Prism" hero scene and desktop-only "Aurum Knot" contact scene (lazy-loaded, reduced-motion and no-WebGL fallbacks; one canvas on mobile)
- 3D tilt cards, count-ups, issuer marquee, aurora motion, gold scroll progress and scroll-spy nav
- Filterable credentials grid with an accessible native `<dialog>` viewer, previews and original certificates
- Fully responsive, keyboard accessible, no tracking or backend
- Typed local content manifests for easy maintenance

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.5.3 (App Router, TypeScript) |
| UI | React 19.3.1, Tailwind CSS 4 |
| 3D | Three.js 0.188.0 (direct, no wrapper library) |
| Hosting | GitHub Pages (static export, `basePath: /portfolio`) |
| Assets | Pre-generated WebP previews + allowlisted original PDFs/images |

## Local Development

```powershell
npm ci
npm run dev
```

Open <http://localhost:3000/portfolio/>.

## Build & Preview Static Export

```powershell
npm run build
python scripts/serve_export.py --port 4173
```

Open <http://127.0.0.1:4173/portfolio/>.

## Quality Checks

```powershell
npm run lint
npm run typecheck
npm run audit:prod
npm run build
```

## Project Structure

```text
src/app/                     layout, page, styles, favicon
src/components/layout/       Header, Footer
src/components/sections/     Hero, About, Experience, AppliedWork, Credentials, SkillsEducation, Contact
src/components/three/        HeroScene, ContactScene, aurum-env + browser-only wrappers
src/components/credentials/  CredentialsExplorer
src/components/ui/           Reveal, SectionHeading, TiltCard, CountUp, Marquee, SimulationVisual, icons
src/content/                 typed portfolio + credential manifests
src/lib/site.ts              site constants + assetPath helper
public/credentials/          previews + originals
scripts/                     asset pipeline, OG image generator, static export server
docs/                        PRD, design, architecture, security, setup, QA, debugging
```

## Documentation

- [`docs/PRD.md`](docs/PRD.md) — goals, scope, credential allowlist
- [`docs/DESIGN.md`](docs/DESIGN.md) — v2 colour system, typography, motion and Three.js art direction
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — rendering, asset and deployment architecture
- [`docs/Authentication & Security.md`](docs/Authentication%20%26%20Security.md) — privacy and data allowlist/exclusions
- [`docs/Setup.md`](docs/Setup.md) — install, run, build, deploy
- [`docs/Testing & QA.md`](docs/Testing%20%26%20QA.md) — test matrix and measured results
- [`docs/Project Implementation.md`](docs/Project%20Implementation.md) — decisions, timeline, change log
- [`docs/Feature Development.md`](docs/Feature%20Development.md) — how to extend the site
- [`docs/Debugging.md`](docs/Debugging.md) — common issues

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which installs, lints, typechecks, builds the static export and deploys `out/` to GitHub Pages. Pages must be configured with **GitHub Actions** as the source.

## Licence & Content

Personal portfolio content and certificate images belong to Goram Harsha Vardhan Naik. Code is provided for this personal project; please do not reuse personal details or credential images.
