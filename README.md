# Harsha Vardhan — Next.js Developer Portfolio

Personal developer portfolio built with **Next.js**, TypeScript and modern frontend tooling. It presents web development as my primary focus, alongside practical work in data analytics and mobile app development.

**Live portfolio:** https://harshavardhaneaswar1-dot.github.io/portfolio/

## Featured work

- **Personal Portfolio** — Next.js App Router, React, TypeScript, Tailwind CSS and Three.js; responsive layout, motion effects and GitHub Pages static deployment.
- **Eeshara** — React Native and Expo music and file application. Built with AI-assisted development; the repository documents the development approach and project limitations.
- **Retail Sales Dashboard** — Power BI report exploring sales, profit, geography and product performance.
- **Telecom Customer Churn** — Power BI analysis of churn patterns across contracts, tenure and services.
- **Netflix Data Cleaning** — Power Query data preparation and quality checks in Power BI.

## Technology

| Area | Technologies |
|---|---|
| Primary web framework | Next.js 16.5.3 (App Router) |
| Programming languages | TypeScript, JavaScript |
| UI | React 19.3.1, Tailwind CSS 4 |
| 3D | Three.js 0.188.0 |
| App development | React Native, Expo (Eeshara) |
| Data analytics | Power BI, Power Query, DAX, Python (pandas), Excel, SQL |
| Hosting | GitHub Pages (static export) |

## Portfolio features

- Responsive, single-page portfolio with accessible navigation.
- Three.js hero and contact scenes with reduced-motion and no-WebGL fallbacks.
- Motion effects, 3D tilt cards, count-ups and scroll-aware navigation.
- Filterable credentials grid with previews and original certificate files.
- Typed local content manifests and static deployment; no backend or tracking.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000/portfolio/.

## Build and quality checks

```bash
npm run lint
npm run typecheck
npm run audit:prod
npm run build
```

The project is configured for static export to GitHub Pages using `basePath: /portfolio`. Pushes to `main` trigger the GitHub Actions deployment workflow.

## Project structure

```text
src/app/                     App Router layout, page and styles
src/components/layout/       Header and footer
src/components/sections/     Portfolio content sections
src/components/three/        Three.js scenes and browser-only wrappers
src/components/credentials/  Credentials explorer
src/components/ui/           Shared UI and motion components
src/content/                 Typed portfolio and credential manifests
src/lib/site.ts              Site constants and asset-path helper
public/credentials/          Certificate previews and source files
scripts/                     Asset, preview and static-export utilities
docs/                        Product, design, architecture and QA notes
```

## Related repositories

- [Eeshara](https://github.com/harshavardhaneaswar1-dot/eeshara)
- [Power BI Analytics Projects](https://github.com/harshavardhaneaswar1-dot/projects-of-data-analyst-)
- [Netflix Data Cleaning](https://github.com/harshavardhaneaswar1-dot/harsha-data-cleaning-task1)

## About

I am an aspiring Next.js Developer, Data Analyst and App Developer. I use AI-assisted development tools as part of my project workflow and review the resulting implementation as I learn and build.

Code and personal portfolio materials are provided for project review. Certificate images and personal information should not be reused.
