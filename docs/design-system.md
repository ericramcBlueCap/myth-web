# Design system (extracted from the approved canvas)

## Color
| Token | Hex | Use |
|---|---|---|
| ink | #111111 | primary text, dark sections, logo on light |
| paper | #F4F3EF | page background, text on dark, logo on dark |
| graphite | #333333 | secondary text |
| mist | #A5A5A5 | decorative only (rules, disabled). **Fails contrast on paper (2.2:1)** |
| label | #6B6B6B | small labels / "You get / You decide" on paper (passes AA) |

On dark sections use paper for text; check any grey on #111111 reaches 4.5:1.

## Typography
- Family: **Inter** 400 / 500 / 600 / 700. Self-host (woff2, subset latin + latin-ext, `font-display: swap`, preload the main weight). No Google Fonts request.
- Headings: tight tracking, letter-spacing -0.035em to -0.04em, large display sizes, fluid with `clamp()`.
- Labels / eyebrows: uppercase, 12-13px, letter-spacing .16em to .24em.
- Body on Our approach (mobile): 18px.

## Shape and spacing
- Radius: 4px everywhere. No heavy shadows. Generous whitespace, thin 1px rules.

## Concept: "From blur to clarity"
Four glyph states used in the process/scrollytelling: blurred disc, blurred ring, sharp thick ring, sharp thin ring (steps 01 Myth, 02 Question, 03 Prove, 04 Scale). Hero uses the mountain photo going from blurred to sharp.

## Our approach scrollytelling
- Desktop (>=1100px, motion allowed): pinned 100svh stage, orb + captions stacked in a grid (`grid-area: 1/1`), progress rail, driven by `view-timeline` / `animation-timeline` inside `@supports (animation-timeline: view())`.
- Below 1100px: steps stack vertically, orb column hidden, glyph per step (scale 2), sticky progress rail on top, per-step reveal with `animation-range: entry 0% entry 55%`.
- `prefers-reduced-motion: reduce`: no pinned stage, no animation; static stacked steps.
- Mobile behaviour was designed but **never tested on a real phone**: test at 360, 390, 768, 1024 and 1280px.

## Components
Header (logo + Knowledge Base / Our approach / About + "Tell us your myth." CTA), footer ("From blur to clarity." + © 2026 Myth), CTA band, step blocks with "You get / You decide", use-case card carousel (Knowledge Base page: duplicated items are a marquee, render one set in HTML and clone via JS or CSS), contact form (Name, Company, Type of company [Insurer, Reinsurer, Insurance broker, Reinsurance broker, MGA, Other], Work email, Your myth).

## Known issues from the canvas review
- KnowledgeBase artboard content was taller than its frame and some text clipped; irrelevant once built as a real page.
- "Draws on" labels on the Knowledge Base cards had 2.2:1 contrast: use the label color.
