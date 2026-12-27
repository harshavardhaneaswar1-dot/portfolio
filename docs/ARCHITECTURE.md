# Architecture

## 1. Overview

Static single-page site built with **Next.js 16.5.3 (App Router)** and **React 19.3.1**, exported at build time (`output: "export"`) and hosted on **GitHub Pages** under the project-site sub-path `/portfolio`.

There is no server runtime in production: no API routes, server actions, database, auth or analytics.

## 2. Verified Technology Decisions

Research checked against current docs:

- Next.js static exports support Server Components and Client Components; `cacheComponents` and `partialPrefetching` are **not yet supported** with `output: "export"` and are disabled.
- `images.unoptimized: true` is set for static export; `next/image` receives `basePath` manually in `src`.
- `basePath: "/portfolio"` is set in `next.config.ts`. Links are same-page hash anchors, so they are unaffected; files in `public/` are served under `/portfolio/...`.
- Global browser-only libraries are isolated in Client Components and loaded with `next/dynamic` + `ssr: false` from a Client wrapper.
- Three.js `WebGLRenderer.setAnimationLoop` drives rendering; resources are disposed on unmount.

## 3. Directory Structure

```text
E:\react.js_portfolio\
├─ .github/workflows/deploy.yml     GitHub Pages build + deploy
├─ .opencode/agents/auditor.md      Read-only independent auditor agent
├─ docs/                             Project documentation
├─ public/
│  ├─ .nojekyll                      Required so GitHub Pages serves /_next
│  ├─ og-image.png                   Static social preview image
│  └─ credentials/
│     ├─ previews/*.webp             Web-optimised certificate previews
│     └─ files/*.pdf|png|jpg         Allowlisted original credentials
├─ scripts/
│  ├─ prepare_assets.py              Build previews/files from D:\certificates
│  └─ serve_export.py                Serve out/ locally under /portfolio
└─ src/
   ├─ app/
   │  ├─ globals.css                 Tailwind + tokens + keyframes/utilities
   │  ├─ icon.svg                    Favicon
   │  ├─ layout.tsx                  Fonts, metadata, Skip link
   │  └─ page.tsx                    Section composition
   ├─ components/
   │  ├─ layout/                     Header (client: menu, scroll progress, scroll spy), Footer
   │  ├─ sections/                   Hero, About, Experience, AppliedWork, Credentials, SkillsEducation, Contact
   │  ├─ credentials/                CredentialsExplorer (client: filters, tilt cards, dialog viewer)
   │  ├─ three/                      HeroScene + HeroSceneWrapper, ContactScene + ContactSceneWrapper (client, dynamic import)
   │  └─ ui/                         Reveal, SectionHeading, TiltCard, CountUp, Marquee, SimulationVisual, icons
   ├─ content/
   │  ├─ credentials.ts              Typed credential manifest
   │  └─ portfolio.ts                Profile, experience, skills, education data
   └─ lib/site.ts                    Site constants + assetPath helper
```

## 4. Rendering & Data Flow

1. `src/app/page.tsx` is a Server Component composing section components from the typed content manifests.
2. Interactive parts are leaf Client Components:
   - `Header`: mobile menu state, scroll-progress bar and active-section scroll spy.
   - `Reveal`: IntersectionObserver visibility (opacity + translate).
   - `CountUp`: IntersectionObserver count-up for numeric stats; SSR renders the final value.
   - `TiltCard`: pointer-driven 3D tilt + glare; opts out for touch and reduced motion.
   - `HeroSceneWrapper` → dynamic `HeroScene`, and `ContactSceneWrapper` → dynamic `ContactScene`: browser-only Three.js scenes.
   - `CredentialsExplorer`: filter state, selected credential, native `<dialog>` viewer.
3. Credential manifest (`src/content/credentials.ts`) is the single source of truth for preview paths, original files, verification URLs and metadata.
4. All URLs for `public/` assets go through `assetPath()` in `src/lib/site.ts`, which prepends `/portfolio`.
5. No data fetching at runtime; the whole page is pre-rendered to static HTML at build time.
6. The issuer `Marquee` and `SimulationVisual` charts are pure server-rendered markup/CSS/SVG (no JS).

## 5. Three.js Isolation

Both 3D scenes follow the same browser-only contract:

- `HeroSceneWrapper` / `ContactSceneWrapper` are Client Components using:
  ```ts
  const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });
  ```
- Each scene creates its renderer inside `useEffect`, attaches the canvas inside a container ref, and manages:
  - `ResizeObserver` for sizing and responsive framing
  - capped pixel ratio `Math.min(devicePixelRatio, 1.75)`
  - `renderer.setAnimationLoop` for drawing
  - `IntersectionObserver` + `visibilitychange` to pause/resume when hidden/off-screen
  - `matchMedia("(prefers-reduced-motion: reduce)")` for static rendering
  - pointer-events-none decorative interaction; window `pointermove` drives small parallax (hero only)
  - cleanup of observers, listeners, animation loop, geometries, materials, textures, renderer and context
- Hero "Aurum Prism": golden physical-material icosahedron, ivory edges, iris/aqua wireframe shells, three rings with orbiting satellites, six floating shards, additive glow sprite, two particle fields, four lights, intro settle animation and pointer parallax.
- Contact "Aurum Knot": gold torus knot inside an iris wireframe sphere with an orbital ring and small particle field. It is rendered only at `lg+` and sits behind the glass CTA card; its lazy chunk loads only on desktop.
- If renderer creation throws, the component exits quietly and the wrapper's CSS/SVG fallback stays visible (prism mark for hero, orbit rings for contact).

## 6. Asset Pipeline

`scripts/prepare_assets.py`:

- Reads `D:\certificates` (read-only) with `--source` override.
- Allowlists 8 PDFs + 1 PNG + 1 cropped JPEG.
- Renders page 1 of PDFs at 160 DPI with PyMuPDF, trims large white margins, resizes to max 1400px and writes WebP previews.
- Copies originals to `public/credentials/files/` with clean slugs.
- Crops the Elevate Labs completion certificate only from its WhatsApp screenshot (`left 18, top 306, right 702, bottom 1268`) and saves a JPEG original + WebP preview.
- Never copies ID card or caste certificate images.

## 7. Deployment

- GitHub repo: `harshavardhaneaswar1-dot/portfolio` (public).
- GitHub Pages source: **GitHub Actions**.
- Workflow `.github/workflows/deploy.yml`: install (`npm ci`) → lint → typecheck → `npm run build` → upload `out/` artifact → deploy.
- `public/.nojekyll` prevents Jekyll from ignoring `_next`.
- Live base URL: `https://harshavardhaneaswar1-dot.github.io/portfolio/`.

## 8. Performance Strategy

- No icon/animation/UI libraries beyond Next.js, React, Tailwind, Three.js.
- Three.js is dynamically imported and excluded from initial HTML/SSR output; the Contact scene is additionally hidden and not hydrated below `lg`.
- Certificate previews are WebP (10 files, all under ~85 KB each) and lazy-loaded below the fold.
- Fonts are self-hosted by `next/font`; no Google Fonts runtime requests.
- Motion is CSS-first (transform/opacity only); JS animations are limited to rAF-throttled pointer tilt, count-ups and scene rendering. `prefers-reduced-motion` disables non-essential motion.
- No analytics/tracking scripts.
- Real measurements are recorded in `docs/Testing & QA.md`; targets are never presented as results.
