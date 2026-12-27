# Testing & QA

## 1. Test Matrix

| Area | Checks | Status |
|---|---|---|
| Static quality | `npm run lint`, `npm run typecheck`, `npm run build` | Pending |
| Export integrity | `out/index.html`, `.nojekyll`, all previews/originals present, no excluded source images | Pending |
| Asset paths | Preview images and original files return HTTP 200 under `/portfolio/...` | Pending |
| Content accuracy | All 10 credentials, titles, issuers, dates, codes, stats and links match sources | Pending |
| Filters | All / Data & Analytics / AI & Prompting / Web & Python show correct counts; active state via `aria-pressed` | Pending |
| Credential viewer | Opens from card; shows metadata; original + IBM verify links correct; closes via button, Esc, backdrop; focus returns; background scroll locked | Pending |
| Keyboard-only | Skip link, nav, CTAs, filter chips, cards, dialog controls reachable in logical order with visible focus | Pending |
| Responsive | 360px, 768px, 1440px; no horizontal overflow; mobile nav opens/closes | Pending |
| Three.js | Canvas renders; animation runs on desktop; no console errors; pauses when tab hidden/off-screen (code + observable check); reduced-motion static; CSS fallback present | Pending |
| Privacy | No phone number, résumé, ID card, caste certificate, DOB, parent name or third-party student name in `src/`, `public/`, `docs/`, `out/` | Pending |
| Links | Email `mailto:`, GitHub, IBM verify, original files | Pending |
| Performance | Build JS/CSS/font/image sizes, HTML size; browser load observation; report only measured values | Pending |
| Dependencies | `npm audit --omit=dev` | Pending |
| Auditor | Independent read-only audit + re-verification | Pending |

## 2. Viewports

- Mobile: 360 × 800
- Tablet: 768 × 1024
- Desktop: 1440 × 900

## 3. Tools

- `npm` scripts for lint, typecheck, build, audit
- Browser automation (browse MCP) or local browser for real rendering/DOM checks
- Python scripts for static privacy/content checks

## 4. Results

Results are appended after execution, including exact commands, measured numbers and any limitations. Nothing is marked passed until observed.
