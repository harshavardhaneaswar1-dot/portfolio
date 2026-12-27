# Setup

## Prerequisites

- Node.js 22+ (verified locally with Node 26.2.0, npm 11.16.0)
- Git
- GitHub CLI (`gh`) authenticated as `harshavardhaneaswar1-dot`
- Python 3.12 with `pymupdf` and `Pillow` — only needed to regenerate certificate assets

## Install

```powershell
cd E:\react.js_portfolio
npm ci
```

## Run Locally

```powershell
npm run dev
```

Open: <http://localhost:3000/portfolio/>

`basePath` is `/portfolio`, so the page is under `/portfolio`, not `/`.

## Regenerate Certificate Assets (optional)

The generated assets are committed. To rebuild them from the original source folder:

```powershell
python scripts/prepare_assets.py --source "D:\certificates" --out "public/credentials"
```

The source folder is read-only; only allowlisted files are copied/rendered.

## Checks

```powershell
npm run lint
npm run typecheck
npm run build
npm run audit:prod
```

`npm run build` creates the static export in `out/`.

## Preview the Static Export

`out/` must be served under `/portfolio/`. Use the helper script:

```powershell
python scripts/serve_export.py --port 4173
```

Open: <http://127.0.0.1:4173/portfolio/>

## Deploy to GitHub Pages

One-time repository setup (already handled for this project):

1. Repository `harshavardhaneaswar1-dot/portfolio` exists and is public.
2. Pages build type is set to **GitHub Actions**:

   ```powershell
   gh api --method POST repos/harshavardhaneaswar1-dot/portfolio/pages -f build_type=workflow
   ```

3. Push to `main` or run the **Deploy to GitHub Pages** workflow manually:

   ```powershell
   gh workflow run "Deploy to GitHub Pages" --repo harshavardhaneaswar1-dot/portfolio
   ```

Live URL: <https://harshavardhaneaswar1-dot.github.io/portfolio/>

## Notes

- Do not open `out/index.html` via `file://`; assets and absolute base paths require HTTP.
- Never commit `.env*` files or excluded source documents (ID card, caste certificate, résumé, phone number).
