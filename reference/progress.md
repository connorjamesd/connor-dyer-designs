# Progress — Phase 1

Last updated: 30 Dec 2025. Full plan lives in `plan.md` (same folder).
Dev: `astro dev --background` → http://localhost:4321.

## Built so far

- `src/styles/global.css` — design tokens (navy `#001B29`, cream `#FFEBDD`, teal `#52AEAD`, sand `#D8BEA9`, footer `#003037`), reset, `.container` (1600px), `.label`, skip link, accent focus ring.
- `src/layouts/BaseLayout.astro` — head + Typekit + skip link + header/footer.
- `src/components/SiteHeader.astro` — wordmark + nav (`work`/`about` only; `work` teal when current, incl. `/work/*`).
- `src/components/SiteFooter.astro` — "How can I help?" + email + social placeholders + copyright.
- `src/components/home/HomeHero.astro` — h1 (cream + teal accent, 16ch → 2 lines) + sand intro paragraph; stacks on mobile.
- `src/components/home/LogoCarousel.astro` — pure-CSS conveyor, all 11 logos, ~4s/logo loop, edge fade mask, pauses on hover/focus, static row under reduced-motion.

## Still to build (plan stages 4–10)

- Content collection (`src/content.config.ts`) + 6 `.mdx` stubs + `WorkCard` asymmetric home grid (top group).
- `AboutSection` (dotted rules, "I help with" list, buttons, 3-photo stack).
- Work grid bottom group + responsive stacking.
- `/work/[slug].astro` case-study shell: `CaseStudyHeader` (year/title/meta `<dl>`) + full-bleed hero.
- `@astrojs/mdx` + block components: `Lede`, `ImageBlock`, `Gallery`.
- `HorizontalGallery` — scroll-locked horizontal pan (CSS sticky + `animation-timeline: view()`).
- `NextProject` card + responsive/a11y QA.

## Decisions + why

- **MDX for case studies** — Connor wants block variants inside a mostly-markdown writing flow; costs one dependency.
- **Flat image exports** (baked-in card colours, like existing covers) — simplest code; colour changes mean re-exports.
- **Pure CSS for all motion** — project rule: minimal JS. Carousel = staggered keyframes; horizontal gallery = scroll-driven animations with `overflow-x` fallback.
- **No italics in chrome** — nav/wordmark/hero accent went roman; italics read "AI-generated" to Connor.
- **1600px container** — 1200px felt too narrow at desktop.
- **No link underlines**; hover → teal accent. Footer eyebrow labels removed (same reason).
- All 6 projects get stub case-study pages so every card links somewhere real.

## Known issues / watch-list

- Teal button contrast: cream on `#3F827F` ≈ 3.9:1 — propose navy text on teal fills, pending Connor's call.
- `animation-timeline: view()` browser support is recent — HorizontalGallery falls back to a swipe row; pixel-identical lock everywhere would need JS (requires sign-off).
- Awaiting assets/copy: Cali logo alt name, social URLs, CV PDF, TVFTS case-study images, pick of 3 profile photos.
