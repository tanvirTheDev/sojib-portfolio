# MD Sojib Miha — Portfolio

Next.js implementation of the UI/UX portfolio designed in Figma
(`My Portfolio Website`, file `cAZRBzOgKQXQxWW6aiXLbt`).

Scope: the two designed pages — **Home** and **About Me**. Responsive behaviour
is authored here; the Figma file only contains 1920px desktop frames.

## Stack

| Concern        | Choice                                              |
| -------------- | --------------------------------------------------- |
| Framework      | Next.js 16 (App Router, Turbopack)                  |
| Language       | TypeScript                                          |
| Styling        | Tailwind CSS v4 (`@theme` design tokens)            |
| Animation      | Motion (`motion/react`)                             |
| Smooth scroll  | Lenis, driven off Motion's rAF loop                 |
| Font           | Outfit via `next/font`                              |

## Design tokens

Pulled from Figma and declared once in [`src/app/globals.css`](src/app/globals.css),
which exposes them as real Tailwind utilities:

- `text-brand` `#e16309` · `text-ink` `#212121` · `text-muted` `#7d7d7d`
- `border-line` `#edeff3` · `bg-surface` `#f5f5f5` · `bg-well` `#f7f7f7`
- `rounded-nav|card|shell|media` — the 16 / 22 / 28 / 36 radius scale
- `shadow-nav|card|cta` · `ease-out-expo`
- `shell` — the 1720px content column · `card-wash` — the white → `#fafbf8` card gradient

## Motion

Shared primitives live in `src/components/motion/`:

| Component   | Role                                                  |
| ----------- | ----------------------------------------------------- |
| `SplitText` | Word-by-word reveal from behind a mask                |
| `Reveal`    | Section and grid entrances, staggered                 |
| `TiltCard`  | Pointer-tracked 3D tilt                               |
| `Magnetic`  | CTAs that lean toward the cursor                      |
| `Counter`   | Count-up on scroll into view                          |
| `Cursor`    | Trailing cursor with per-element states               |

Every one of them degrades to a static render under `prefers-reduced-motion`,
and Lenis is skipped entirely in that mode.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

### Visual checks

`scripts/shot.mjs` renders the running dev server at a chosen viewport so output
can be diffed against the Figma frames:

```bash
node scripts/shot.mjs / shots/home-1920.png 1920 true
```

## Status

- [x] Foundation — tokens, fonts, smooth scroll, motion primitives
- [x] Navigation + hero
- [ ] Bento grid, projects, services, process, pricing, testimonials, FAQ, contact, footer
- [ ] About page
- [ ] Responsive and accessibility pass
