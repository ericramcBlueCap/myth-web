# Myth website: project brief for Claude Code

Production website for **Myth**, a technology solutions company for the insurance and reinsurance industry.
Constituted in the USA. Markets: USA, Mexico and LATAM. Site language: English.

## Goal of this project
Turn the design in `reference/*.dc.html` into a real, production-grade static website:
fast, accessible, SEO-ready and AI-search-ready (GEO).
The `.dc.html` files are **design-canvas artboards** (they use a proprietary `<x-dc>` runtime). They are the visual and copy reference only. **Do not ship them.** Rebuild each page as clean semantic HTML/CSS (recommended stack: Astro, static output, zero client JS unless needed).

## Hard rules
1. **"Blue Capital" must never appear** anywhere on the site, in metadata, schema, comments, alt text or filenames. Run `grep -ri "blue capital\|bluecap\|blu cap" . --exclude-dir=reference --exclude=CLAUDE.md --exclude-dir=docs` before every commit.
2. Do not name the underlying technology (e.g. "vector search"). Do not use the word "Atlas" on the site.
3. Positioning/title: **"Myth: knowledge base for insurance and reinsurance"**. "Myth" alone is a generic word, so the category must appear in titles, H1/H2 context, descriptions and schema.
4. Copy lives in `content/*.raw.txt` (text extracted from the approved design). Do not rewrite approved copy without asking. Brand voice: calm, direct, confident, no hype, no "diagnosis" or "not ready" language, client always decides.
5. Never invent claims, numbers, clients, certifications or testimonials. The only quantified claims approved are on the About page (110+ years combined experience: 20+ / 30+ / 40+ / 20+).
6. Never state the platform is "already built"; the work is adding data sources and use cases.

## Pages (routes)
| Route | Reference | Content |
|---|---|---|
| `/` | `reference/Home.dc.html` | `content/home.raw.txt` |
| `/knowledge-base/` | `reference/KnowledgeBase.dc.html` | `content/knowledge-base.raw.txt` |
| `/our-approach/` | `reference/OurApproach.dc.html` | `content/our-approach.raw.txt` |
| `/about/` | `reference/About.dc.html` | `content/about.raw.txt` |
| `/tell-us-your-myth/` | `reference/TellUsYourMyth.dc.html` | `content/tell-us-your-myth.raw.txt` |
| `/faq/` (new) | none | `docs/faq-draft.md` (needs review before publishing) |
| `/privacy/` (new) | none | to write; required because of the contact form |

Raw text files contain nav/footer repeats and duplicated carousel items; de-duplicate when building.

## Assets
- `assets/brand/myth-logo-dark.svg` (#111111, for light backgrounds), `myth-logo-light.svg` (#F4F3EF, for dark backgrounds).
- `assets/images/hero-mountains-sharp.jpg` (2576px wide) and `hero-mountains-blur.jpg` (blurred version, 1440px). Convert to AVIF/WebP with responsive `srcset`; the blur can be a tiny CSS/inline placeholder.

## Design system
See `docs/design-system.md`. Behaviours to preserve: the blur-to-clarity concept and the scrollytelling on Our approach (CSS scroll-driven animations, with a stacked static fallback on mobile and for `prefers-reduced-motion`).

## SEO / GEO / quality
Follow `docs/seo-geo-checklist.md` in full. Definition of done: Lighthouse >= 95 on all four categories (mobile), valid JSON-LD, no console errors, no layout shift, keyboard and screen-reader usable.

## Decisions made
- Stack: **Astro** (confirmed by owner), static output.
- Contact email: `hello@myth.solutions` (inbox being created). Use it in the footer/contact page, the Organization schema `contactPoint`, `mailto` fallback and as the form's notification recipient.
- Canonical production domain: `https://www.myth.solutions` (use in canonical, sitemap, OG, JSON-LD, llms.txt).
- Secondary domain `myth.it.com` (and `www.myth.it.com`): 301 redirect to the canonical domain. Never index it. Also redirect `myth.solutions` (non-www) to `www.myth.solutions`.
- AI crawlers: allowed in robots.txt; publish `llms.txt`.
- Legal entity name/address: NOT needed to start. Footer stays "© 2026 Myth"; Organization schema uses name "Myth" only. Add the legal entity before publishing the privacy page.

## Still open (do not block the build)
- Contact-form delivery: the address is `hello@myth.solutions` but the mailbox/sending service may not exist yet. Build the form against a single configurable endpoint (env var `FORM_ENDPOINT`) with validation, honeypot and a success/error state; until the inbox exists, keep a visible `mailto` fallback placeholder and do not go live with a form that discards submissions.
- Privacy notice text (needs legal entity).
- Which FAQ answers are approved.
- LinkedIn / social profile URLs for `sameAs`.
