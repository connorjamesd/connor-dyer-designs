# Progress — Phase 1

Last updated: 7 Jan 2026. Full plan lives in `plan.md` (same folder).
Dev: `astro dev --background` → http://localhost:4321.

## Built so far

- `src/styles/global.css` — design tokens (navy `#001B29`, cream `#FFEBDD`, teal `#52AEAD`, deep teal `#3F827F`, sand `#D8BEA9`, footer `#003037`), `--radius: 8px`, reset, `.container` (1600px), `.label`, skip link, accent focus ring.
- `src/layouts/BaseLayout.astro` — head + Typekit + skip link + header/footer.
- `src/components/SiteHeader.astro` — wordmark + nav (`work`/`about` only, roman extrabold; `work` teal when current incl. `/work/*`).
- `src/components/SiteFooter.astro` — "How can I help?" + email + social placeholders + copyright; no eyebrows, no underlines, teal hover.
- `src/components/home/HomeHero.astro` — h1 (cream + roman teal accent, 16ch → 2 lines, full-width mobile) + sand intro paragraph.
- `src/components/home/LogoCarousel.astro` — CSS conveyor (11 logos, ~4s/logo, edge fade) + **approved JS module**: eases `playbackRate` to 0 on hover/focus for a soft stop (easing factor 0.03, tuned by Connor). Static row under reduced-motion. Bigger slots + less padding on mobile.
- `src/content.config.ts` + `src/content/work/*.mdx` — `work` collection; 6 stub entries with real titles/covers/meta.
- `src/components/home/WorkCard.astro` — stretched-link card; rounded frame (`--radius`); **redesigned hover**: teal veil (`#52AEAD` → `#CFFFFD` 70%) revealed by a feathered 3×-height mask sweeping up (`mask-position` anim, 1.2s) + 1.2s opacity bloom; SVG-turbulence grain (`::after`, overlay 0.3); blurred deep-teal quarter-circle bottom-right (`::before`, 90%/0.7/blur 4rem); "View Case study →" CTA (`--fs-h2` reg, cream, arrow SVG inline `currentColor`, fades in at 0.5s delay); image zoom removed. Mobile crops to 4:3 cover.
- `src/components/home/WorkGrid.astro` — 12-col grid, `span` frontmatter picks slot (`left-lg`/`right-sm`/`center-lg`/`center-sm`/`left-sm`/`right-lg`); `group` splits top/bottom around the about section. Top group mounted.
- `src/components/home/AboutSection.astro` — dotted rules (4px, `--c-ink-soft`, padding 2xl), bio (36ch), 6 skills two-col roman bold at matching width, "Get in touch" (deep teal + cream extrabold) + "My CV" outline, **5-card interactive postcard stack**: `mask-postcard-portrait.png` on `.photo__card`, `mask-grunge-portrait.png` on `.photo__img`, `drop-shadow` on `.photo` (follows torn silhouette), 90% width pinned right + 2rem edge guard. **Approved JS module #2** (~30 lines): slot system `photo--slot-0..4`, click/Enter/Space runs "lift-and-tuck" shuffle — top card holds `photo--leaving` pose 220ms then tucks to slot-0, others glide up one (0.5s transitions, clicks ignored mid-flight, reduced-motion skips lift). Hover/`:focus-visible` fans all cards outward (`:focus` avoided — mouse clicks would hold the fan).
- `@astrojs/mdx` installed for case-study block components.

## Still to build (plan stages 7–10)

- `/work/[slug].astro` case-study shell: `CaseStudyHeader` (year/title/meta `<dl>`) + full-bleed hero.
- MDX block components: `Lede`, `ImageBlock`, `Gallery`.
- `HorizontalGallery` — scroll-locked horizontal pan (CSS sticky + `animation-timeline: view()` + fallbacks).
- `NextProject` card + responsive/a11y QA.
- About-stack entrance animation (Connor to specify once design is locked).

## Decisions + why

- **MDX for case studies** — block variants inside a markdown writing flow; costs one approved dependency.
- **Flat image exports** (baked-in card colours) — simplest code; colour changes mean re-exports.
- **JS allowed for carousel soft-stop** — Connor approved ~25-line vanilla module (`playbackRate` easing); CSS can't decelerate keyframes without teleporting.
- **JS allowed for photo-shuffle** — Connor approved ~30-line module (slot permutation is stateful, not expressible in CSS); "lift-and-tuck" chosen over plain "dive".
- **Work-card hover = veil reveal, not zoom** — Connor's redesign (reference `Screenshots/home--work-blocks--hover.png`); mymind-style organic bloom (feathered mask + opacity fade, no hard edge).
- **No italics in chrome/content accents** — read as "AI-generated" to Connor; roman extrabold instead.
- **1600px container**, no link underlines, teal hover, no eyebrow labels, cream-on-deep-teal buttons (extrabold ≥20px keeps contrast legal).
- Stretched-link pattern on cards (title `<a>` covers the card; focus rings the whole card).
- All 6 projects get stub case-study pages so every card links somewhere real.
- Postcard masks via CSS vars set inline on the section (Astro `define:vars` didn't emit them; also note `url()` needs quotes when paths contain spaces — "Dev projects").

## Known issues / watch-list

- `animation-timeline: view()` support is recent — HorizontalGallery will fall back to a swipe row; identical lock everywhere would need more JS.
- Awaiting from Connor: Cali logo alt name, social URLs, CV PDF, TVFTS case-study images, bio copy, real skills list, button hover states for about section.
- CSS transition gotcha worth remembering: interrupted transitions retarget (resume from current position), so rapid re-hovers feel shorter than the first — expected behaviour, not a bug.
