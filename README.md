# Agency site (V2)

Next.js 16 site for a design and engineering studio. Live on Vercel from `main`.

- `/` is V2. Its look follows the Figma frame "Staylo - Fashion Style Website" (grid background, stacked tab cards, Start Project button). The services section is a close copy of that frame.
- Colours are black and white only. Font: Inter Tight (Google Fonts, bundled through Fontsource).
- `/wireframe` is the archived v1 wireframe lab.

## Where things are

- `src/v2/content.ts` holds all copy. Lines marked DRAFT (name, email, time zone, projects) are placeholders.
- `src/v2/sections.tsx` holds the sections. The default hero is the "blueprint" style (inspired by blissful-studio.com): a light board of line drawings, built from CSS tiles and Hairline figures, around the copy. The tile layout is in `TOP_TILES` and `BOTTOM_TILES`. The Figma hero (tilted word chips and a phone) is still in the Atur panel. While you scroll, the phone goes from sketch to design to code to live, and the small chip names the stage. The older browser hero is still in the Atur panel.
- `src/v2/motion.ts` holds the animations (GSAP + ScrollTrigger, Lenis smooth scroll).
- `src/v2/config.ts` holds the settings panel options.
- `src/app/(site)/site.css` holds all V2 styles, scoped under `.v2`.

## The "Atur" panel

The button at the bottom right opens a panel. In it you can:

- turn animation, smooth scroll, the preloader and the cursor on or off
- set the animation speed
- show, hide or reorder sections
- pick a layout for the hero, work and process sections

Your choices are saved in the browser and in the link. Press Reset if things look stale. Remove the panel before launch.

## Commands

```bash
npm run dev
npm run build
npm run lint
```

## Illustrations

The line drawings are figures from [Hairline](https://github.com/lucasmarkes/hairline) (MIT), `@lucasmarkes/hairline`. They answer the mouse. Each project and process step picks its figure in `src/v2/sections.tsx` (`PROJECT_FIGS`, `STEP_FIGS`); colours come from the `--hairline-*` properties in `site.css`. They stand in for real case-study images.
