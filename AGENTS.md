<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Styling & stack (ALWAYS follow)

- Fonts (via `next/font/google` in `app/layout.tsx`, mapped in `app/globals.css`):
  - Body/UI: **Inter Tight** (variable) → `font-sans`
  - Headings/labels: **Archivo SemiBold** → `font-heading`
  - Hero/display headlines: **Times New Roman** → `font-display` (e.g. 64px, line-height 76px, letter-spacing 0.2px, color `#161616`)
  - Fallback: Helvetica
- Class names: always use **clsx** for conditional/merged classes (`import clsx from "clsx"`), never string concatenation or template literals.
- Styling: **Tailwind CSS** utilities.
- Animation: always use **framer-motion** (`import { motion } from "framer-motion"`), no CSS keyframe/other animation libs. Components using it need `"use client"`.
- Theme: light mode only on every device. No dark mode (`dark:` classes or `prefers-color-scheme`).
- Code: do not write comments in code.
- Sizing: use `vw` units for spacing/typography/layout; wrap every section in `components/shared/container.tsx`.
- Colors: white base (`#ffffff`), text `#161616`, surface `#f4f4f4`. Accent/secondary is warm terracotta `#b4532a` (never blue). Brand name is written "Naga Wijaya" (with a space).

## i18n & SEO (ALWAYS follow)

- Site is bilingual: `/en` and `/id` under `app/[lang]`. All visible copy lives in `dictionaries/en.ts` and `dictionaries/id.ts` (typed by `dictionaries/types.ts`); every new section or string needs both languages.
- Components receive a `dict` slice from `app/[lang]/page.tsx`; `constant/index.ts` only holds non-translatable data (images, prices, WhatsApp number, `SITE_URL`).
- Production URL is `https://nagawijaya.site`. Keep one `<h1>` per page (hero), keyword-bearing: "Sewa Mobil Bali" (ID) / "Bali Car Rental" (EN).
- Images in `public/images` (webp) for the hero and cars; give every image a localized, descriptive `alt`. Share-preview images `public/images/og-id.jpg` and `og-en.jpg` (1200x630 JPG under 300 KB, WhatsApp/Facebook do not read webp) show the fleet; every page sets them through `ogImages()` in `constant/index.ts`. When the fleet changes, re-render them under a new filename (images are immutable-cached).
- Structured data is in `components/shared/json-ld.tsx`; never add Review/AggregateRating until testimonials are real.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Media (ALWAYS follow)

- Photos live in `public/images/gallery` as webp (max 900 px, EXIF stripped); videos in `public/videos` as H.264 mp4 with a webp poster in `public/videos/posters`. Raw client files stay in `media-source/` (git-ignored), never in `public/`.
- Videos use `preload="none"` and a poster; testimonial videos start only on click. The gallery is photos only: no video clips.
- No copyrighted music in videos. Testimonials are real guest videos only: no invented quotes, no Review/AggregateRating markup.

## Keywords, model pages & performance (ALWAYS follow)

- Target terms: sewa mobil bali, rental mobil bali, (lepas kunci | dengan sopir | dengan supir), murah, per hari, harga 2026, bandara Ngurah Rai; EN: bali car rental, rent car bali, with driver, private driver, airport. Use both "sopir" and "supir" in Indonesian copy and keywords. Only mention cars we actually have: Toyota Avanza, Daihatsu Xenia, Suzuki APV, Toyota Innova, Toyota Hiace. Innova: self drive Rp 450.000 per day (automatic and manual) and with driver Rp 800.000 per full day. Hiace: with driver only, Rp 1.200.000 per full day, never self drive. Both with-driver prices are max 10 hours, not part of the 2026 sheet and no +Rp 100.000. Gallery photos show other cars (XL7, Xpander, Fortuner, etc.): never name those cars in copy or alt text.
- Each car has its own page at `/[lang]/[car]` (slugs in `CAR_SLUGS`, `constant/index.ts`); new cars need a slug, dictionary entry in `models.items`, and a sitemap entry (automatic via `CAR_KEYS`). Listing cards link to them.
- Public images and videos are served with `Cache-Control: immutable` (`next.config.ts`): rename a file when its content changes.
- Do not animate opacity on above-the-fold hero content (hurts LCP); keep Lighthouse mobile Performance >= 95, Accessibility/Best Practices/SEO = 100.
- `GOOGLE_SITE_VERIFICATION` env var holds the Search Console token.

## Price list (ALWAYS follow)

- The client's short price table (sheet style: No / Description / Price) lives on the home page (`#prices`) and is rendered by `components/PriceTable.tsx`. Prices are final as given by the client: no +Rp 100.000, promo column never shown, "12 hours" shown as "10 hours all in". Data: `PRICE_TABLE` in `constant/index.ts` (`null` = text value from the dictionary: "2x transfer price", "extra hour 10%"); copy: `prices.table` in the dictionaries.
- Avanza, Xenia, APV with driver cards must match the table: Half Day (max 6 h) 400.000, Full Day (max 10 h) 500.000, Full Day all in (max 10 h) 600.000.
- The separate page `/[lang]/[car]` with slug `PRICE_LIST_SLUG` still exists and reuses `PriceTable`, but is not linked in the navbar.
- Car structured data uses `Service`, never `Product` (Product triggers Google Merchant listing warnings: return policy, shipping). Do not invent return policy or shipping details.
