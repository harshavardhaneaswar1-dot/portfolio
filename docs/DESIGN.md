# Design System — v2 "Midnight Aurum"

## 1. Concept

**Midnight Aurum** — a cinematic dark-and-ivory editorial experience with champagne-gold accents and iridescent aurora light (iris violet + aqua teal). The visual story stays "raw signals becoming clear structure": raw data condenses into a faceted golden prism in the hero, and the same language returns in a 3D orbital knot near the closing call to action.

v2 upgrades the approved v1 direction after user feedback: *"make it special — premium colours, transitions, 3D effects; make it mobile compactable."*

## 2. Colour System (v2, user-approved expansion)

| Role | Token | Hex | Use |
|---|---|---|---|
| Core dark | `ink` | `#070B14` | Hero, dark sections, dark surfaces, body text |
| Core light | `paper` | `#F7F2E8` | Light sections, text on dark |
| Core accent | `amber` (champagne gold) | `#D9A441` | Primary CTA, highlights, 3D core, active states |
| Aurora light 1 | `iris` | `#7B6CFF` | Decorative 3D lights, gradient strokes, glows only |
| Aurora light 2 | `aqua` | `#3FD6C4` | Decorative 3D lights, rings, chart strokes, glows only |

Derived shades (tints/shades of the cores):

- `ink-soft #0E1628`, `ink-deep #04070E`
- `paper-deep #ECE4D3`
- `amber-soft #F1CD8A`, `amber-deep #8A5612`

Rules:

- Body copy uses only ink on paper or paper on ink; gold/iris/aqua are never body text on light backgrounds.
- Iris and aqua are **light accents only** — glows, gradient hairlines, 3D materials, chart strokes, decorative blobs. They never carry meaning alone.
- Dark-section body copy is at least `paper/65`; small labels at least `paper/55`. On light sections small labels use `ink/60` or darker, and gold text uses `amber-deep`.
- Gradient text is limited to short italic display accents (champagne gradient on dark, deep-bronze gradient on light).

## 3. Typography

| Role | Typeface | Notes |
|---|---|---|
| Body / UI | Manrope (`next/font/google`, variable 200–800) | Clean geometric sans |
| Display accent | Instrument Serif (`next/font/google`, 400 + italic) | Headlines, italic gradient accent words, metrics |
| Metadata | system monospace stack | Eyebrows, counts, credential IDs |

- Display scale is fluid: mobile `text-[2.3rem]` → desktop up to `5.2rem` in hero.
- Eyebrows: 10–11px uppercase monospace with `0.2em` tracking.
- Section headings pair a roman first line with an italic gold-gradient second line.

## 4. Layout & Responsive Rhythm

- Max content width `max-w-6xl` (1152px). Gutters: `px-4` mobile → `sm:px-8` → `lg:px-10`.
- Section vertical padding: `py-14` mobile → `sm:py-20` → `lg:py-28` (compact on mobile).
- Header: `h-14` mobile / `h-16` desktop, sticky ink glass, gold gradient scroll-progress bar, scroll-spy active link.
- Section order & backgrounds:
  Hero (ink) → Issuer marquee (ink) → About (paper) → Experience (paper-deep) → Applied Work (ink) → Credentials (paper) → Skills & Education (paper-deep) → Contact (ink) → Footer (ink-deep).
- Mobile compactness rules: single-column stacks, 2-column bends only for stat tiles and compact facts, reduced card padding (`p-4`/`p-5`), smaller preview heights, CTA buttons stay side-by-side where they fit, hero scene shrinks to ~180px, decorative 3D orb hidden below `lg`.

## 5. Motion Language

- **Entrance:** hero copy rises/fades in with staggered delays; scene scales/fades in.
- **Scroll reveal:** `Reveal` adds opacity + 22px translate (0.75s ease-out); content is always visible without JS/reduced motion.
- **Ambient:** slow floating chips, drifting aurora blobs, marquee ticker (paused on hover), soft pulse on status dots, Three.js rotation.
- **Hover/focus:** button shine sweep + lift, link underline glide, card lift + border glow.
- **3D tilt:** `TiltCard` applies pointer-driven `rotateX/rotateY` (max ~5–7°) with a radial glare spot on desktop mouse input; disabled for touch and `prefers-reduced-motion`.
- **Counters:** `CountUp` animates numeric stats once when they scroll into view; final value is used in SSR/no-JS/reduced-motion.
- **Reduced motion:** all CSS animations/transitions collapse to 0.01ms with 0ms delays; Three.js renders a single static frame; tilt and count-ups are disabled.

## 6. 3D Art Direction

### Hero — "Aurum Prism"
- Faceted golden icosahedron core (metalness + clearcoat + warm emissive) with ivory edge lines.
- Two wireframe outer shells (iris & aqua, low opacity), three tilted orbital rings, orbiting satellite gems, six floating gold/iris/aqua shards.
- Warm additive glow sprite behind the core; ~520 mixed gold/ivory dust particles and ~70 ember points.
- Lighting: ivory key, iris & aqua rim point lights, warm gold fill — gives the gold prism iridescent edges.
- Interaction: pointer parallax on the whole group; brief intro scale/rotation settle; pauses when off-screen or tab hidden; DPR ≤ 1.75; full disposal on unmount; WebGL failure leaves the static prism fallback.
- Two glass floating chips ("Best Performer", "540K+ transactions") appear beside the scene at `xl` and hide on smaller screens.

### Contact — "Aurum Knot"
- Torus-knot gold sculpture inside a wireframe sphere with orbital ring and ember dust; second lazy-loaded Three.js canvas, desktop (`lg+`) only, rendered behind the glass contact card.
- Pauses off-screen/hidden, static frame under reduced motion, CSS orb fallback if WebGL fails.

### Interactive 3D cards
- `TiltCard` wraps credential cards, simulation cards, skill cards, education card, the experience card and contact links, giving subtle perspective + glare without layout shift.

## 7. Signature Surfaces

- **Glass:** ink-tinted translucent panels with 1px paper/10 borders and backdrop blur.
- **Gradient hairline border:** gold → iris → aqua gradient masked to a 1px border for premium dark cards.
- **Aurora blobs:** large blurred radial gradients (gold/iris/aqua) drifting slowly behind dark sections.
- **Noise:** 160px SVG fractal-noise tile at ~6–8% opacity over dark heroes for filmic texture.
- **Charts:** decorative SVG mini-dashboards (line chart, bars, donut) in gold/iris/aqua for the two Forage simulations.

## 8. Accessibility

- Landmarks: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`; skip link to `#main`.
- Visible `:focus-visible` outlines (amber on light, amber-soft on dark; iris visible on ink).
- Filter chips use `aria-pressed`; viewer is a native modal `<dialog>` with labelled title, focus trap, Esc/backdrop/button close, body scroll lock and focus return.
- Decorative canvases, SVGs, marquee and aurora/noise layers are `aria-hidden="true"` / non-interactive.
- Contrast checked for all text/background pairs in Testing & QA.

## 9. Anti-Patterns

- No stock photos, fake avatars, skill percentage bars, fabricated metrics or testimonials.
- No neon-on-black everywhere; aurora colours stay accents.
- No scroll-jacking, autoplay audio/video or layout-shifting animations.
- No more than one WebGL canvas active on mobile; contact canvas is desktop-only.
