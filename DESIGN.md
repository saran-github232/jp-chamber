# Design System — JP Law Chamber

## 1. Brand Identity
- **Practice Name:** JP Law Chamber
- **Principal Advocate:** Advocate G. John Prasad (`PhD in Psychology`)
- **Location:** Opposite Rythu Bazaar, Sarada Nagar, Karmika Nagar, Pendurthi, Chinnamusidivada, Visakhapatnam, Andhra Pradesh 531173
- **Guiding Line:** *"Understanding the matter comes first."*
- **Positioning:** Calm, dignified, plain-language legal information and direct enquiry portal serving Pendurthi, Visakhapatnam, and broader Andhra Pradesh (including out-of-station phone/online enquiries).

## 2. Design Philosophy
- **Understated Legal Editorial Luxury:** Rejects aggressive litigation sales tropes, neon gradients, and generic SaaS templates in favor of warm espresso bronze, burnished champagne gold, and soft sand/linen reading surfaces.
- **Clarity Over Density:** Progressive disclosure keeps complex content manageable (expandable hairline-ruled Practice Docket across 6 core family & matrimonial matters by default, searchable to all 22; 6 curated gallery photos expanding to 28).
- **Calm, Restrained Motion:** Subtle GPU-composited transitions, scroll-scrubbed connector lines, a 2px reading progress bar, and a lightweight SVG/CSS classical arch & Scales crest backdrop — all strictly guarded by `prefers-reduced-motion: reduce`.

## 3. Color Palette (Semantic `@theme` Tokens in `src/index.css`)
Warm legal heritage palette — **Deep Espresso Bronze, Burnished Gold & Sand Linen** (zero green anywhere; all semantic tokens remain wired across every component for single-source theming):

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-emerald-abyss` | `#17110C` | Top utility ribbon, hero bottom rule, lightbox backdrop |
| `--color-emerald-well` | `#1D150F` | Hero portrait folio caption & tab bar |
| `--color-emerald-deep` | `#241A12` | Primary dark espresso surface (hero, approach, footer, Direct Channels banner), primary buttons |
| `--color-emerald-rich` | `#34261B` | Burnished walnut nested cores, button hovers |
| `--color-emerald-surface` | `#4C3828` | Scrollbar thumb, warm bronze depth accents |
| `--color-brass` | `#C99E5C` | Primary burnished gold CTA & accent rules |
| `--color-brass-light` | `#D9B477` | Gold button hover state |
| `--color-brass-pale` | `#EAD0A0` | Champagne gold text & icons on dark espresso (`>= 10:1`) |
| `--color-brass-border` | `#A87C3B` | Antique bronze borders/rules on light sand linen |
| `--color-brass-deep` | `#7D5620` | **WCAG AA+ cognac bronze text** on light linen (`>= 5.8:1`) |
| `--color-parchment` | `#FAF6EE` | Primary warm cream linen canvas |
| `--color-parchment-warm` | `#F1E9DC` | Alternating soft sand band tint, badge fills |
| `--color-parchment-divider` | `#E6DAC7` | Card internal hairline dividers |
| `--color-parchment-border` | `#D8C8AF` | Warm sand borders on cards, pills, and inputs |
| `--color-surface` | `#FFFDF8` | Crisp ivory card cores, form inputs, floating nav surface |
| `--color-ink` | `#2B2118` | Primary espresso ink on light surfaces |
| `--color-ink-secondary` | `#4A3A2B` | Secondary warm brown-charcoal copy |
| `--color-ink-muted` | `#635241` | **WCAG AA+ warm taupe muted labels** (`>= 6.1:1`) |
| `--color-placeholder` | `#7A6754` | Accessible warm taupe placeholder text |
| `--color-mint-pale` | `#F2EAE0` | Hero lede copy on dark espresso |
| `--color-mint-soft` | `#E5D9C9` | Secondary copy on dark espresso |
| `--color-mint-muted` | `#D4C3AE` | Muted metadata on dark espresso |
| `--color-mint-dim` | `#C7B39B` | Footer sub-links |
| `--color-whatsapp` / `-hover` | `#C99E5C` / `#D9B477` | Cohesive burnished gold floating WhatsApp quick action |
| `--color-danger` / `-bg` | `#9F2F2D` / `#FDEBEC` | Form validation error states |

> **Rule:** Never use raw Tailwind hex classes (`bg-[#...]`) in TSX components. Reference semantic `@theme` classes (`bg-emerald-deep`, `text-brass-deep`, etc.).

## 4. Typography System
Self-hosted via `@fontsource` (zero external font blocking or CLS):
- **Display / Editorial Serif (`--font-serif`):** `Playfair Display` (400, 500, 600, 700; regular & italic) with tight display tracking (`-0.02em` to `-0.025em`) and `text-balance`.
- **Body / UI Sans (`--font-sans`):** `DM Sans` (400, 500, 600, 700), generous line-height (`1.6–1.72` for body paragraphs).
- **Metadata / Index Numerals (`--font-mono`):** `JetBrains Mono` (400, 500) used strictly for index numbers (`01`–`07`), docket numbering (`01`–`22`), and phone/character counts.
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
- **Practice Docket (`PracticeAreasSection`):** Hairline-ruled expandable legal ledger defaulting to the 6 core Family & matrimonial entries with category filter chips (including counts and `aria-pressed`), live `role="searchbox"` spanning all 22 areas, `aria-live` result count, and one-tap **Prepare enquiry** / **WhatsApp** actions.
- **Gallery & Lightbox:** Curated 6-photo grid expanding to all 28 photographs. Fullscreen modal (`z-[70]`) uses lightweight `200px` thumbnails (`~7 KB` each), horizontal touch/pointer swipe with `onPointerCancel` + axis-lock guard, keyboard arrows/`Escape`, focus trap, and focus restoration.
- **Contact Form:** Preceded by a 3-step Consultation Process strip (`Share enquiry → Confirm timing → Initial discussion`). Client-side only with `sessionStorage` draft persistence, per-field inline validation (`email`, strict Indian/E.164 `mobile`, `min` today on date, `maxLength={800}` + counter), consultation-mode selector (`In-person` / `Phone call` / `Online`), pre-selected matter chip, Draft Preview auto-scroll + popup-blocker recovery, and accessible Copy buttons.
- **FAQ Accordion, Rule 36 Notice & Seal Signature:** Hairline-separated rows with `aria-controls`/`aria-labelledby`, `role="region"`, and `inert` when collapsed. Footer includes an accessible non-blocking **Bar Council of India Rule 36 Notice** dialog, static `© 2026 JP Law Chamber` text, MIT License link, and the circular bronze-and-gold **© GenZLabs** maker seal signature.

## 7. Animation Principles
- **GPU-Safe Only:** Animate `transform` and `opacity` (and targeted property transitions — zero `transition-all`).
- **One Authored Moment:** Pure SVG/CSS neoclassical courthouse arch, fluted pilaster lines, soft ambient lighting, and delicately balanced brass Scales of Justice crest (`ChamberBackdrop.tsx`) — zero WebGL, zero JS animation loop, crisp at every DPR, and positioned cleanly away from mobile headline text.
- **Reduced Motion:** All GSAP timelines/scroll-scrubs wrapped in `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`. Scroll progress bar and smooth scrolling disable cleanly when reduced motion is requested.
- **Restrained Easing:** Custom curve `cubic-bezier(0.32, 0.72, 0, 1)` (`.ease-chamber`) and GSAP `power3.out`. Zero bounce/elastic easing.

## 8. Responsive Behavior
- **Mobile-first (`320px–767px`):** Hero reorders advocate portrait above the headline so visitors immediately see Advocate G. John Prasad; sticky bottom thumb-zone bar (`Call` · `WhatsApp` · `Enquire` · `Directions`) includes `env(safe-area-inset-bottom)` padding; lightbox arrows sit beside the counter instead of overlapping photos.
- **Tablet (`768px–1023px`):** Two-column grids for practice areas and contact; desktop top utility ribbon appears.
- **Desktop (`1024px–2560px`):** Full 12-column editorial split fitting headline, CTAs, PhD highlight, unobstructed 3-tab portrait folio (**Portrait · Courthouse · Chamber**), and minimal bottom hairline rule cleanly above the `1440×900` fold; floating vertical action dock reveals after scrolling past the hero.

## 9. Accessibility Standards (Target: WCAG 2.2 AA)
- Verified `0` `low-contrast` warnings across `1440×900` and `390×844` DOM scans.
- Skip-to-content link targeting `#main-content`.
- Explicit `:focus-visible` outlines tuned for light and dark surfaces (`.surface-dark`).
- `44×44px` target sizing on primary interactive buttons, mobile bar items, arrows, and links.
- Proper `aria-live="polite"` announcements for slide changes, search counts, clipboard copies, pre-selected services, and WhatsApp draft creation.

## 10. Content Guidelines & Restrictions
- Plain, dignified, calm legal language — **never** promise case outcomes, win rates, or fee guarantees.
- Never fabricate email addresses, Bar Council enrolment numbers, aggregate ratings, or fixed closing hours.
- **Rule-36-Safe Display:** On-page client testimonials and superlative quotes are omitted; visitors are directed to the official Google Business Profile via the Location & Official Listing section.

## 11. Maintenance Instructions
- All chamber text, phone numbers, coordinates, practice areas, gallery entries, and FAQs live in a single data module: `src/data/chamberData.ts`.
- All palette and typography tokens live in `src/index.css` under `@theme`.
- Run `npm run build` after any change to type-check and generate the static `dist/` folder for deployment.
