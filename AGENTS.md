<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project Rules — Goram Harsha Vardhan Naik Portfolio

This project follows the **AI Website & Application Development Rulebook v1.0** and the approved plan in `docs/PRD.md`.

## Commands

```powershell
npm run dev          # local dev at http://localhost:3000/portfolio/
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run build        # static export to out/
npm run audit:prod   # npm audit --omit=dev
python scripts/serve_export.py --port 4173   # preview out/ at http://127.0.0.1:4173/portfolio/
```

## Architecture Guardrails

- Keep the site a **static export** (`output: "export"`). Do not add API routes, server actions, middleware, database, auth or runtime server features.
- `cacheComponents` and `partialPrefetching` must stay off (incompatible with static export).
- Keep `basePath` in `next.config.ts` and `BASE_PATH` in `src/lib/site.ts` in sync (`/portfolio`).
- Every `public/` asset URL goes through `assetPath()`; manifest paths omit `/portfolio`.
- Default to Server Components. Add `"use client"` only to interactive leaf components.
- Three.js lives only in `src/components/three/` (`HeroScene.tsx` + `ContactScene.tsx`, shared `aurum-env.ts`). Each scene is loaded with `next/dynamic` + `ssr: false` from its Client Component wrapper (`HeroSceneWrapper`, `ContactSceneWrapper`). The contact scene is lazy-mounted at `lg+` only, so mobile has a single canvas. Dispose resources, support reduced motion and keep the CSS/SVG fallbacks.
- No extra UI, icon, animation or carousel dependencies without approval. Current runtime dependencies: `next`, `react`, `react-dom`, `three`.
- All copy/content lives in `src/content/`; do not scatter facts in components.

## Design Guardrails

- v2 "Midnight Aurum" palette: three core colours — ink `#070B14`, paper `#F7F2E8`, amber `#D9A441` — plus two decorative light accents, iris `#7B6CFF` and aqua `#3FD6C4`, which are never used for body text or to carry meaning alone. Derived tints/shades and effects live in `globals.css` and `docs/DESIGN.md`.
- Do not use default Tailwind palette classes (`gray-*`, `blue-*`, `white`, `black`, etc.).
- Keep typography (Manrope + Instrument Serif), spacing, radii and section rhythm consistent with `docs/DESIGN.md`.
- Accessibility: semantic landmarks, focus-visible states, keyboard-operable controls, AA contrast, `prefers-reduced-motion` support.

## Content & Privacy Guardrails (Critical)

- Public contact = professional email + GitHub only. **Never publish phone number or résumé download.**
- **Never copy into the repo:** ID card, caste certificate, DOB/category/parent details, registration number.
- Never include the other student's certificate from the Elevate Labs screenshot.
- No fabricated projects, metrics, links, testimonials or skills. Metrics come from the existing résumé; certificate facts must be verified against source files.
- Verification links only where printed on the credential (currently only IBM).
- No analytics, cookies, tracking scripts, external fonts at runtime or third-party iframes.

## Workflow Rules

1. Inspect existing state before changes; read local Next.js docs in `node_modules/next/dist/docs/` when using unfamiliar Next 16 APIs.
2. For major changes: update docs (`Project Implementation.md` change-impact log), commit before changes, then implement.
3. Verify with lint + typecheck + build + real browser QA. Never claim unexecuted tests or invented measurements.
4. Major features require the independent auditor: **Main → Auditor → fixes → Auditor re-verification**. Never suppress findings. Auditor config: `.opencode/agents/auditor.md`.
5. Update `docs/Testing & QA.md` with actual commands/results and `docs/Project Implementation.md` milestones when state changes.
6. Final delivery uses the 6-part report: Implemented, Modified, Dependencies, Testing, Auditor, Remaining.

