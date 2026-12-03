# Agency site (V2)

Next.js 16 site for a design and engineering studio. Live on Vercel from `main`.

- `/` is V2. Its look follows the Figma frame "Staylo - Fashion Style Website" (blue #305CFF, lime #B8FA4E, red Start Project button, grid background). The services section is a close copy of that frame.
- Fonts: Gesit for headings (not bundled, see below), with Denk One as the stand-in; Familjen Grotesk for body text.
- `/wireframe` is the archived v1 wireframe lab.

## Where things are

- `src/v2/content.ts` holds all copy. Lines marked DRAFT (name, email, time zone, projects) are placeholders.
- `src/v2/sections.tsx` holds the sections. The hero is a "product story": while you scroll, the screen goes from sketch to design to code to live.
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

## Gesit font

The free Gesit download is a personal-use demo, so it is not bundled. After buying a licence:

1. Put the file at `public/fonts/Gesit.woff2`.
2. Uncomment the `@font-face` line near the top of `src/app/(site)/site.css`.

Headings switch to Gesit automatically; Denk One stays as the fallback.
