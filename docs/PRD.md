# Product Requirements Document (PRD)

## 1. Product

A public, single-page portfolio for **Goram Harsha Vardhan Naik**, a third-year B.Tech Artificial Intelligence & Data Science student and aspiring Data Analyst / Web Developer.

- **Live URL (planned):** `https://harshavardhaneaswar1-dot.github.io/portfolio/`
- **Repository:** `harshavardhaneaswar1-dot/portfolio`
- **Primary audience:** internship recruiters, recruiters, hiring managers, faculty reviewers and peers.
- **Primary goal:** prove credibility quickly through real credentials, the Elevate Labs internship and two Forage job simulations, then make contact easy.

## 2. Approved Decisions (2026-12-27)

| Decision | Approved choice |
|---|---|
| Framework | Next.js App Router + TypeScript |
| Styling | Tailwind CSS |
| 3D | Direct Three.js; v1 hero scene only, v2 adds the desktop-only Contact scene (see next row) |
| Motion | CSS + IntersectionObserver reveal, with reduced-motion fallbacks |
| Hosting | GitHub Pages static export under `/portfolio` |
| Palette (v2) | Obsidian Ink `#070B14` · Ivory Paper `#F7F2E8` · Champagne Gold `#D9A441` + decorative Aurora lights Iris `#7B6CFF` & Aqua `#3FD6C4` |
| Motion & 3D (v2) | Card tilt/glare, count-ups, marquee, aurora blobs, upgraded Three.js hero, second desktop-only Contact 3D scene |
| Mobile (v2) | Compact spacing/typography, ~180px hero scene, 2-col stat tiles, single-column cards, desktop-only contact orb |
| Contact | Email + GitHub only; **no phone**, **no résumé download** |
| Credentials | Publish all 10 certificate previews + allowlisted original files |
| Scope | Single page + accessible certificate viewer |

## 3. Content Requirements

Sections, in order:

1. Header with anchor navigation and mobile menu.
2. Hero: name, role, concise positioning, credentials and contact calls to action, real stats.
3. About: grounded profile from the résumé / AICTE profile.
4. Experience: Elevate Labs Data Analyst Intern, 29 Jun – 17 Aug 2026 (50 days), Best Performer, résumé metrics.
5. Applied Work: Tata and Deloitte Australia job simulations, clearly labelled as simulations.
6. Credentials: 10 items with category filters and an accessible viewer.
7. Skills & Education: defensible skills only; B.Tech, Class XII and Class X.
8. Contact: email, GitHub and general location.
9. Footer: credits and stack.

### Credential allowlist

| Slug | Credential | Issuer | Category |
|---|---|---|---|
| `elevate-labs-internship` | Data Analyst Internship + Best Performer | Elevate Labs | Data & Analytics |
| `tata-data-visualisation` | Data Visualisation: Empowering Business with Effective Insights | Tata / Forage | Data & Analytics |
| `deloitte-data-analytics` | Data Analytics Job Simulation | Deloitte Australia / Forage | Data & Analytics |
| `simplilearn-power-bi` | Power BI for Beginners | Simplilearn SkillUp / Microsoft | Data & Analytics |
| `simplilearn-free-data-analyst` | Free Data Analyst Course | Simplilearn SkillUp | Data & Analytics |
| `kaggle-pandas` | Pandas | Kaggle | Data & Analytics |
| `ibm-prompt-engineering` | Prompt Engineering for Everyone | IBM Skills Network / Cognitive Class | AI & Prompting |
| `aws-foundations-prompt-engineering` | Foundations of Prompt Engineering | AWS Training & Certification | AI & Prompting |
| `reliance-python-programming` | Python Programming (90 hours) | Reliance Foundation Skilling Academy / Skill India Digital Hub | Web & Python |
| `mindluster-html-image-links` | Creating Image Links in HTML | Mindluster | Web & Python |

## 4. Privacy & Content Rules

- Never publish the college ID card, caste certificate, date of birth, category or parent details.
- Only the cropped Elevate Labs certificate may be derived from the WhatsApp screenshots; the other student's certificate must not appear.
- Verification links only where printed on the credential (IBM). Do not invent verification URLs.
- Do not invent projects, metrics, testimonials or proficiency claims.
- Metrics come from the user's existing résumé.

## 5. Non-Goals (v1)

- No backend, database, authentication, contact form, analytics, cookies, blog or CMS.
- No résumé download or phone number.
- No separate pages per credential.
- No React Three Fiber, external 3D models/textures or heavy animation library.
- No resume edits (separate follow-up).

## 6. Acceptance Criteria

- Static build succeeds (`npm run build`) and exports to `out/`.
- All internal assets, credential previews and original files load under `/portfolio`.
- All 10 credentials render; category filters work; viewer opens/closes via mouse and keyboard, traps focus and returns focus.
- No horizontal overflow at 360 px, 768 px and 1440 px viewports.
- Hero renders Three.js scene, pauses when hidden/off-screen, respects reduced motion and degrades gracefully without WebGL.
- No console errors, failed requests or broken links.
- v2: premium obsidian/ivory/champagne palette with decorative iris/aqua aurora light; 3D tilt cards; animated counters and marquee; upgraded hero scene; mobile hero stays compact with no overlap at 360px.
- Lint, TypeScript check and production build pass.
- Independent auditor findings are resolved or explicitly documented.
- GitHub Pages workflow deploys successfully and the live URL is verified.

## 7. Success Measures

- A recruiter can understand who Harsha is and open any credential within two actions.
- Final report contains only measured verification results.
