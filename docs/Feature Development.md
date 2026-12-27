# Feature Development

Reusable workflow for adding content or features after v1.

## Adding a Credential

1. Obtain the source file in `D:\certificates` (never overwrite the source).
2. Confirm publication rights and check that no third-party/personal sensitive data is visible.
3. Add the mapping in `scripts/prepare_assets.py` (`PDF_CERTS`, `IMAGE_CERTS`, or a dedicated crop).
4. Run:
   ```powershell
   python scripts/prepare_assets.py --source "D:\certificates" --out "public\credentials"
   ```
5. Visually inspect the generated preview.
6. Add an entry to the manifest in `src/content/credentials.ts`:
   - `slug` matching the generated filenames
   - verified `title`, `issuer`, `date`, `category`, `type`
   - `preview` and original `file` paths **without** `/portfolio` (the `assetPath()` helper adds it)
   - `verifyUrl` / `credentialId` only when present on the credential
7. Run lint, typecheck, build and browser QA.
8. Request auditor review for new public files.

## Adding a Section

1. Add any new copy/data to `src/content/portfolio.ts`, not inline in components.
2. Create the section in `src/components/sections/` using existing tokens and `SectionHeading`/`Reveal`.
3. Compose it in `src/app/page.tsx`; add a nav link only if it earns its place.
4. Use only the v2 tokens: core ink/paper/amber, with iris/aqua as decorative light accents only (see `docs/DESIGN.md`).
5. Update `docs/PRD.md`, `docs/DESIGN.md`, and `docs/ARCHITECTURE.md` if the change affects them.

## Adding a Client Component

- Default to Server Components. Add `"use client"` only for a leaf that needs state, effects or browser APIs.
- Browser-only libraries (such as Three.js) must be imported through `next/dynamic` with `ssr: false` inside a Client wrapper (Next.js 16 requirement).
- Respect `prefers-reduced-motion` and cleanup of listeners/observers.

## Changing basePath or Deployment

- Update `BASE_PATH` in `src/lib/site.ts` and `basePath` in `next.config.ts` together.
- Update metadata URLs in `src/app/layout.tsx`, docs and the workflow if the live URL changes.
- Re-test built assets under the new prefix; static export `out/` does not contain the prefix as a folder.

## Required Checks Before Completion

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. Preview `out/` with `scripts/serve_export.py` and test in browser (desktop + mobile + keyboard)
5. Independent auditor review and fix/re-verify cycle
6. Final report in the required 6-part format
