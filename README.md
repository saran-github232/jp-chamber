# JP Law Chamber — Website

Responsive legal information and enquiry website for **JP Law Chamber (Advocate G. John Prasad, PhD in Psychology)** in Pendurthi, Visakhapatnam, Andhra Pradesh.

## 1. Project Structure

```text
john jp chamber/
├── index.html                  # Meta tags, Open Graph, Twitter cards, LegalService JSON-LD
├── package.json                # React 19, Vite, Tailwind CSS v4, GSAP, Phosphor Icons
├── vite.config.ts              # Relative base ('./') & chunk splitting (gsap-vendor, icons-vendor)
├── PRODUCT.md                  # Durable product truth & open confirmation items
├── DESIGN.md                   # Complete design system & token specification
├── AUDIT_REPORT.md             # Technical, accessibility, SEO & BCI Rule 36 compliance audit
├── TEST_REPORT.md              # Real measured verification & browser test results
├── public/
│   ├── favicon.svg             # JP Law Chamber crest mark
│   ├── robots.txt              # Search crawler directives
│   ├── sitemap.xml             # Single-page sitemap
│   └── images/                 # 28 optimized chamber photos + ma-innovex-logo.png (kept untouched)
│       └── thumbs/             # 28 lightweight ~7 KB thumbnails for the lightbox strip
└── src/
    ├── main.tsx                # Self-hosted @fontsource imports & React root
    ├── index.css               # Tailwind v4 @theme tokens, @layer components, motion/focus rules
    ├── App.tsx                 # Main layout shell, skip link, scroll routing
    ├── data/
    │   └── chamberData.ts      # Single source of truth for ALL chamber content & links
    └── components/
        ├── ChamberBrand.tsx    # ChamberCrest & PillButton components
        ├── ChamberBackdrop.tsx # Lightweight SVG/CSS classical arch & Scales crest backdrop
        ├── ScrollProgress.tsx  # 2px GPU-composited reading progress indicator
        ├── Navbar.tsx          # Utility ribbon, ScrollSpy header, accessible mobile drawer
        ├── HeroSection.tsx     # Original editorial hero, 3-tab portrait folio (Portrait/Courthouse/Chamber)
        ├── AboutSection.tsx    # Monograph advocate bio, pull-quote, PhD highlight, 3 pillars
        ├── PracticeAreasSection.tsx # Hairline-ruled expandable legal docket (22 areas) & live search
        ├── ApproachSection.tsx # Calm 3-stage consultation timeline with scroll-scrubbed rule
        ├── GallerySection.tsx  # Curated 6→28 grid + swipeable accessible lightbox
        ├── ListingReviewsSection.tsx # Rule-36-safe official Google listing, gated map embed & Direct Channels
        ├── ContactSection.tsx  # Onboarding strip, copy cards, validated WhatsApp draft form
        ├── FaqFooter.tsx       # Accessible FAQ accordion, footer, Rule 36 dialog & GenZLabs seal signature
        └── QuickActions.tsx    # Desktop post-hero dock & mobile safe-area sticky bar
```

## 2. How to Run Locally

```bash
npm install
npm run dev
```

To create and preview a production static build:

```bash
npm run build
npm run preview
```

## 3. How to Update Lawyer Information

Edit **`src/data/chamberData.ts`**:
- **Name, qualification, address, phone, WhatsApp, Instagram, Maps links, hours note:** update the `CHAMBER` object.
- **Practice areas (22 entries):** edit `PRACTICE_AREAS`. Default tab shows `'Family & matrimonial matters'`.
- **Approach steps:** edit `APPROACH_STEPS`.
- **Client reviews:** edit `REVIEWS` (remove or update once Advocate G. John Prasad completes BCI Rule 36 approval).
- **FAQs:** edit `FAQS`.
- **Structured data:** update the `<script type="application/ld+json">` block and canonical/OG URLs in `index.html` (plus `public/robots.txt` and `public/sitemap.xml`) once the final custom domain is live.

## 4. How to Replace Images

1. Save optimized JPEG/WebP images (`<= 1400px` wide) into `public/images/`.
2. Save matching lightweight thumbnail copies (`~200px` wide) into `public/images/thumbs/`.
3. Update `HERO_SLIDES` and/or `GALLERY_ITEMS` in `src/data/chamberData.ts` with descriptive `alt` text and per-image CSS `objectPosition` coordinates (e.g. `'50% 22%'`, `'38% 58%'`, `'50% 48%'`) so human faces and interactions stay cleanly framed inside `aspect-[3/2]` tiles.
4. Replace `public/images/advocate-john-prasad.jpg` if you obtain a higher-resolution source portrait (`>= 820px` wide).

## 5. How to Modify Contact Details

Update `phoneDisplay`, `phoneHref`, `whatsappNumber`, `whatsappDefaultUrl`, `instagramHandle`, `instagramUrl`, `googleMapsUrl`, and `googleDirectionsUrl` in `src/data/chamberData.ts`. Also update `"telephone"` inside `index.html`'s JSON-LD block.

## 6. How to Update Colors and Typography

The site uses a cohesive **Warm Espresso Bronze (`#241A12`), Burnished Gold (`#C99E5C` / `#EAD0A0`), and Sand Linen (`#FAF6EE` / `#F1E9DC`)** luxury palette defined in the `@theme` block inside **`src/index.css`**. All components reference semantic token classes, so updating a token updates the entire site automatically.
- Keep `Playfair Display`, `DM Sans`, and `JetBrains Mono` imports synchronized in `src/main.tsx`.
- Verify any new color pair maintains at least **4.5:1** contrast for normal text (`3:1` for large text).

## 7. Contact Form Integration

- **Current behavior:** Zero-backend, privacy-first **WhatsApp draft handoff**. After full client-side validation (name, Indian/E.164 phone, optional email format, service, future-only date, `<= 800` char summary, and acknowledgement box), it prepares a pre-filled `https://wa.me/919966542448?text=...` URL, displays a **Draft Preview** box with a **Copy draft** fallback, and opens WhatsApp for the visitor to review and tap **Send** manually.
- Non-sensitive form inputs persist in `sessionStorage` (tab-scoped, cleared on reset) and are never sent to any server.
- To connect a future email/CRM backend (e.g., Formspree or custom API), replace the `window.open(waUrl, ...)` handler in `src/components/ContactSection.tsx` with a real fetch call and explicit server error handling.

## 8. Deploy to GitHub Pages (Live Client Preview)

The repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml` and uses `base: './'` in `vite.config.ts` so all built assets, fonts, images, and lazy chunks resolve correctly under the `/jp-chamber/` subpath (avoiding the white screen caused by serving unbuilt `/src/main.tsx` or root-absolute paths).

1. Open **GitHub → Repository Settings → Pages** (`https://github.com/saran-github232/jp-chamber/settings/pages`).
2. Under **Build and deployment → Source**, choose **GitHub Actions** (**critical:** if left on *Deploy from a branch → `main`*, GitHub's branch deploy serves raw `src="/src/main.tsx"` and causes a blank page with `404` images).
3. Push to `main` (or trigger **Actions → Deploy to GitHub Pages → Run workflow**).
4. Once green, the site is live at:
   `https://saran-github232.github.io/jp-chamber/`
5. On mobile, make sure **"Desktop site"** is unchecked in Chrome and hard-refresh (or open in Incognito) if your browser cached an earlier blank build.

## 9. How to Upload to Hostinger (`public_html`)

1. Run `npm run build` locally to generate the static `dist/` folder.
2. Log in to **Hostinger hPanel → Websites → File Manager**.
3. Open `public_html/` (back up any existing files first).
4. Upload the **contents** of `dist/` (not the `dist` folder itself) directly into `public_html/`:
   - `index.html`
   - `favicon.svg`
   - `.nojekyll` (optional on Hostinger, used by GitHub Pages)
   - `robots.txt`
   - `sitemap.xml`
   - `assets/`
   - `images/`
5. Ensure HTTPS/SSL is enabled in Hostinger, then update `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, `robots.txt`, and `sitemap.xml` to your final live domain and rebuild.
6. Optional recommended `.htaccess` security headers inside `public_html/`:
   ```apache
   <IfModule mod_headers.c>
     Header always set X-Content-Type-Options "nosniff"
     Header always set X-Frame-Options "SAMEORIGIN"
     Header always set Referrer-Policy "strict-origin-when-cross-origin"
     Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
     Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
   </IfModule>
   ```
7. Test the live URL on both mobile and desktop (`/` loads cleanly; anchors `#about`, `#services`, `#contact` work smoothly).

## 10. Security Hardening Summary

- **Zero backend / zero stored PII:** Enquiry drafts stay strictly in `sessionStorage` (tab-scoped, type-validated on read) and open WhatsApp manually via `https://wa.me/`.
- **Strict Content Security Policy & Referrer Policy:** Configured via `<meta>` tags in `index.html` (`script-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self' https://wa.me`, `frame-src https://www.openstreetmap.org`).
- **Sandboxed Map Embed:** OpenStreetMap `<iframe>` uses `sandbox="allow-scripts allow-same-origin allow-popups"` and `referrerPolicy="no-referrer-when-downgrade"`.
- **Safe External Links & Clean Dependencies:** All `target="_blank"` links use `rel="noopener noreferrer"`; `0` dangerous DOM sinks (`dangerouslySetInnerHTML`/`innerHTML`/`eval`); `npm audit` reports **`0` vulnerabilities**.
- **Lightweight Mobile-First Rendering:** Replaced the heavy Three.js/WebGL vendor bundle (`~536 KB`) with a pure SVG/CSS classical architectural arch and Scales crest backdrop (`ChamberBackdrop.tsx`) — zero WebGL context loss, instant mobile load, unobstructed sharp hero portrait card with captions & controls cleanly outside the image, larger mobile typography, `16px` mobile form inputs (preventing iOS Safari auto-zoom), `100dvh` drawers/lightbox, and `overflow-x-clip` across `320px–1440px+` viewports.

## 11. Maintenance Checklist

- Confirm daily consultation hours, official email address, and Bar Council enrolment details with Advocate G. John Prasad and update `src/data/chamberData.ts`.
- Complete Advocate G. John Prasad's formal review of public Google review excerpts and gallery permissions under **Bar Council of India Rule 36**.
- Periodically run `npm audit` and `npm run build` before publishing updates.
- Do not add fabricated ratings, win rates, or legal advice statements.

## 12. License & Signature

This project is licensed under the [MIT License](./LICENSE) — Copyright (c) 2026 `saran-github232` — JP Law Chamber (Advocate G. John Prasad), `https://saran-github232.github.io/jp-chamber/`.

Designed and developed by **© GenZLabs** (circular bronze-and-gold seal signature displayed in the footer; replace the inline SVG emblem in `src/components/FaqFooter.tsx` whenever you supply a custom seal graphic).

> **Note:** Website content, photographs, and legal particulars remain subject to the chamber's permissions and **Bar Council of India Rule 36** notice.
