# Studio website: wireframe lab

A grey wireframe of the studio homepage where every section's layout and animation can be switched live, to settle structure and motion before visual design.

Open the site and press **Atur layout & animasi** (bottom right):
- turn each section on or off, and move it up or down
- pick a layout and an animation for each section (each layout links to the reference it comes from, from the Notion Reference Library)
- global switches: smooth scroll (Lenis), preloader, custom cursor, animation speed
- **Salin ringkasan pilihan** copies your choices as text; **Salin link** copies a link that reopens exactly this setup

Choices are saved in the browser and in the page link (`#s=...`).

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Files

```
src/lib/config.ts        sections, layout variants, animation options, references
src/components/Sections.tsx   the wireframe markup for every variant
src/lib/animate.ts       GSAP + ScrollTrigger animations, keyed by data-* attributes
src/components/Lab.tsx   settings panel, preloader, smooth scroll, cursor
src/app/globals.css      wireframe styling
```

To add a variant: add it to `SECTIONS` in `config.ts`, add a `case` in `Sections.tsx`, and reuse an existing animation name.

Visitors with "reduce motion" turned on see no animation.
