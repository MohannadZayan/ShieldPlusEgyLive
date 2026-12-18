# ShieldPlusEGY

Customer-facing bilingual (English / Egyptian Arabic) lead-generation website for
**ShieldPlusEGY**, a paint protection film and detailing studio in Cairo.

**Live:** [shieldplusegy.com](https://shieldplusegy.com)

---

## What the site does

- Shows seven paint protection films with published prices, warranties and specs
- Presents Eagle CM8060+ thermal insulation and Shield Pro window tint (first 10-year
  warranty tint in the Middle East)
- Covers graphene protection, polishing and washing services
- Sends appointment/quote requests straight to WhatsApp — no backend, no database
- Serves both English (LTR) and Arabic/RTL from the same build

## Tech stack

| Layer | Tool |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens) |
| Fonts | Oswald + Inter (Latin), Cairo (Arabic) via `next/font` |
| Deployment | Static export → GitHub Pages via Actions |

## Project structure

```
src/
  app/[locale]/          Pages (home, ppf, thermal-insulation, graphene, polishing, washing, contact)
  components/            Presentational + 3 client components (Header, FilmComparison, AppointmentForm)
  lib/
    business.ts          Contact details — single source of truth
    catalog.ts           Products & prices — single source of truth
    i18n.ts              All UI copy, both languages
    whatsapp.ts          Deep-link builders
    routes.ts            Site map (drives nav, footer, sitemap)
public/media/            Client's own photos, videos and brand logos
```

## Data sources of truth

| What | File |
|---|---|
| Phone numbers, addresses, socials | `src/lib/business.ts` |
| Film prices, warranties, specs | `src/lib/catalog.ts` |
| Thermal / window tint products | `src/lib/catalog.ts` (`THERMAL`, `WINDOW_TINT`) |
| Graphene, polishing, washing | `src/lib/catalog.ts` |
| All UI text (both languages) | `src/lib/i18n.ts` |

## Current product catalog

### Paint protection films (7)

| Film | Price | Warranty |
|---|---|---|
| Pro Tech — 5 Year | 32,000 EGP | 5 years |
| Pro Tech — 7 Year | 40,000 EGP | 7 years |
| Royal | 50,000 EGP | 10 years |
| Shield Pro — Prime | 55,000 EGP | 10 years |
| Pro Tech — 10 Year | 60,000 EGP | 10 years |
| Shield Pro — Ultra | 100,000 EGP | 10 years |
| Hexis — Original French | 120,000 EGP | 10 years |

### Window tint

| Product | Price | Warranty |
|---|---|---|
| Eagle CM8060+ | 8,000 EGP | 5 years |
| Shield Pro | 12,000 EGP | 10 years |

### Other services

| Service | Price |
|---|---|
| Adams Graphene Advance | Quote only |
| Polishing | 2,500 EGP |
| Wash + Graphene Wax | 400 EGP |
| Wash without wax | 300 EGP |

## How to run

```bash
npm install
npm run dev          # http://localhost:3000
```

## How to build

```bash
npm run build        # static export into out/
npm run lint         # must be clean before deploy
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml` which lints, builds,
sanity-checks and publishes to GitHub Pages.

**Important:**
- `NEXT_PUBLIC_BASE_PATH` must be empty (site is at domain root)
- `NEXT_PUBLIC_SITE_URL` = `https://shieldplusegy.com`
- Do NOT delete `public/.nojekyll` (prevents Jekyll from eating `_next/`)
- Use `asset()` from `src/lib/asset.ts` for any `<video src>`, `poster`, or raw
  `<img src>` pointing to `public/` files

## Common update tasks

| Task | Where to change |
|---|---|
| Change a film price | `FILMS[].priceEGP` in `catalog.ts` |
| Change a warranty | `FILMS[].warrantyYears` in `catalog.ts` |
| Add a new film | Append to `FILMS` in `catalog.ts` — cards, comparison, form and JSON-LD update automatically |
| Add a film brand logo | Save to `public/media/brand-*.png`, set `FILMS[].image` path |
| Change window tint price | `WINDOW_TINT.priceEGP` in `catalog.ts` |
| Change any UI text | `src/lib/i18n.ts` — both `en` and `ar` keys |
| Add a new page | Add to `ROUTES` in `lib/routes.ts` — nav, footer and sitemap follow |
| Update contact details | `src/lib/business.ts` |

## Content rules

- **No invented content.** No fake reviews, star ratings, certifications, awards,
  customer counts, opening hours or technical specs the client hasn't supplied.
- **The `null` rule:** A field the client never supplied stays `null` and renders as
  an em dash (—). Never fill it with a guess.
- **No backend.** Everything goes through WhatsApp deep links. No API routes, no
  database, no server-side form handling.

## Branches

- **Dokki** — 16 Tehran St., off Mossadak St., Dokki, Giza
- **Nasr City** — Shinzo Abe Axis, opposite the Jetour dealership, Nasr City, Cairo
- WhatsApp: +20 115 090 4009

## Still outstanding from the client

- Opening hours for both branches
- Shield Pro Prime / Ultra / Pro Tech 10 Year film thickness
- Whether Shield Pro carries an anti-yellowing warranty
- A price for Adams Graphene Advance
- Exact Google Maps pin for the Dokki branch
- Confirmation that +20 128 122 0433 is voice-only or also WhatsApp
- Google Search Console submission (sitemap not yet submitted)

## Full project guide

See [CLAUDE.md](CLAUDE.md) for the complete project guide including design system
tokens, deployment traps, media inventory and detailed content integrity rules.
