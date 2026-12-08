# Munro Hill Studio website (first draft, 2026-12-07)

A one-page static site for munrohill.com: plain HTML and CSS, no build step.
Open `index.html` in a browser to view it. Nothing has been deployed.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home page: hero, styles and the start section |
| `work.html`, `service.html`, `how-it-works.html`, `pricing.html`, `faq.html`, `articles.html` | One page per nav item. Header, start section and footer are repeated in each page, so change them in every file |
| `styles.css` | Brand colors (all as variables at the top), fonts and layout |
| `assets/logo-*.svg`, `assets/hill-ink.svg`, `assets/mark.svg` | Copies of the files in `../Logos`, recolored to Ink (or Blush on dark) for the site |
| `assets/mark.svg` | The mark for the favicon and footer: the brushstroke hill alone (heavier small-size version from `Logos/Mark and hill`) |
| `MunroHill-website-for-Canva.pptx` | The same page as 8 slides, for importing into Canva |
| `preview/` | Screenshots of this draft |

## Draft markers

`<body class="show-guesses">` shows a dark banner and dashed Oak outlines
around every guessed value. Delete the class before launch.

Confirmed prices: $175 per room, $250 for open-plan spaces.

## Guesses and placeholders to confirm

| Item | Draft value | Source |
| --- | --- | --- |
| Turnaround | 7–10 business days | Doc's example |
| "Start your design" buttons | Jump to the start section; its button opens an Instagram DM to @munrohillstudio | Intake form and hello@ email do not exist yet |
| Email | munrohillstudio@gmail.com, shown only in the FAQ question box | hello@munrohill.com not set up yet |
| Portfolio | Three placeholder cards: own apartment and two concept rooms, with guessed descriptions | Portfolio not built yet |
| Styles strip | "Your style, not ours" with six styles: Scandinavian, Japandi, mid-century modern, warm minimal, vintage and eclectic, modern classic | Style list chosen for the draft |
| Voice | FAQ answers changed from "I" to studio voice ("Tell us…") | Notes: "I" only in client emails |
| Instagram and Pinterest links | instagram.com/munrohillstudio, pinterest.com/munrohillstudio | Handles from notes; URLs not checked |

## Before launch

1. Replace the guessed values above.
2. Add the intake form link to every "Start your design" button.
3. Replace portfolio placeholders with real images.
4. Choose hosting (for example Netlify, Cloudflare Pages or GitHub Pages) and point munrohill.com at it.
