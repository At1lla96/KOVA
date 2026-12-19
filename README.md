# KOVA — D2C Mechanical Keyboards & Desk Instruments

**Live Demo (GitHub Pages):** https://at1lla96.github.io/KOVA/

Independent portfolio storefront for **KOVA**, a fictional CNC mechanical keyboard and minimalist desk-hardware studio. Built with Next.js App Router, TypeScript, Tailwind CSS v4, a custom 9-layer **Blender 4.5** GLB model rendered in plain `three.js`, synthesized **Web Audio** acoustics, and 12 art-directed studio WebP images.

> **Demo storefront.** KOVA Instruments S.R.L., prices, reviews, promo codes (`WELCOME10`, `DESK15`), and checkout are simulated for demonstration. No real payment is processed and no personal data leaves your browser.

## Screenshots

| Interactive 3D Hero (`KOVA-65`) | Catalog & Filters (`/shop`) |
| --- | --- |
| ![KOVA 3D Hero](docs/screenshots/home-hero.png) | ![KOVA Shop Catalog](docs/screenshots/shop.png) |

| Product Detail (`/product/kova-65`) | Romanian & EU Legal Terms (`/legal/terms`) |
| --- | --- |
| ![KOVA-65 Product Page](docs/screenshots/product-kova-65.png) | ![KOVA Terms & Conditions](docs/screenshots/legal-terms.png) |

## Key Features

- **Dynamic 3D Hero Showcase:** Interactive **KOVA-65** GLB model with live finish switching (*Obsidian*, *Raw Silver*, *Signal Copper*), smooth ambient stage tinting, 360° mouse drag-orbit with inertia, dual-legend Cherry keycaps (`flipY = false`), real shine-through `emissiveMap` backlighting (`LED ON / OFF`), and instant static WebP fallback.
- **9-Layer Exploded 3D Anatomy (`#craft-3d`):** Scroll-directed camera cues, staggered layer separation (Cherry PBT keycaps + 40-flute brass encoder, CNC top frame with brass inlays & status LEDs, MX switches with cross stems & stabilizers, perforated PC plate, Poron foam, IXPE pad, hot-swap PCB with south-facing LEDs, case foam & silicone dampener, hollow CNC base + brass weight + silicone feet), **Blueprint wireframe mode**, and **Hold-to-Actuate** progress ring with Web Audio mechanical clicks.
- **Synthesized Web Audio Acoustics:** Zero audio files — generates keystroke thock, filtered noise transients, upstroke clack, and brass encoder detents directly in the browser.
- **Full Bilingual E-Commerce Flow (`RO / EN`, `RON`):**
  - Homepage, `/shop` (URL-synced search, category, finish, switch, price & stock filters + custom sort popover + mobile filter drawer), `/product/[slug]` (dynamic variant pricing & gallery), slide-over **Cart Drawer** (`localStorage`, free-shipping bar, `WELCOME10` & `DESK15`), simulated Romanian **`/checkout`** (42 counties/Bucharest, 6-digit postal validation, demo order ID), `/story`, and `/legal/*`.
- **Light & Dark Theme:** Persistent toggle (`localStorage`: `kova-theme-v1`) tuned across all pages, drawers, and legal routes.
- **Privacy, Legal & Security Hardening:**
  - Self-hosted variable `.woff2` fonts (`public/fonts/` — zero Google Fonts requests).
  - Zero tracking cookies by default; optional consent-gated analytics (`NEXT_PUBLIC_CLARITY_ID`, validated against a strict allowlist, honors GPC/DNT, masks PII fields via `data-clarity-mask="true"`).
  - Hardened security headers in `next.config.ts` (production CSP without `'unsafe-eval'` + `upgrade-insecure-requests`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control: off`, `poweredByHeader: false`, `productionBrowserSourceMaps: false`), RFC 9116 `public/.well-known/security.txt`, strict `localStorage` schema sanitization, and bounded input validation.
  - Romanian & EU compliance pages: `/legal/terms` (full ANPC-aligned T&C, OUG 34/2014 14-day withdrawal, OUG 140/2021 2-year warranty, Legea 365/2002 company details & VAT, copyright, liability, governing law), `/legal/privacy` (GDPR + ANSPDCP supervisory authority + explicit pre-submission consent in checkout), `/legal/cookies`, `/legal/accessibility` (EAA / WCAG 2.1 AA), official **ANPC SAL** (`reclamatiisal.anpc.ro`) and **EU ADR** links (discontinued EU ODR/SOL removed per Regulation (EU) 2024/3228).

## Commands

```powershell
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build (21 static routes)
npm run start      # serve production build on :3000
```

### Optional Asset Scripts

Rebuild the 9-layer Blender 4.5 keyboard model (`public/models/kova-65.glb` is committed):

```powershell
"C:\Program Files\Blender Foundation\Blender 4.5\blender.exe" -b --python tools/build-keyboard.py
```

Re-download self-hosted `.woff2` fonts into `public/fonts/`:

```powershell
node scripts/fetch-fonts.mjs
```

## Environment Variables

See `.env.example`. No secrets live in this repository.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_CLARITY_ID` | No | Optional Microsoft Clarity project ID. Empty by default (zero trackers, no cookie banner). |

## Structure

```text
public/
  fonts/          # Self-hosted .woff2 (latin + latin-ext)
  images/         # 12 studio WebP photos (0 EXIF metadata)
  models/         # kova-65.glb (generated by tools/build-keyboard.py)
src/
  app/            # Next.js App Router pages (/, /shop, /product/[slug], /checkout, /story, /legal/[slug])
  components/     # 3D views, layout shell, home sections, shop/PDP, cart drawer, checkout, UI
  context/        # CartContext, LocaleContext (RO/EN), ThemeContext (light/dark)
  data/           # Bilingual product catalog, collections, reviews, i18n, Romanian counties
  hooks/          # useFocusTrap, useReducedMotionSafe
  lib/            # Pricing, filters, validation, consent/analytics, motion tokens
  three/          # Plain three.js engine, GLB loader, dual-legend atlas, studio rig, Web Audio
tools/
  build-keyboard.py
scripts/
  convert-images.mjs
  fetch-fonts.mjs
```

## Production Note

HTTPS / HSTS should be enforced at the deployment host / reverse proxy layer. Replace demo company details in `src/data/i18n.ts` and `src/app/legal/[slug]/page.tsx` before any real commercial launch.
