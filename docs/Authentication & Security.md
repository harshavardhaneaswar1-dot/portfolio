# Authentication & Security

## 1. Authentication

**Not applicable.** The site is a public static portfolio with no login, accounts, admin area, cookies or sessions.

## 2. Public Data Allowlist

Only the following personal/professional information is intentionally public:

- Name, professional role, general location (Andhra Pradesh, India)
- Professional email (`harshavardhaneaswar1@gmail.com`)
- GitHub profile URL
- Education details from the résumé
- Internship, job simulation and certificate details
- The 10 allowlisted certificate previews and original files under `public/credentials/`

## 3. Explicitly Excluded Data

The following must never be copied into the repository, `public/`, docs or build output:

- College identity card image (includes registration number, photo, institution contact details)
- Caste / community certificate image (includes category, date of birth, parent name, address)
- Phone number (public site shows email + GitHub only)
- Résumé PDF/DOCX (public download disabled in v1)
- Any API keys, tokens, passwords or `.env` files

The asset script never references the excluded image filenames, and `.gitignore` excludes `.env*`.

## 4. Third-Party Content in Source Material

- The Elevate Labs source screenshot contains certificates belonging to another student. Only the cropped middle certificate for Goram Harsha Vardhan Naik is exported; the rest is discarded.
- Certificate files may contain credential codes/QR codes by design. Only original PDFs approved for publication are copied.

## 5. External Links

- Email uses `mailto:`; GitHub and IBM verification links open with `rel="noopener noreferrer"` and `target="_blank"`.
- Only the IBM verification URL printed on its certificate is exposed; no verification URLs are fabricated for other credentials.
- No third-party scripts, iframes, analytics, fonts or CDNs run on the site.

## 6. Client-Side Safety

- No `dangerouslySetInnerHTML`; all copy is static JSX text from typed local modules.
- No `eval`, user-generated content, URL parameters reflected into the DOM, or form submissions.
- Native `<dialog>` viewer uses local static assets only.

## 7. Supply Chain

- Dependencies limited to Next.js, React, Tailwind CSS toolchain, Three.js and type packages.
- `npm audit` is run during QA; results are recorded in the Testing doc.
- GitHub Actions use pinned major versions of official `actions/*` packages with least-privilege permissions (`contents: read`, `pages: write`, `id-token: write`).

## 8. Auditor Review

The independent read-only auditor verifies this document's controls against the built output, including a check that excluded files are absent from the repository and `out/`.
