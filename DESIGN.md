# Design System — JP Law Chamber

## 1. Brand Identity
- **Practice Name:** JP Law Chamber
- **Principal Advocate:** Advocate G. John Prasad (`PhD in Psychology`)
- **Location:** Opposite Rythu Bazaar, Sarada Nagar, Karmika Nagar, Pendurthi, Chinnamusidivada, Visakhapatnam, Andhra Pradesh 531173
- **Guiding Line:** *"Understanding the matter comes first."*
- **Positioning:** Calm, dignified, plain-language legal information and direct enquiry portal serving Pendurthi, Visakhapatnam, and broader Andhra Pradesh (including out-of-station phone/online enquiries).

## 2. Design Philosophy
- **Understated Legal Editorial Luxury:** Rejects aggressive litigation sales tropes, neon gradients, and generic SaaS templates in favor of deep emerald chambers, antique brass accents, and warm parchment reading surfaces.
- **Clarity Over Density:** Progressive disclosure keeps complex content manageable (6 core family & matrimonial practice cards by default with search/filter to all 22; 9 curated gallery photos expanding to 28).
- **Calm, Restrained Motion:** Subtle GPU-composited transitions, scroll-scrubbed connector lines, a 2px reading progress bar, and a lightweight SVG/CSS classical arch & Scales crest backdrop — all strictly guarded by `prefers-reduced-motion: reduce`.

## 3. Color Palette (Semantic `@theme` Tokens in `src/index.css`)
Preserves the authentic emerald/brass/parchment identity extracted from `https://jp-law-chambars.vercel.app/` (refined from generic navy suggestions to match existing brand assets):

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-emerald-abyss` | `#081F1A` | Top utility ribbon, marquee track, lightbox backdrop |
| `--color-emerald-well` | `#09221D` | Hero slide control bar |
| `--color-emerald-deep` | `#0B2923` | Primary dark surface (hero, approach, footer, Direct Channels banner), primary buttons |
| `--color-emerald-rich` | `#123D32` | Dark surface nested cores, button hovers |
| `--color-emerald-surface` | `#1B5143` | Scrollbar thumb, subtle depth accents |
| `--color-brass` | `#C7A76C` | Primary dark-surface CTA, progress bar, accent rules |
| `--color-brass-light` | `#D4B77D` | Brass button hover state |
| `--color-brass-pale` | `#E6C98D` | Small gold text & icons on dark emerald surfaces |
| `--color-brass-border` | `#A47B38` | Decorative borders/rules on light parchment surfaces |
| `--color-brass-deep` | `#7A5921` | **WCAG AA small brass text** on light parchment (`>= 5.6:1`) |
| `--color-parchment` | `#F8F5ED` | Primary light canvas |
| `--color-parchment-warm` | `#EDE7DA` | Alternating band tint, category badge fills |
| `--color-parchment-divider` | `#EAE3D5` | Card internal hairline dividers |
| `--color-parchment-border` | `#D9D0BD` | Hairline borders on cards, pills, and inputs |
| `--color-surface` | `#FDFBF6` | Inner card cores, form inputs, floating nav surface |
| `--color-ink` | `#252B29` | Primary body copy on light surfaces |
| `--color-ink-secondary` | `#3C4941` | Secondary body copy and nav links |
| `--color-ink-muted` | `#535A53` | **WCAG AA muted labels** on light surfaces (`>= 5.7:1`) |
| `--color-placeholder` | `#687068` | Accessible input placeholder text |
| `--color-mint-pale` | `#DCE5DE` | Hero lede copy on dark emerald |
| `--color-mint-soft` | `#D2DDD5` | Secondary copy on dark emerald |
| `--color-mint-muted` | `#C3CEC5` | Muted metadata on dark emerald |
| `--color-mint-dim` | `#B8C7BE` | Footer sub-links |
| `--color-whatsapp` / `-hover` | `#1C7C54` / `#166544` | Floating WhatsApp quick action |
| `--color-danger` / `-bg` | `#9F2F2D` / `#FDEBEC` | Form validation error states |

> **Rule:** Never use raw Tailwind hex classes (`bg-[#...]`) in TSX components. Reference semantic `@theme` classes (`bg-emerald-deep`, `text-brass-deep`, etc.).

## 4. Typography System
Self-hosted via `@fontsource` (zero external font blocking or CLS):
- **Display / Editorial Serif (`--font-serif`):** `Playfair Display` (400, 500, 600, 700; regular & italic) with tight display tracking (`-0.02em` to `-0.025em`) and `text-balance`.
- **Body / UI Sans (`--font-sans`):** `DM Sans` (400, 500, 600, 700), generous line-height (`1.6–1.72` for body paragraphs).
- **Metadata / Index Numerals (`--font-mono`):** `JetBrains Mono` (400, 500) used strictly for index numbers (`01`–`07`), slide counters (`01 / 04`), and phone/character counts.
- **Fluid Display Scale:** `clamp()` headings (`h1`: `clamp(2.2rem, 4.6vw, 4.25rem)`; section `h2`: `clamp(2.2rem, 3.9vw, 3.4rem)`). Minimum functional text floor is `11px` for micro-tags and `12px` (`text-xs`) for informative badges/labels.

## 5. Spacing Scale & Layout Grid
- Max outer container: `max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12` (header ribbon, main navbar, and hero align identically on this vertical margin).
- Standard section vertical padding: `py-20 sm:py-28`.
- Sticky anchor offset: `scroll-mt-24` on every anchored `<section>`.
- Grid architecture: 12-column responsive CSS Grid (`grid-cols-1 lg:grid-cols-12`) collapsing cleanly to single-column vertical flow below `lg`/`md`.

## 6. Component Specifications
- **Double-Bezel Framing (`.bezel-light` / `.bezel-dark`):** Defined inside `@layer components` so Tailwind background utilities override cleanly. Outer shell uses `6px` padding and `1.25rem` radius; inner core uses concentric `calc(1.25rem - 6px)` radius.
- **Pill Buttons (`PillButton`):** Full rounded pill (`rounded-full`) with nested `w-8 h-8` trailing icon circle, `min-h-[44px]`, diagonal hover nudge on the icon, and `active:scale-[0.98]`. Variants: `gold`, `emerald`, `outline-light`, `outline-dark`.
- **Navbar:** Slender top utility bar (desktop) + sticky header transitioning into a floating frosted pill on scroll (`max-w-6xl`, `backdrop-blur-xl`). Uses `<a href="#...">` with `IntersectionObserver` ScrollSpy active state. Mobile drawer (`z-[60]`) includes `Escape` close, focus trap/restoration, and `inert` when closed.
- **Practice Area Catalog:** Defaults to the 6 core Family & matrimonial cards with category filter chips (including counts and `aria-pressed`), live `role="searchbox"` spanning all 22 areas, `aria-live` result count, and one-tap pre-fill into the enquiry form or direct WhatsApp link.
- **Gallery & Lightbox:** Curated 9-photo bento grid expanding to all 28 photographs. Fullscreen modal (`z-[70]`) uses lightweight `200px` thumbnails (`~7 KB` each), horizontal touch/pointer swipe with `onPointerCancel` + axis-lock guard, keyboard arrows/`Escape`, focus trap, and focus restoration.
- **Contact Form:** Preceded by a 3-step Consultation Process strip (`Share enquiry → Confirm timing → Initial discussion`). Client-side only with `sessionStorage` draft persistence, per-field inline validation (`email`, strict Indian/E.164 `mobile`, `min` today on date, `maxLength={800}` + counter), consultation-mode selector (`In-person` / `Phone call` / `Online`), pre-selected matter chip, Draft Preview auto-scroll + popup-blocker recovery, and accessible Copy buttons.
- **FAQ Accordion & Rule 36 Notice:** Hairline-separated rows with `aria-controls`/`aria-labelledby`, `role="region"`, and `inert` when collapsed. Footer includes an accessible non-blocking **Bar Council of India Rule 36 Notice** dialog.

## 7. Animation Principles
- **GPU-Safe Only:** Animate `transform` and `opacity` (and targeted property transitions — zero `transition-all`).
- **One Authored Moment:** Pure SVG/CSS neoclassical courthouse arch, fluted pilaster lines, soft ambient lighting, and delicately balanced brass Scales of Justice crest (`ChamberBackdrop.tsx`) — zero WebGL, zero JS animation loop, crisp at every DPR, and positioned cleanly away from mobile headline text.
- **Reduced Motion:** All GSAP timelines/scroll-scrubs wrapped in `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`. Scroll progress bar, smooth scrolling, and hero slideshow auto-advance disable cleanly when reduced motion is requested.
- **Restrained Easing:** Custom curve `cubic-bezier(0.32, 0.72, 0, 1)` (`.ease-chamber`) and GSAP `power3.out`. Zero bounce/elastic easing.

## 8. Responsive Behavior
- **Mobile-first (`320px–767px`):** Hero reorders advocate portrait above the headline so visitors immediately see Advocate G. John Prasad; sticky bottom thumb-zone bar (`Call` · `WhatsApp` · `Enquire` · `Directions`) includes `env(safe-area-inset-bottom)` padding; lightbox arrows sit beside the counter instead of overlapping photos.
- **Tablet (`768px–1023px`):** Two-column grids for practice areas and contact; desktop top utility ribbon appears.
- **Desktop (`1024px–2560px`):** Full 12-column editorial split fitting headline, CTAs, PhD card, portrait carousel, and bottom trust strip cleanly above the `1440×900` fold; floating vertical action dock reveals after scrolling past the hero.

## 9. Accessibility Standards (Target: WCAG 2.2 AA)
- Verified `0` `low-contrast` warnings across `1440×900` and `390×844` DOM scans.
- Skip-to-content link targeting `#main-content`.
- Explicit `:focus-visible` outlines tuned for light and dark surfaces (`.surface-dark`).
- `44×44px` target sizing on primary interactive buttons, mobile bar items, arrows, and links.
- Proper `aria-live="polite"` announcements for slide changes, search counts, clipboard copies, pre-selected services, and WhatsApp draft creation.

## 10. Content Guidelines & Restrictions
- Plain, dignified, calm legal language — **never** promise case outcomes, win rates, or fee guarantees.
- Never fabricate email addresses, Bar Council enrolment numbers, aggregate ratings, or fixed closing hours.
- Client review excerpts and promotional wording remain subject to Advocate G. John Prasad's formal approval under Bar Council of India Rule 36.

## 11. Maintenance Instructions
- All chamber text, phone numbers, coordinates, practice areas, gallery entries, reviews, and FAQs live in a single data module: `src/data/chamberData.ts`.
- All palette and typography tokens live in `src/index.css` under `@theme`.
- Run `npm run build` after any change to type-check and generate the static `dist/` folder for deployment.
