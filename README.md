# kebafaye.github.io

Portfolio of Kéba Faye, Odoo Technical Consultant & ERP Project Manager (Dakar).

Static site published by GitHub Pages from the `main` branch. No build step, no dependencies.

| File | Role |
|---|---|
| `index.html` | Content, semantic HTML, SEO, Open Graph, Twitter Cards, JSON-LD Person, project dialogs |
| `style.css` | Design system (tokens at the top: colors, type, spacing, radii, motion) and responsive layouts |
| `main.js` | Reveals, active-section tracking, mobile menu, dialogs, pointer effects, hero canvas |
| `assets/` | Portrait, client logos, project visuals, tech icon sprite (`icons.svg`), favicon, OG image |
| `robots.txt`, `sitemap.xml`, `.nojekyll` | Indexing and GitHub Pages config |

## Deploy
Commit to `main` and push. GitHub Pages republishes in about a minute.
After editing `style.css` or `main.js`, bump the `?v=` number in `index.html` so browsers fetch the new files.

## Update content
- Portrait: replace `assets/photo.jpg` and `assets/photo.webp` (4:5 ratio).
- Client logos: add the file to `assets/logos/` and an `<li><img></li>` in the Experience section.
- Tech icons come from Simple Icons (CC0), stored as symbols in `assets/icons.svg`.
