# Phase 1 — Homepage + case study template

Build the Phase 1 site chrome, homepage (hero, logo carousel, work grid, about, footer) and an MDX-driven case study template at /work/[slug], using plain CSS custom properties + BEM, Guyot Press 3 throughout, and pure-CSS motion (marquee + scroll-locked horizontal gallery).

## Summary

Phase 1 delivers the shared chrome (header/footer), the full homepage (hero → logo carousel → work grid → about → work grid → footer), and a `/work/[slug]` case study template authored in MDX with a small set of block components (lede, image, gallery, horizontal-scroll gallery, next-project). Styling is a single global stylesheet (`src/styles/global.css`) holding design tokens + reset + base typography, with BEM-named scoped styles in each `.astro` file. One new dependency is required: `@astrojs/mdx` (approved via the MDX authoring choice).

## Confirmed decisions

- **Blocks:** MDX components inside `.mdx` content files — needs `npm i @astrojs/mdx` + `mdx()` in `astro.config.mjs`.
- **Imagery:** flat JPG/PNG exports with card colours baked in (same as existing covers) → blocks are `<img>`-based, no per-card CSS colour.
- **Nav:** only `work` + `about` shown (blog hidden until it exists). `work` → `/#work`, `about` → `/#about`. `work` gets `aria-current` on home and all `/work/*` pages.
- **Type:** Guyot Press 3 (`guyot-press-3`, 400/700/800 + italics) for everything; Georgia/serif fallback.
- **Carousel:** all logo files in `src/assets/home/` (11 files).
- **About buttons:** "Get in touch" (mailto placeholder, Connor adds address) + "My CV" (`#` until PDF supplied). No "Read my story".
- **Work cards:** all 6 link to real pages — stub `.mdx` entries for every project; only TVFTS gets full content.
- **Offset image pair:** intentional scroll-locked horizontal pan (CSS sticky + `animation-timeline: view()`; `@supports` fallback → `overflow-x: auto` swipe row; `prefers-reduced-motion` → static wrap). No JavaScript.

### Amendments made during build (Connor's reviews)

- `--container` → `1600px` (was 75rem).
- Header wordmark + nav → roman, extrabold (800), no italics — italics read as "AI-generated".
- Footer eyebrow labels ("Reach out", "Stay in touch") removed.
- All header/footer link underlines removed; link hover → `--c-accent`.
- Hero accent "takes people places" → roman teal (no italic); title `max-width: 16ch` (two lines on desktop), full width on mobile.
- Carousel: logo slots tightened (`clamp(9rem, 22vw, 14rem)`) + block padding top/bottom added; **approved JS module** eases `playbackRate` to 0 for a soft hover stop (CSS can't decelerate keyframes).
- WorkCard hover redesigned (reference `Screenshots/home--work-blocks--hover.png`): teal gradient veil revealed by a feathered upward-sweeping `mask-position` animation + opacity bloom; grain via inline SVG turbulence; blurred `--c-accent-deep` quarter-circle bottom-right; "View Case study →" CTA fades in late. Image zoom removed; mobile crop is 4:3 (was 1:1).
- About stack made interactive: **approved JS module** runs a "lift-and-tuck" shuffle (top card lifts ~220ms then tucks to the back, others glide up one slot); hover/`:focus-visible` fans the cards; keyboard (Enter/Space) + reduced-motion supported.
- Work-grid `padding-block` → `--space-3xl` (more air around the about dotted rules).
- About dotted rules → 4px `--c-ink-soft`, block padding → `--space-2xl`.

## Folder structure

```
src/
  content.config.ts              # 'work' collection, zod schema, image() helper
  styles/
    global.css                   # tokens, reset, element defaults, utilities
  layouts/
    BaseLayout.astro             # <head> (Typekit, meta, global.css), skip link, header, slot, footer
  components/
    SiteHeader.astro             # "connorjamesd." wordmark + nav (aria-current)
    SiteFooter.astro             # "How can I help?" + social links + copyright
    home/
      HomeHero.astro             # h1 "Design that takes people places" + intro paragraph
      LogoCarousel.astro         # CSS-only infinite marquee (adapted from reference/)
      WorkCard.astro             # cover image + title + subtitle, whole card = link
      AboutSection.astro         # bio, "I help with" list, buttons, photo stack
    case-study/
      CaseStudyHeader.astro      # year, h1 title, meta <dl> (client/agency/disciplines/tools)
      NextProject.astro          # "Next project" label + title + cover, whole block links
      blocks/
        Lede.astro               # dotted rules + italic serif statement
        ImageBlock.astro         # single image, width variants: inset | full | bleed
        Gallery.astro            # 2/3/4-up image row
        HorizontalGallery.astro  # sticky, scroll-driven horizontal pan
  content/
    work/
      the-view-from-the-shard.mdx
      wanderlust-travel-media.mdx        (stub)
      wanderlust-immersives.mdx          (stub)
      stranger-things-first-shadow.mdx   (stub)
      abba-voyage.mdx                    (stub)
      shaftesbury-theatre.mdx            (stub)
  pages/
    index.astro
    work/[slug].astro            # getStaticPaths → header + hero + <Content/> + NextProject
  assets/
    home/                        (existing covers/logos/profiles)
    work/<slug>/                 (case-study flat exports — Connor supplies)
```

## Content collection schema (`src/content.config.ts`)

```ts
title:       string                    # "The View From The Shard"
subtitle:    string                    # home card caption, e.g. "Website refresh and new booking flow"
year:        number                    # 2024 — teal label above title
client:      string
agency:      string.optional()
disciplines: string[]                  # meta table rows
tools:       string[]
cover:       image()                   # home card + next-project card (flat export)
coverAlt:    string
hero:        image().optional()        # full-bleed collage under the title block
heroAlt:     string
order:       number                    # home ordering + next-project resolution
span:        enum('left-lg','right-sm','center','left-sm','right-lg')  # home grid placement
group:       enum('top','bottom')      # above/below the about section on home
draft:       boolean.default(false)
```

Homepage grid maps `span` to named `grid-column` presets on a 12-col grid (`left-lg` ≈ 1/7, `right-sm` ≈ 9/13, `center` ≈ 3/11, `left-sm` ≈ 1/5, `right-lg` ≈ 6/13). "Next project" resolves by `order` (wraps to first).

## Stylesheet — `src/styles/global.css` (as built)

```css
:root {
  /* colour */
  --c-bg:          #001B29;                /* navy page background */
  --c-surface:     #003037;                /* footer band */
  --c-ink:         #FFEBDD;                /* cream — headings + primary text */
  --c-ink-soft:    #D8BEA9;                /* sand — secondary/intro text */
  --c-accent:      #52AEAD;                /* teal — accents, active nav, hover, year */
  --c-accent-deep: #3F827F;                /* filled button */
  --c-on-accent:   #001B29;                /* navy text on teal fills (contrast) */
  --c-line:        rgb(255 235 221 / .4);  /* hairlines + dotted rules */

  /* type (one family, three weights, roman/italic) */
  --font: "guyot-press-3", Georgia, "Times New Roman", serif;
  --fs-hero:  clamp(2.5rem, 1.6rem + 4.5vw, 4.5rem);   /* "Design that…" */
  --fs-title: clamp(2.5rem, 1.6rem + 4vw,   4.75rem);  /* case-study + footer h */
  --fs-h2:    clamp(1.5rem, 1.2rem + 1.4vw, 2rem);     /* card/next-project */
  --fs-lede:  clamp(1.375rem, 1.1rem + 1.2vw, 1.875rem);/* italic statements */
  --fs-body:  1.125rem;                               /* paragraphs */
  --fs-small: 1rem;                                   /* meta, captions */
  --fs-label: .875rem;                                /* small-caps labels */
  --lh-tight: 1.08;  --lh-snug: 1.25;  --lh-body: 1.55;
  --ls-label: .35em;                                  /* "I HELP WITH", "2024" */
  --fw-reg: 400; --fw-bold: 700; --fw-black: 800;

  /* space + layout */
  --space-3xs:.25rem; --space-2xs:.5rem; --space-xs:.75rem; --space-s:1rem;
  --space-m:1.5rem; --space-l:2.5rem; --space-xl:4rem; --space-2xl:6rem; --space-3xl:8rem;
  --container: 1600px;       /* wide content column */
  --container-prose: 62ch;
  --gutter: clamp(1.25rem, 4vw, 3rem);
}
```

Plus: modern reset, base element styling, `.container`/`.container--prose`, `.visually-hidden`, `.skip-link`, `.label`, `:focus-visible` accent outline, `::selection`. Component styles live in each `.astro` `<style>` block using BEM.

## Build stages (each checkable in the browser)

1. **Foundation** — `global.css`, `BaseLayout`, `SiteHeader`, `SiteFooter`; home renders chrome on navy. ✅
2. **Home hero** — `HomeHero` (h1 + intro paragraph, two-col → stacked). ✅
3. **Logo carousel** — `LogoCarousel` (pure CSS marquee; pauses on hover/focus; static wrapped row under `prefers-reduced-motion`). ✅
4. **Collection + work grid (top group)** — `content.config.ts`, 6 stub `.mdx`, `WorkCard`, asymmetric grid above about. ✅
5. **About section** — `AboutSection` (dotted rules, tag list, buttons, interactive 5-photo postcard stack). ✅
6. **Work grid (bottom group)** — remaining cards, responsive stacking. ✅
7. **Case study shell** — `/work/[slug].astro`: `CaseStudyHeader` (year/title/meta table) + full-bleed hero image.
8. **MDX blocks** — install `@astrojs/mdx`; `Lede`, `ImageBlock`, `Gallery` + prose styles.
9. **HorizontalGallery** — sticky scroll-driven pan + `@supports`/`prefers-reduced-motion` fallbacks.
10. **NextProject** + final QA — responsive pass, focus states, contrast check.

## Responsive / accessibility flags

- **HorizontalGallery** is the riskiest piece: `animation-timeline: view()` needs recent Chrome/Edge/Safari (Firefox support is recent). Fallback = native `overflow-x` swipe row — same content, no lock. Identical lock behaviour in older browsers would require JS + explicit approval per project rules.
- **Carousel** motion is pausable (hover/focus) and replaced by a static row under `prefers-reduced-motion` (WCAG 2.2.2).
- **Contrast:** cream text on the filled teal button measures ~3.9:1 — under AA. Proposal: navy text (`--c-on-accent`) on teal fills. Awaiting Connor's call.
- **Polaroid stack:** rotated overlapping photos need headroom on mobile — stack below the text, reduce rotation at small widths. Decorative vs meaningful alt text still to confirm.
- **Off-grid widths:** asymmetric grid collapses to one column under ~700px; the `bleed` image variant is wrapped in `overflow-x: clip` so it can't cause horizontal scroll.
- **Meta table** uses `<dl>` semantics; dotted rules are decorative CSS borders, not `<hr>`.
- **Images:** `astro:assets` `<Image>`/`<Picture>` for srcset + AVIF/WebP; hero collage needs responsive sizes.

## Open items for Connor

- Alt-text name for the Cali logo (currently "California").
- LinkedIn / Instagram URLs and final email for footer + "Get in touch".
- CV PDF for "My CV".
- Case-study flat exports (hero collage + gallery shots) for The View From The Shard.
- Which 3 profile photos for the about stack (all 5 exist in `src/assets/home/`).
