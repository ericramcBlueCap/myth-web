# SEO + GEO (AI search) + web best practices checklist

## Positioning
- Primary phrase: **knowledge base for insurance and reinsurance**. Secondary: AI knowledge base for insurers / reinsurers / brokers / MGAs; connect insurance systems; traceable answers with sources.
- Brand name "Myth" is generic: always pair with the category in title, H1 context, meta description, schema `description`.

## Per-page metadata (unique each)
| Page | Title (<= 60 chars) | Meta description (<= 155) |
|---|---|---|
| Home | Myth: knowledge base for insurance and reinsurance | Connect all your systems and turn scattered data into answers your team can trust, with sources. Built for insurers, reinsurers, brokers and MGAs. |
| Knowledge Base | Knowledge Base for Insurance and Reinsurance \| Myth | One knowledge base for all your systems. Ask in plain language, see it as a dashboard or automate routine work, with traceable answers and role-based access. |
| Our approach | Our Approach: From the Impossible to the Real \| Myth | Four steps: tell us your myth, question the impossible, prove what's possible, scale what works. You decide how far to go. |
| About | About Myth: Technology for Insurance and Reinsurance | A technology company born in (re)insurance, with 110+ years of combined experience across business, technology, data and AI. |
| Contact | Tell Us Your Myth \| Myth | Tell us the challenge you consider impossible. We review it, show you a demo on information like yours and recommend where to start. |
| FAQ | FAQ: Knowledge Base for Insurance and Reinsurance \| Myth | Answers about how Myth's knowledge base works, security, AI and getting started. |

(Review wording with the owner; keep within pixel/character limits.)

## Head tags (every page)
- `<html lang="en">`, charset, viewport, one `<title>`, one meta description, `<link rel="canonical">` (absolute, self-referencing, trailing-slash policy consistent).
- `meta name="robots" content="index,follow,max-image-preview:large"`; `theme-color` #F4F3EF.
- Open Graph: og:type, og:site_name "Myth", og:title, og:description, og:url, og:image (1200x630, text-safe), og:image:alt, og:locale en_US. Twitter: summary_large_image.
- Favicon set (svg + ico + apple-touch-icon 180 + 192/512 PNG + `site.webmanifest`). Derive a mark from the logo's "M".
- `hreflang`: only if/when ES pages are added (Mexico and LATAM). Plan the structure now (`/es/`), do not fake it.

## Structured data (JSON-LD, validated)
- **Organization** (name Myth, url, logo, description, areaServed USA / Mexico / LATAM, `foundingLocation`/address US, `sameAs` social profiles, contactPoint). Entity facts only from the owner; **never mention Blue Capital**.
- **WebSite** (name, url, publisher).
- **Service** or **SoftwareApplication** for the Knowledge Base (name, description, provider, audience: insurers, reinsurers, brokers, MGAs, areaServed).
- **FAQPage** on `/faq/` (and the Home FAQ if shown), text identical to visible text.
- **BreadcrumbList** on inner pages. **ContactPage**/**AboutPage** types where apt.

## Content structure for AI search (GEO)
- One H1 per page; logical H2/H3; short, self-contained, quotable paragraphs; answer-first sections.
- Define the product in the first screen of Home and Knowledge Base in plain text: "Myth's Knowledge Base connects an insurance or reinsurance company's systems, spreadsheets and documents into one knowledge base that people and AI can query, with every answer citing its source."
- FAQ with real questions people ask (see `docs/faq-draft.md`). Add glossary-style definitions: knowledge base, bordereaux, risk transfer chain, AI governance.
- Consistent entity naming everywhere: "Myth", "Myth Knowledge Base", "insurance and reinsurance".
- Add a Use cases section/page per team (Underwriting, Commercial, Legal, Compliance, Finance, Technology, People) using the existing example questions; this fixes thin content.
- `llms.txt` at the root (site summary + links to key pages in markdown) and optionally `llms-full.txt`.
- `robots.txt`: explicitly allow major AI/search crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended) unless the owner decides otherwise; `Sitemap:` line.
- `sitemap.xml` with lastmod; submit to Google Search Console and Bing Webmaster Tools (also enables IndexNow).
- Publish authorship/entity trust: About page with team, real address/contact, privacy policy.

## Performance (Core Web Vitals)
- Static HTML, minimal JS, no render-blocking CSS beyond inlined critical CSS.
- Images: AVIF/WebP, `srcset`/`sizes`, explicit width/height, hero `fetchpriority="high"`, others `loading="lazy"`, `decoding="async"`. Logo as inline SVG.
- Self-hosted Inter woff2 subset, preload one weight, `size-adjust` fallback to avoid CLS.
- LCP < 2.5s, CLS < 0.1, INP < 200ms on mobile 4G. Budget: < 100 KB JS, < 300 KB above-the-fold.
- Cache headers: immutable for hashed assets; HTML revalidated. Enable Brotli/HTTP2+.

## Accessibility (WCAG 2.2 AA)
- Landmarks (`header`, `nav`, `main`, `footer`), skip link, visible focus, 4.5:1 contrast (use #6B6B6B not #A5A5A5 for small grey text), real `<button>`/`<a>`, alt text, form labels + error messages + `autocomplete`, `prefers-reduced-motion` respected, scrollytelling content fully readable without animation.

## Security and privacy
- HTTPS + HSTS, CSP (no inline scripts if possible), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors 'none'`.
- Contact form: server-side validation, spam protection (honeypot + Turnstile/hCaptcha), rate limiting, no PII in URLs, privacy notice linked, consent text; decide destination (email/CRM). Applicable regimes for US/Mexico/LATAM: CCPA/state laws, LFPDPPP (Mexico); get legal review.
- Analytics: privacy-friendly (Plausible/Fathom/GA4 with consent). Add cookie banner only if non-essential cookies are used.

## Pre-launch QA
Lighthouse (mobile + desktop), axe, Rich Results Test, Schema validator, OG debuggers (LinkedIn, Facebook, X), broken-link check, 404 page, redirects (www/non-www, http/https, trailing slash), real-device tests (iPhone Safari, Android Chrome), `grep` for "Blue Capital" and "Atlas" returns nothing.
