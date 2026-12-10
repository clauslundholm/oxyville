# Oxyville — The Imagined City

A redesign of [oxyville.net](https://oxyville.net), built with Next.js (App Router) and
Tailwind CSS v4. Oxyville is a 360° sonic and architectural proposal by Jean-Michel Jarre.

## Stack

- Next.js 16 (App Router, Turbopack, static export-friendly — all routes prerender)
- React 19 + TypeScript
- Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- [`geist`](https://vercel.com/font) — self-hosted, no Google Fonts request at build time

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Design system

All tokens live in the `@theme` block of `src/app/globals.css`. The palette is derived
from the original site's theme colour, `#313131` (`--color-ink-600`):

| Token | Value | Use |
| --- | --- | --- |
| `ink-950` | `#0e0e0e` | Immersive/base surface |
| `ink-900` | `#181818` | Section surface |
| `ink-850` | `#242424` | Alternating section surface |
| `ink-800` | `#232323` | Panels |
| `ink-600` | `#313131` | Brand base — borders, controls |
| `haze` / `mist` / `chalk` | greys | Body copy hierarchy |
| `signal` | `#ffffff` | Headings, primary type |

Helper classes: `.label` (mono, letterspaced eyebrow), `.rule` (fading hairline),
`.reveal` (scroll-in transition, driven by `components/reveal.tsx`).

## Structure

```
src/
  app/
    page.tsx                     Home — hero, manifesto, 360°/140° premise, invitation
    about/page.tsx               The Imagined City — full proposal text + atmospheres
    imagine-your-city-now/       Submissions-closed state
    layout.tsx                   Fonts, metadata, header/footer, skip link
    globals.css                  Tailwind v4 theme + utilities
  components/
    sonic-field.tsx              Canvas field of emanating rings (the signature motif)
    atmosphere-scale.tsx         Interactive anechoic ↔ cathedral control
    field-diagram.tsx            360° hearing vs 140° sight SVG
    reveal.tsx                   IntersectionObserver reveal wrapper
    site-header.tsx / site-footer.tsx / wordmark.tsx
  lib/nav.ts                     Navigation + credits (single source of truth)
```

## Assets to swap in

Two things are still pointed at the live WordPress site and should be localised
into `public/` before launch:

- `src/app/about/page.tsx` — the Jean-Michel Jarre portrait
  (`JM-Jarre-©F_Rousseau_EDDA.webp`). Once local, drop the `unoptimized` prop and
  the `remotePatterns` entry in `next.config.ts`.
- `src/components/wordmark.tsx` — currently a typographic lockup. Drop the official
  `oxyville_logo_white_filled.svg` into `public/` and swap the component body.

Also add `public/favicon.ico` / `icon.png` and an Open Graph image.

## Motion & accessibility

- Every animation (canvas field, drift, breathe, scroll reveals) is disabled under
  `prefers-reduced-motion: reduce`; the canvas renders a single static frame.
- Skip-to-content link, visible focus rings, `aria-current` on the active nav item,
  and a labelled range input on the atmosphere control.

## Credits

Created by Jean-Michel Jarre · Creative Direction Claus Lundholm ·
Sound system [Space by Coda](https://space.codaaudio.com) · ©2025 EDDA / Jean-Michel Jarre
# oxyville
