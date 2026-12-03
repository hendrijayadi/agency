# Agency site (V2)

Next.js 16 site for a design and engineering studio. Live on Vercel from `main`.

- `/` is V2. Its look follows the Figma frame "Staylo - Fashion Style Website" (grid background, stacked tab cards, Start Project button). The services section is a close copy of that frame.
- Colours are black and white only. Font: Inter Tight (Google Fonts, bundled through Fontsource).
- `/wireframe` is the archived v1 wireframe lab.

## Where things are

- `src/v2/content.ts` holds all copy. Lines marked DRAFT (name, email, time zone, projects) are placeholders.
- `src/v2/sections.tsx` holds the sections. For now only the hero shows; the other sections are kept and can be switched on one by one in the Atur panel. The default hero keeps the orbit in the middle of the page, in four layouts chosen in the Atur panel: V1 "c-strip" (tile strips above and below, copy on the left, the steps and studio status on the right), V2 "c-stack" (headline centred above the orbit, copy and buttons centred below), V3 "c-corners" (the orbit large, with kicker, status, headline and buttons in the four corners) and V4 "c-frame" (headline and buttons in one row, the orbit in a frame headed by the four steps). V4 carries the dark tag above the headline, the studio status on the right and the buttons at the bottom. V4 is 900px tall on desktop. "orbit-rb" has the copy on the left, the divider in the middle and a single strip under it that slides slowly (hover holds it). "orbit-r" is the board hero with the orbit on the left, the copy on the right and the divider in the middle. The step at the front of the orbit lights up wherever the steps are shown. In the board heroes the tag, headline and copy come in line by line: a dark block of fine rules with the accent gradient at its foot draws over each line and pulls away to reveal it (sweepIn in motion.ts). The logo is the KALLA wordmark from the Figma file, inlined as an SVG that takes the text colour. The "orbit" hero (below) is framed above and below by strips of tiles (figures with registration crosses and an index label, rules, a ruler, the dot grid; the tiles of the step at the front of the orbit light up), set in a compact type scale: 13px nav links, 36px buttons, a 26–30px headline, 14px body and Geist Mono for small labels. The "sheet" hero follows the hand-edited Figma frame: copy on a faint dot grid on the left with a dark tag, and on the right the exploded drawing (brand, interface, code, launch) in a light frame with a row of faint Hairline figures above and below. The highlighted plate walks through the layers and follows the pointer. The bottom row is live studio information (open or closed, reply time, disciplines). Six more stages for the same layout use only Hairline figures: "orbit" (figures ride a tilted ring around the step name; the pointer steers the spin), "belt" (one conveyor of figures per step, running in turns left and right), "numeral" (the step number drawn huge in hairlines with its figure in front and a ruler of the steps), "matrix" (four columns of three figures, one per discipline, the active column drawing itself), "focus" (one large figure beside the list of steps, with smaller figures underneath) and "path" (the four steps as stations on a dashed line that a dot travels). The preloader counts to 100 in a number drawn with hairlines, between type guides, over a ruler that fills. The alternative, "hours", is black and lays the visitor's working day against the studio's on a 24-hour ribbon. The Figma hero and the older browser hero are still in the panel. The nav has four versions in the panel: white bar, grid of cells, floating pill and inverting text, each with a single "Start a project" button; the bar puts the links next to the logo and shows the live studio time before the button. Hero buttons are 48px tall (40px in the nav); on hover the label rolls up to a fresh copy, the dark button's gradient edge flows with a soft glow, and the outline button fills with fine rules from the left. The orbit-rb hero is 880px tall on desktop, and the text sweep also runs on the V4 tag, headline and copy. A newer hero, "orbit-dial", keeps the text on the left and the moving strip at the bottom, and replaces the ring with an instrument dial that rises from the stage floor: it turns clockwise one notch every 3 seconds (on desktop the wheel is smaller and the divider sits left of centre, at 43/57, so the wheel clears it), a needle and a gradient window mark the figure being read, the degree and step show in the middle, hovering pauses it and clicking a figure turns it to the needle. The default hero in this repo is V4 "c-frame" (the orbit-dial version has its own repo, hendrijayadi/agency-dial). On desktop the dial is now small enough to sit whole inside the stage. The cursor is a dot that trails the pointer; over links and buttons a ticked ring opens around it, and over anything marked `data-cursor` (dial figures, the dial, the orbit) the ring opens fully, turns, and shows that word. Its ticks use `mix-blend-mode: difference` so they read on light and dark. The hash key for the cursor is now `cr` (the old `cu=0` no longer turns it off). The bare address always opens the defaults (preloader and cursor on); settings are no longer restored from localStorage, only from a link's hash. On desktop the dial keeps its larger size (radius 37cqw) and sits lower (apex 172px) so the top figure clears the nav. Opening: the loader is part of the first HTML, so nothing of the page shows before it. It counts to 100, then drops away top first while the hero intro starts behind it (a 0.28s head start lets the top uncover first), so the hero is never shown and then hidden again. Links with the preloader off fade the loader out instead. Step labels in the orbit and dial now hand over (old out, then new in) instead of overlapping. The loader number is solid white. The orbit has no underline under the front figure any more: the front of the ring is lit by a gradient arc that fades out at both ends, a soft gradient glow breathes under the front figure, the inside of the ring has a faint warm tint, the ring's dashes drift slowly, and the step number in the middle is in the gradient. The orbit now turns one place at a time (1.25s) and rests (1.7s) while the figure at the front is held up: it grows about 20% on a soft spring, lifts a little and plays, the glow under it brightens and the label changes as it arrives. With the pointer on the ring it turns freely with the pointer; on leaving it settles on the next place.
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
