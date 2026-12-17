# Ardyn Interiors — website

Multi-page marketing site for **Ardyn Interiors**, a property styling studio
(interiors, outdoor living, property refreshes, vacation and rental properties).
Plain HTML + assets, no build step. Hosted free on **GitHub Pages**.

## Files
- `index.html` — home. Other pages: `services.html`, `interior-styling.html`,
  `outdoor-living.html`, `property-refresh.html`, `hospitality.html`,
  `portfolio.html`, `black-rock-residence.html` (case study), `process.html`,
  `about.html`, `styling-notes.html` (journal), `contact.html`, plus one page per
  article in Styling Notes (e.g. `what-does-a-property-stylist-do.html`).
- `sitemap.xml`, `robots.txt` — for search engines.
- `assets/site.css` and `assets/site.js` — shared styles and scripts for every page.
  The header and footer are repeated in each page, so a nav change means editing every file.
- `assets/` — curated project photos + designer portrait.
- `assets/video/` — muted looping hero video (from the portfolio film) + poster.
- `assets/lake-havasu/` — The Black Rock Residence featured project (6 photos, paired so each row matches orientation).
- `assets/outdoors/` — Outdoor Spaces landscaping photos (6, processed from RAW).
- `.nojekyll` — serve files as-is on GitHub Pages.

## Brand
- Colors: deep teal-navy `#1C2A32`, warm greige `#9D9486`, gold `#DAB473`, cream `#F1EDE6`.
- Type: Cormorant Garamond (headings) + Jost (UI/body, standing in for the brand's "Now").

## Preview locally
```
python3 -m http.server 8000
```
Then open http://localhost:8000

## Live
GitHub Pages: https://mc4293.github.io/ardyn-interiors/

## Still to add (real info — currently placeholders)
Search the `*.html` files for `[` to find: phone, email,
Instagram handle, budget ranges on the contact form, the Black Rock case study's
vision/challenge/testimonial.
The hero uses the first 15s of the portfolio film; a narrative video piece is
in production and can be swapped in when ready.

## SEO
Every page has its own title, meta description, canonical URL, Open Graph and
Twitter tags. Home has `ProfessionalService` structured data; articles have
`BlogPosting` + breadcrumb data. Canonicals, `og:image`, and `sitemap.xml` use
`https://mc4293.github.io/ardyn-interiors/` — **switch them to the custom domain
when it's connected** (and `robots.txt` only takes effect at a domain root).

## Stock imagery
- Outdoor Living hero and the patio article image use a free, landscaping-focused Pexels photo by
  hello aesthe (pexels.com/photo/17893369), loaded from Pexels' image CDN.
  Swap in Gina's own outdoor photos once there's a strong one.
