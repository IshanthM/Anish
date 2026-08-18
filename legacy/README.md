# For Fun FC — website

A three-page site for **For Fun FC**, a nonprofit building a safe, welcoming community for
disabled people and giving that community a place to enjoy sport and recreation.

Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies, no external requests —
drop the folder on GitHub Pages, Netlify, or any static host and it works.

## Files

| File | Purpose |
|---|---|
| `index.html` | All three pages as `<section class="page">` blocks: `#home`, `#volunteering`, `#contact` |
| `styles.css` | Design system, layout, animations, reduced-motion and forced-colors handling |
| `app.js` | ~100-line hash router: page switching, focus management, live-region announcements |

## Running it

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 5173
```

Then visit <http://localhost:5173>.

## How navigation works

Sections are shown and hidden by a tiny hash router, so moving between pages never reloads
the document. Each route change:

- swaps the visible `.page` and replays a fade/slide entrance,
- moves keyboard focus to the new page's `<h1>`,
- announces the page in a polite live region,
- sets `aria-current="page"` on the matching nav link (backed up with a border, not colour alone),
- updates `document.title`.

Because the routes are real fragments (`#home`, `#volunteering`, `#contact`), the browser's own
back/forward buttons work, and every page is directly linkable. If JavaScript is unavailable, a
`<noscript>` rule reveals all three sections so no content is ever unreachable.

## Accessibility notes

- Semantic landmarks (`<header> <nav> <main> <footer>`), one `<h1>` per page, skip link.
- All interactive elements are keyboard operable with a visible 3px focus ring; no `outline: none`.
- Text/background contrast measured in-browser: lowest pair is **5.13:1** (AA needs 4.5:1).
- `prefers-reduced-motion: reduce` disables every animation, transition and hover transform.
- `forced-colors: active` restores borders for Windows high-contrast mode.
- Base font size 17px; nothing relies on colour alone.
- All graphics are inline SVG marked `aria-hidden="true"` — decorative, so screen readers skip them.
  There are no content images, so no `alt` text is required.

## Placeholders (deliberately obvious)

- The four volunteering opportunity buttons use `href="#"`, carry a visible **PLACEHOLDER** chip,
  and are preceded by `<!-- TODO: replace with real volunteering link -->` in the markup.
  Clicking one does not navigate; it announces that sign-up isn't available yet.
- The footer copyright line is marked as a placeholder with its own `TODO` comment.

## Real content

The only real contact details on the site are the ones supplied:

- Email — `itsmesupermanontheddm@gmail.com` (`mailto:` link)
- Phone — `984-302-4627` (`tel:9843024627`)

No other addresses, staff names, or contact routes have been invented, and there is no
donation or payment functionality.

## Design direction

Visual direction adapted from a "Home Care Service Website" concept by tubik (scraped with
Firecrawl for reference only): warm off-white canvas, oversized tight-tracked display type,
pill-shaped navigation and buttons, and a cluster of large rounded deep-green cards with a
device-style panel overhanging the middle. The palette is For Fun FC's own green-and-white,
and all copy, structure, and components are original to this site.
