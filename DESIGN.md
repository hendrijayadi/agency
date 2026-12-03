# Design plan: studio website, draft 1

## Brief
- A studio that does both design and development, for international clients (founders and product teams).
- Direction: the calm clarity of Studio Keffi plus the premium restraint of Awe Studios.
- The page's one job: get a good-fit founder to book a 30-minute intro call.
- No real assets yet. Logo, projects, testimonials and photos come later.

## The idea
Design and build happen in one team, so the page shows a single idea: **the drawing and the finished thing are the same object.**
The hero headline is set twice. The first line is a *construction drawing*, outlined glyphs on type guides (cap height, x-height, baseline). The second line is *built*: solid ink.
That drawing-to-built language carries the whole page: sample project frames are line drawings until real work replaces them, and the process timeline shows design and build overlapping, which only one team can do.

## Colour
| Name | Hex | Role |
|---|---|---|
| Paper | `#FFFFFF` | Main background (pure white, not cream) |
| Ink | `#15171C` | Text and the solid line of the headline |
| Draft blue | `#2B3FF2` | Construction lines, links, the full-width CTA band |
| Draft wash | `#EEF0FE` | Large calm areas (process section) |
| Graphite | `#5C606B` | Secondary text |
| Rule | `#DADCE3` | Table and divider lines |

Dark mode uses the same idea at night: ink `#0E1016` ground, blue lightened to `#7F8CFF`.

## Type
One family: **Schibsted Grotesk** (variable 400–900), a sharp newspaper grotesk with strong outlines that hold up as stroke-only glyphs.
- Display: 800, tracking −0.035em, line height 0.95
- Section heads: 700, 40–56px
- Body: 400, 17px / 1.6, under 70 characters per line
- Small text: 14px, never below 13px. Sentence case everywhere. No caps eyebrows, no monospace labels.

## Layout
```
[wordmark]                     Work  Services  Process  FAQ   [Book a call]
----------------------------------------------------------------------------
 We design the product.        <- outline, on cap/x-height/baseline guides
 Then we build it.             <- solid ink
                               paragraph (left, 46ch)     [Book an intro call]
----------------------------------------------------------------------------
 What we do       spec table: service | what you get | typical length | you leave with
----------------------------------------------------------------------------
 Selected work    one large frame + two smaller frames (line drawings, "Sample")
----------------------------------------------------------------------------
 How a project runs   (blue wash)   week-scale timeline, design and build overlap
----------------------------------------------------------------------------
 Questions from teams abroad   details/summary list, two columns on desktop
----------------------------------------------------------------------------
 [full blue band]  Tell us what you're building.   [Book an intro call]
 footer
```
Everything is left-aligned, on one 1240px content width with a 5vw gutter.

## Principles
- Boldness goes in one place only: the hero headline. Everything else stays quiet.
- One motion: on load the guides draw across, then the outlined line is drawn in. No scroll-reveal on every section.
- Numbers only where the content really is a sequence (the process steps).
- No invented results, testimonials, logos or awards. Slots for real proof are added once it exists.
- Copy is plain and specific. Buttons say exactly what happens.

## What I changed after reviewing the plan
- The first idea was a cream page with a serif display, the closest copy of Awe. It is also the most common "AI" look, so I swapped it for pure white with one committed blue and a grotesk.
- I dropped a stats row (120+ projects, 4.9 rating): there is no real data yet, and a big-number row is a template default.
- Services became a spec table instead of three identical cards.
