# Studio website, draft 1

Website for a studio that does both design and development, for international clients.
Direction: the calm clarity of Studio Keffi plus the premium restraint of Awe Studios. The full design plan is in [DESIGN.md](DESIGN.md).

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # check before deploying
```

Deploy: import the repository at vercel.com. No extra settings needed.

## Where things are

```
src/content/site.ts     all copy (edit text here, not in the components)
src/app/page.tsx        the page sections
src/app/globals.css     colours, type and layout
src/components/Frames.tsx   line drawings standing in for project images
```

## Replace before launch (marked DRAFT in site.ts)

- [ ] Studio name and logo (the name is "Untitled Studio" for now)
- [ ] Email on your own domain, and a booking link (Cal.com or Calendly)
- [ ] City and time zone in the first FAQ answer
- [ ] Real projects in place of the three sample drawings
- [ ] Check the service lengths and FAQ answers match how you actually work

There are deliberately no testimonials, client logos, stats or awards yet. Add them only once they are real.
