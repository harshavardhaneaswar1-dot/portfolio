# Debugging

## 1. Local Dev 404 at `/`

`basePath` is `/portfolio`. Use <http://localhost:3000/portfolio/>.

## 2. Preview of `out/` Shows 404 or Missing Assets

`out/` is built for `/portfolio`, but the folder itself is the site root. Do not serve `out/` at `/` and expect `/portfolio/` to resolve. Use:

```powershell
python scripts/serve_export.py --port 4173
```

The helper strips the `/portfolio` prefix and maps requests to `out/`.

## 3. GitHub Pages: `_next` Assets 404

- Ensure `public/.nojekyll` exists in the deployed artifact (`out/.nojekyll`).
- Confirm `next.config.ts` `basePath` equals the repository name (`/portfolio`).
- Confirm Pages source is **GitHub Actions**, not "Deploy from a branch".

## 4. `basePath` Appears Twice in Image/File URLs

Never call `assetPath()` on a path already returned by it. Manifest paths omit `/portfolio`; components call `assetPath()` once.

## 5. Static Export Build Errors

- `cacheComponents` and `partialPrefetching` must be off with `output: "export"`.
- `next/image` needs `images.unoptimized: true` (or a custom loader) and manual `basePath` prefix on `src`.
- Server Actions, dynamic server APIs and route handlers are not supported in static export. This project uses none.

## 6. Three.js Scene Missing / Blank

- `HeroScene` must be loaded via `next/dynamic(..., { ssr: false })` from a Client Component (`HeroSceneWrapper`).
- Check browser console for WebGL errors; if WebGL is unavailable, the CSS fallback is expected to remain visible.
- Scene pauses when off-screen or tab hidden (by design).
- If `prefers-reduced-motion` is enabled, only a static frame renders (by design).
- Three.js must be uninstalled/re-imported only by normal `npm ci`; do not import it into Server Components.

## 7. Font Issues

- Fonts are fetched at build time by `next/font/google`; if the build environment has no network, restore network access or switch to local font files.
- Runtime should make no Google Fonts requests.

## 8. Dialog / Focus Problems

- The viewer uses native `<dialog>` + `showModal()`. Closing via `Esc` fires the dialog `close` event; state must be cleared there.
- Body scroll is locked while open and restored on close/unmount.

## 9. Lint Peer-Dependency Warnings

`create-next-app` installed ESLint 10 while some `eslint-config-next` plugins declare support up to ESLint 9, causing npm peer warnings. `npm run lint` is the source of truth for whether lint actually works; if it fails, align ESLint with the version required by `eslint-config-next`.

## 10. GitHub Auth / Push Failures

- `gh auth status` must show `harshavardhaneaswar1-dot` as active.
- Never paste tokens into files or chat. If auth expires, the user must re-authenticate via `gh auth login`.
