# JP Law Chamber — Official Website

A responsive, editorial-grade legal information and direct enquiry website for **JP Law Chamber — Advocate G. John Prasad (`PhD in Psychology`)**, located in Pendurthi, Visakhapatnam, Andhra Pradesh.

Built with **React 19**, **Vite 8**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, and self-hosted **Playfair Display / DM Sans / JetBrains Mono** typography. Configured out-of-the-box for **Vercel** (primary deployment), with zero-change fallback support for **GitHub Pages** and **Hostinger (`public_html`)**.

---

## 1. Architecture

```text
                       ┌──────────────────────────────────────────┐
                       │         Visitor Browser / Mobile         │
                       │   (320px → 1920px+ · Reduced Motion OK)  │
                       └────────────────────┬─────────────────────┘
                                            │ HTTPS
                                            ▼
                       ┌──────────────────────────────────────────┐
                       │          Vercel Edge Network             │
                       │  • vercel.json SPA rewrites & cleanUrls  │
                       │  • HTTP Security Headers (CSP / HSTS)    │
                       │  • Immutable /assets/* CDN caching       │
                       └────────────────────┬─────────────────────┘
                                            │
                                            ▼
┌───────────────────────────────────────────────────────────────────────────┐
│                Static React 19 + Vite 8 SPA (`dist/`)                     │
│                                                                           │
│  index.html (SEO + JSON-LD + CSP)                                         │
│    └── src/main.tsx (self-hosted @fontsource fonts + CSS)                 │
│          └── src/App.tsx (skip link, ScrollProgress, anchor router)       │
│                ├── Navbar          (ScrollSpy + 100dvh mobile drawer)     │
│                ├── HeroSection     (3-tab folio + GSAP scroll depth)      │
│                ├── AboutSection    (monograph bio, pull-quote, PhD card)  │
│                ├── PracticeAreas   (hairline docket · 22 matters/search)  │
│                ├── ApproachSection (3-stage timeline + scrubbed rule)     │
│                ├── GallerySection  (6→28 grid + swipeable lightbox)       │
│                ├── ListingReviews  (Rule-36-safe listing + OSM iframe)    │
│                ├── ContactSection  (validation + sessionStorage draft)    │
│                ├── FaqFooter       (FAQ + Rule 36 modal + © GenZLabs seal)│
│                └── QuickActions    (desktop dock + mobile safe-area bar)  │
│                                                                           │
│  Single Source of Truth:  src/data/chamberData.ts  ◄── .env / VITE_*      │
│  Design Tokens:           src/index.css (@theme espresso / gold / linen)  │
└──────────────┬────────────────────────┬────────────────────────┬──────────┘
               │                        │                        │
               ▼                        ▼                        ▼
      WhatsApp (`wa.me`)         Phone (`tel:`)      OpenStreetMap / Google Maps
   (manual user Send only)     (direct click-call)     (sandboxed embed + dir link)
```

- **Zero backend / zero database:** No visitor PII is transmitted to or stored on any server. Enquiry drafts live strictly in tab-scoped `sessionStorage` and open WhatsApp for the user to review and tap **Send** manually.
- **Smart multi-host asset base (`vite.config.ts`):** Uses `base: '/'` automatically on Vercel (`VERCEL=1`) so clean URLs and SPA rewrites always resolve cleanly, and `base: './'` on subpath static hosts like GitHub Pages (`/jp-chamber/`) or Hostinger.
- **Zero WebGL / lightweight assets:** Pure atmospheric CSS lighting + restrained GSAP ScrollTrigger depth choreography (zero Three.js, zero wireframe SVGs), optimized JPEG gallery (`4.2 MB` total) + `28` lightweight thumbnails (`~7 KB` each).

---

## 2. How This Website Works

1. **Instant Paint & Typography:** `src/main.tsx` loads self-hosted `@fontsource` fonts (zero external font blocking or layout shift). Hero copy renders visible from frame `0` so mobile browsers never stall on a blank screen.
2. **Design Tokens & Theme (`src/index.css`):** Warm **Espresso Bronze (`#241A12`)**, **Burnished Gold (`#C99E5C` / `#EAD0A0`)**, and **Sand Linen (`#FAF6EE` / `#F1E9DC`)** live in Tailwind v4's `@theme` block. Every component reads semantic classes only.
3. **Central Data & Env Config (`src/data/chamberData.ts`):** All verified chamber details, `VITE_*` environment overrides (with safe HTTPS validation and built-in defaults), 22 practice docket entries, per-image `objectPosition` face-safe focal framing, and FAQs live in one module.
4. **Interactive Practice Docket:** Defaults to the 6 core *Family & matrimonial* entries with expandable scope notes, live `role="searchbox"` across all 22 areas, `aria-live` result counts, and one-tap **Prepare enquiry** pre-fill straight into the contact form (or direct WhatsApp link).
5. **Curated Photo Gallery & Lightbox:** Opens with a balanced 6-photo `aspect-[3/2]` showcase (tuned per image so human faces and interactions are never cropped), expanding to all 28 photographs. Clicking any frame launches a focus-trapped fullscreen lightbox with pointer/touch swipe (`onPointerCancel` + axis-lock), keyboard arrows, `Escape` close, and `~7 KB` thumbnails.
6. **Privacy-First WhatsApp Draft Form:** Validates name, Indian/E.164 mobile number (rejecting repeated digits), optional email format, selected matter, future-only date, `<= 800` character summary, and acknowledgement box. Saves draft locally in `sessionStorage`, opens `https://wa.me/...`, and renders a **Draft Preview** with a **Copy draft** fallback for popup-blocking in-app browsers.
7. **Rule 36 Compliance & Accessibility:** Omits on-page client testimonials/superlative quotes (linking visitors directly to Google's official listing), provides an accessible **Bar Council of India Rule 36 Notice** modal in the footer, enforces `44×44px` touch targets, `16px` mobile inputs (preventing iOS auto-zoom), skip link, `inert` hidden panels, and full `prefers-reduced-motion` guards.

---

## 3. Project Structure

```text
john jp chamber/
├── vercel.json                 # Vercel config: framework, SPA rewrite, security & cache headers
├── .env.example                # Documented public VITE_* environment variable template
├── .gitignore                  # Ignores node_modules, dist, .env*, .vercel
├── .github/workflows/deploy.yml# Optional GitHub Pages automated Actions workflow
├── vite.config.ts              # Auto base ('/' on Vercel, './' elsewhere) & chunk splitting
├── package.json                # React 19, Vite 8, Tailwind v4, GSAP, Phosphor Icons (Node >= 22)
├── index.html                  # SEO meta tags, Open Graph, Twitter cards, JSON-LD & CSP
├── LICENSE                     # MIT License (Copyright 2026 saran-github232 — JP Law Chamber)
├── PRODUCT.md                  # Product truth, verified facts & pending advocate approvals
├── DESIGN.md                   # Complete design system, tokens & component spec
├── AUDIT_REPORT.md             # Technical, accessibility, SEO & BCI Rule 36 compliance audit
├── TEST_REPORT.md              # Real measured build & multi-viewport browser QA results
├── public/
│   ├── favicon.svg             # JP Law Chamber espresso & gold crest icon
│   ├── .nojekyll               # Disables Jekyll on GitHub Pages
│   ├── robots.txt              # Crawler directives
│   ├── sitemap.xml             # Single-page XML sitemap
│   └── images/                 # 28 optimized chamber photos + untouched ma-innovex-logo.png
│       └── thumbs/             # 28 lightweight ~7 KB thumbnails for the lightbox strip
└── src/
    ├── vite-env.d.ts           # Typed ImportMetaEnv declarations for VITE_* variables
    ├── main.tsx                # Self-hosted @fontsource imports & React root
    ├── index.css               # Tailwind v4 @theme palette, @layer components & motion rules
    ├── App.tsx                 # Layout shell, skip link, scroll routing & selected-matter state
    ├── data/
    │   └── chamberData.ts      # Single source of truth (env-aware CHAMBER, docket, gallery, FAQs)
    └── components/
        ├── ChamberBrand.tsx    # ChamberCrest & PillButton components
        ├── ScrollProgress.tsx  # 2px GPU-composited reading progress indicator
        ├── Navbar.tsx          # Utility ribbon, ScrollSpy header & 100dvh mobile drawer
        ├── HeroSection.tsx     # Original hero, 3-tab portrait folio & GSAP ScrollTrigger depth
        ├── AboutSection.tsx    # Monograph advocate bio, pull-quote, PhD card & 3 pillars
        ├── PracticeAreasSection.tsx # Hairline-ruled expandable docket (22 areas) & search
        ├── ApproachSection.tsx # Calm 3-stage consultation timeline with scrubbed rule
        ├── GallerySection.tsx  # Curated 6→28 aspect-[3/2] grid & swipeable lightbox
        ├── ListingReviewsSection.tsx # Rule-36-safe Google listing, sandboxed map & Direct Channels
        ├── ContactSection.tsx  # Onboarding strip, copy cards & validated WhatsApp draft form
        ├── FaqFooter.tsx       # FAQ accordion, static © 2026, Rule 36 modal & © GenZLabs seal
        └── QuickActions.tsx    # Desktop post-hero dock & mobile safe-area sticky bar
```

---

## 4. Installation & Local Development

**Prerequisites:** Node.js **`>= 22.0.0`** (Node.js 22 or 26 LTS recommended) and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/saran-github232/jp-chamber.git
cd jp-chamber

# 2. Install dependencies cleanly
npm ci

# 3. (Optional) Copy environment template for local overrides
cp .env.example .env.local

# 4. Start the local Vite dev server (http://localhost:5173)
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build      # Runs `tsc -b && vite build` → outputs `dist/`
npm run preview    # Serves the built `dist/` folder locally
```

To simulate the exact **Vercel build mode** locally (`base: '/'`):

```bash
# PowerShell
$env:VERCEL='1'; npm run build

# macOS / Linux
VERCEL=1 npm run build
```

---

## 5. Environment Variables (`.env`)

Copy [`.env.example`](./.env.example) to `.env.local` (never commit `.env` or `.env.local`). On Vercel, set any overrides under **Project Settings → Environment Variables**.

> **Security Note:** Every variable prefixed with `VITE_` is embedded into the public browser bundle. **Never** store private API keys, tokens, or passwords in `VITE_*` variables.

| Variable | Optional | Default (if unset) | Purpose |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Yes | `https://saran-github232.github.io/jp-chamber/` | Canonical live site URL |
| `VITE_CHAMBER_PHONE` | Yes | `+91 99665 42448` | Display phone number |
| `VITE_CHAMBER_PHONE_E164` | Yes | `+919966542448` | `tel:` dialer number |
| `VITE_CHAMBER_WHATSAPP_NUMBER` | Yes | `919966542448` | Digits-only `wa.me/` target |
| `VITE_CHAMBER_INSTAGRAM_HANDLE` | Yes | `@_johnprasad_` | Display social handle |
| `VITE_CHAMBER_INSTAGRAM_URL` | Yes | `https://www.instagram.com/_johnprasad_/` | Strictly validated `https://` profile URL |
| `VITE_CHAMBER_EMAIL` | Yes | *(empty)* | Optional official email once confirmed |
| `VITE_BASE_PATH` | Yes | `/` on Vercel, `./` elsewhere | Manual Vite `base` override |

All variables are strictly typed in [`src/vite-env.d.ts`](./src/vite-env.d.ts). The website builds and runs completely cleanly even with zero environment variables configured.

---

## 6. Deploying on Vercel (Primary)

This repository includes [`vercel.json`](./vercel.json) with full SPA rewrites, clean URLs, long-term immutable caching for `/assets/*`, `stale-while-revalidate` caching for `/images/*`, and strict HTTP security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

### Steps
1. Open **Vercel Dashboard → Add New Project → Import Git Repository** and select `saran-github232/jp-chamber` (or push to `main` if already connected).
2. Confirm settings (auto-detected from `vercel.json` & `package.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `22.x` or `26.x LTS` *(Node 20 was deprecated on Vercel on Oct 1, 2026)*
3. *(Optional)* Add `VITE_*` variables from `.env.example` under **Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically sets `VERCEL=1`, enabling `base: '/'` in `vite.config.ts`.
5. **After connecting your final custom/Vercel domain:** update `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` in `index.html`, plus `public/robots.txt` and `public/sitemap.xml`, to match the exact production HTTPS URL, and redeploy.

*(Note: For future dynamic configs requiring TypeScript logic, Vercel recommends migrating `vercel.json` to `vercel.ts` with `@vercel/config`. For this pure static site, zero-dependency `vercel.json` is ideal.)*

---

## 7. Alternative Hosting (GitHub Pages & Hostinger)

### GitHub Pages
- Workflow included at `.github/workflows/deploy.yml` (runs with `base: './'` automatically since `VERCEL` is unset).
- In **GitHub → Repository Settings → Pages → Source**, select **GitHub Actions** (do *not* deploy from the raw `main` branch, or GitHub will serve uncompiled `src="/src/main.tsx"` and `404` images).

### Hostinger (`public_html`)
1. Run `npm run build` locally (without `VERCEL=1`, so `base: './'` is used).
2. Upload the **contents** of `dist/` (`index.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `assets/`, `images/`) directly into `public_html/`.
3. Enable HTTPS/SSL and mirror the security headers from `vercel.json` in `public_html/.htaccess`.

---

## 8. Customization & Maintenance

- **Lawyer info, contact details, docket (22 areas) & FAQs:** Edit `src/data/chamberData.ts` (or override public contact fields via `.env` on Vercel).
- **Replace photos & keep faces cleanly framed:** Place optimized images (`<= 1400px` wide) in `public/images/`, matching `~200px` thumbnails in `public/images/thumbs/`, and tune each entry's CSS `objectPosition` coordinate (e.g. `'50% 22%'`, `'38% 58%'`, `'50% 48%'`) in `HERO_SLIDES` / `GALLERY_ITEMS`.
- **Colors & typography:** Edit the `@theme` block in `src/index.css` (maintain `>= 4.5:1` contrast for normal text). Keep `@fontsource` imports synced in `src/main.tsx`.
- **Footer maker seal (`© GenZLabs`):** Replace the inline circular SVG emblem inside `src/components/FaqFooter.tsx` whenever you provide a custom seal graphic.
- **Compliance review:** Complete Advocate G. John Prasad's confirmation of Bar Council enrolment particulars, daily consultation hours, official email address, Instagram account ownership, and third-party photo permissions before final public launch.
- **Routine check:** Run `npm audit` and `npm run build` before major updates.

---

## 9. Security & Quality Summary

- **HTTP & Meta CSP:** Configured identically in both `vercel.json` (real HTTP headers) and `index.html` (`<meta>` fallback for static hosts).
- **Sandboxed Map Embed:** OpenStreetMap `<iframe>` uses `sandbox="allow-scripts allow-same-origin allow-popups"` and `referrerPolicy="no-referrer-when-downgrade"`.
- **Safe Links & Zero DOM Sinks:** All `target="_blank"` links enforce `rel="noopener noreferrer"`; `0` `dangerouslySetInnerHTML`/`innerHTML`/`eval`; `npm audit` reports **`0` vulnerabilities**.
- **Verified Multi-Viewport Quality & Full-Frame Portraits:** Uses an `aspect-square` hero portrait folio on mobile and desktop matching the natural `1:1` source photo so Advocate G. John Prasad's face, collar bands, and robe remain completely uncropped, alongside per-image `objectPosition` tuning across the `6→28` gallery. Tested in headless Chromium across `320×640`, `390×844`, `768×1024`, `1440×900`, and `1920×1080` with `0` console/page/network errors (see [`TEST_REPORT.md`](./TEST_REPORT.md)).

---

## 10. License

This project is licensed under the [MIT License](./LICENSE) — Copyright (c) 2026 `saran-github232` — JP Law Chamber (Advocate G. John Prasad).

Designed and developed by **© GenZLabs**.

> **Legal Notice:** Website content, photographs, and legal particulars remain subject to chamber permissions and **Bar Council of India Rule 36**. Content is general information only and does not constitute legal advice or establish an advocate-client relationship.
