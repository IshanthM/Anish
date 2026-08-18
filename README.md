# For Fun FC — website

A three-page site for **For Fun FC**, a nonprofit building a safe, welcoming community for
disabled people and giving that community a place to enjoy sport and recreation.

React + Vite + Framer Motion. Dark charcoal canvas with a green accent.

## Running it

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>. `npm run build` produces a static `dist/` you can host
anywhere; `npm run preview` serves that build.

## Files

| Path | Purpose |
|---|---|
| `src/App.jsx` | Shell: header, routed page, footer, `<MotionConfig>` |
| `src/router.jsx` | Hash router (`#home`, `#volunteering`, `#contact`) |
| `src/motion/useCalmMotion.jsx` | **Shared** motion preference — OS setting + on-page toggle |
| `src/components/PinnedSlides.jsx` | The scroll-pinned slide sequence, plus its static twin |
| `src/components/Reveal.jsx` | In-view reveal primitive |
| `src/pages/` | Home, Volunteering, Contact |
| `src/styles/tokens.css` | Palette, type and geometry tokens |

The previous vanilla HTML/CSS/JS build is not in the working tree, but it is preserved in the
first commit and can be restored at any time:

```bash
git checkout 7d84cb7 -- legacy/
```

## Motion, and how to turn it off

The site defaults to full motion: a parallax hero, in-view reveal cascades, page transitions, and
a section that pins to the viewport while four numbered slides advance with the scroll.

Scroll-pinning is a known vestibular-disorder trigger, and this site is specifically for disabled
people, so the calm path is a **designed alternative rather than a fallback**:

- `prefers-reduced-motion: reduce` at the OS level turns it on automatically.
- A **Motion on/off toggle** sits in the header for anyone who wants to calm the site without
  changing a system setting. The choice persists in `localStorage`.
- In calm mode the pinned section renders as a plain numbered list with no sticky positioning at
  all, and reveal components render as ordinary markup — so no content can be left invisible by a
  disabled animation.

Two implementation notes worth keeping if you edit this:

- `useCalmMotion` **must** stay a shared context. When it was a per-component hook, each component
  held its own copy of the preference and the toggle only updated the toggle button.
- The `useScroll` calls pass `layoutEffect: false`. Without it, React StrictMode's double mount
  leaves the scroll tracker measuring a detached element and scroll progress freezes.

## Accessibility

- Semantic landmarks, one `<h1>` per page, skip link.
- Every navigation moves focus to the new page's heading and announces it in a live region.
- Contrast measured in-browser across 109 text elements: **zero failures** against WCAG AA.
- Hidden slides in the pinned section are marked `inert`, so focus never lands on invisible
  content. The numbered indicators are real buttons that jump to a slide, so the sequence is
  operable without scrolling.
- Verified no horizontal overflow at 375, 768 and 1440px across all three pages.
- The active nav link is marked with a border as well as colour, never colour alone.

## Placeholders

Nothing here pretends to be finished when it isn't:

- **Images** — `<PlaceholderImage>` renders a labelled, correctly-proportioned box. Pass `src` and
  `alt` to swap in a real photograph; that is the only change needed per slot.
- **Volunteering links** — each of the four role cards is written out separately in
  `src/pages/Volunteering.jsx` with its own `TODO: replace with real volunteering link` comment
  directly above it. They carry a visible PLACEHOLDER chip and do not navigate; clicking one
  announces that sign-up isn't available yet. Pass a real `href` to an `<OppCard>` and it leaves
  placeholder mode automatically — the chip, the click-blocking and the screen-reader warning all
  fall away with it.
- **Statistics** — the homepage stat strip shows `—` rather than invented numbers.
- **Footer copyright** — marked as a placeholder line.

## Real content

The only real contact details are the ones supplied:

- Email — `itsmesupermanontheddm@gmail.com`
- Phone — `984-302-4627` (`tel:9843024627`)

No other addresses, staff names or figures have been invented, and there is no donation or payment
functionality.

## Design direction

Layout and motion patterns are adapted from a Framer-built reference site (d5renovationdubai.com):
full-bleed hero, mono uppercase micro-labels, light display type with tight negative tracking,
mostly-sharp corners, and the pinned numbered-slide sequence. The palette is For Fun FC's own green
on charcoal, and all copy, components and imagery are original to this site.
