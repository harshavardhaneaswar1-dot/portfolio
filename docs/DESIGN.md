# Design System

## 1. Concept

**Editorial Data Lab** — the contrast of a dark, cinematic hero with warm paper-like content sections, editorial serif headlines and precise technical metadata. The visual story is "raw signals becoming clear structure", expressed by the Three.js **Signal Prism** in the hero.

## 2. Three-Colour System (Rule 008)

Exactly three base colours are used. Any additional values are tints/shades of these bases.

| Role | Token | Base hex | Primary use |
|---|---|---|---|
| DARK | `ink` | `#0B1320` | Hero, dark sections, headings, body text, shadows (alpha) |
| LIGHT | `paper` | `#F7F4ED` | Page backgrounds, light text on dark, cards |
| MODERATE | `amber` | `#C27A2C` | Accent, tags, CTA, Three.js highlights, active states |

Derived shades (defined in `src/app/globals.css`):

- `ink-soft`: lighter ink surface for cards on dark backgrounds
- `paper-deep`: warm paper shade for alternating sections
- `amber-deep`: accessible amber for text/links on paper backgrounds
- `amber-soft`: lighter amber for lines/text on ink backgrounds

Rules:

- No default Tailwind palette colours in components (no `gray-*`, `blue-*`, `white`, `black`).
- Functional colours are not needed in v1; focus rings use `amber`.
- Contrast is checked for text pairs; amber used as small text on paper must use `amber-deep`.

## 3. Typography

| Role | Typeface | Notes |
|---|---|---|
| Body / UI | Manrope (`next/font/google`, variable) | Clean sans, 400–800 |
| Display accent | Instrument Serif (`next/font/google`, 400, normal + italic) | Large headlines, italic emphasis, metrics |
| Metadata | system monospace stack | Credential IDs, dates, labels |

Type scale is responsive with `clamp()`; display headings are tightly tracked. No third-party font requests at runtime.

## 4. Layout & Spacing

- Max content width: ~76rem (`max-w-6xl` / 1152px); horizontal padding 1.25rem mobile → 2rem tablet → 2.5rem desktop.
- Section vertical rhythm: `py-20` mobile → `py-28` desktop.
- Header: 4rem tall, sticky, ink glass with subtle border on scroll.
- Alternating section backgrounds: Hero ink → About paper → Experience paper-deep → Applied Work ink → Credentials paper → Skills/Education paper-deep → Contact ink.
- Generous whitespace; avoid dense card grids. Corner radii: `rounded-2xl`/`rounded-3xl` for cards, full pills for tags/buttons.

## 5. Component Conventions

- **SectionHeading:** index label (`01 / ABOUT`), optional serif italic word, h2, short description.
- **Buttons:** primary = amber fill with ink text on dark; on light, ink fill with paper text; secondary = outlined token colour.
- **Cards:** token borders, subtle ink shadows, hover lift limited to 2–4px.
- **Credential cards:** 4:3 preview stage on `paper-deep`, `object-contain` for mixed portrait/landscape certificates, type badge, title, issuer, date, "View credential" affordance.
- **Accessible viewer:** native `<dialog>` opened with `showModal()`, labelled by title, close button + Esc + backdrop click, body scroll lock, focus returns to the triggering card.

## 6. Three.js Art Direction — "Signal Prism"

- Positioned in the right half of the hero on desktop; compact stage below the hero copy on mobile.
- Scene content: faceted icosahedron in amber with paper wireframe edges, a larger faint wireframe shell, two thin orbital rings and a sparse field of paper points. Represents unstructured data resolving into a clear structure.
- Transparent canvas over a CSS ink/amber radial glow. Only ink, paper and amber shades appear in the scene.
- Subtle rotation (slow), gentle pointer parallax and breathing scale. No rapid flashing, no camera fly-through.
- Motion safeguards: `prefers-reduced-motion` renders a static single frame; rendering pauses when off-screen or the tab is hidden; DPR capped at 1.75; cleanup disposes all geometry, materials and renderer; WebGL failure leaves the CSS fallback visible.
- `aria-hidden="true"` and pointer-events none; hero content never depends on WebGL.

## 7. Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section` with accessible names, `footer`).
- Skip link to `#main`.
- Visible `:focus-visible` outlines using amber/ink contrast.
- Colour contrast checked against WCAG AA for body text and large text.
- Filter chips use `aria-pressed`; credential cards are real buttons; viewer is a native modal dialog.
- Decorative icons and scene are `aria-hidden`; meaningful icons carry labels via text.
- `prefers-reduced-motion: reduce` disables reveal transitions, smooth scroll and Three.js animation.

## 8. Anti-Patterns

- No stock photos, generic fake avatars, skill percentage bars or fabricated testimonials.
- No gradient text, glassmorphism everywhere, neon glows or more than three base hues.
- No autoplay audio/video, heavy carousels or scroll-hijacking.
