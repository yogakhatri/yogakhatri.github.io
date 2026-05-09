# Yogesh Khatri Portfolio

## Project Overview
Static portfolio website for Yogesh Khatri, designed for GitHub Pages with a dependency-free frontend and fast mobile-first delivery.

## Tech Stack
- HTML5 for semantic structure and SEO metadata.
- CSS3 for responsive layout, visual design, animations, and reduced-motion support.
- Vanilla JavaScript for progressive enhancement: mobile navigation, reveal states, active section tracking, counters, contact feedback, and desktop canvas particles.
- Local WebP/SVG assets stored in `images/`.
- Node.js 24 for the dependency-free static validation script.

## Current Status
- Rebuilt the portfolio as a maintainable static site with separate `index.html`, `style.css`, and `index.js`.
- Improved mobile navigation, responsive project cards, accessible skip link, native contact validation, current-year footer, and reduced-motion behavior.
- Added SEO/social metadata, canonical URL, lazy-loaded project images, explicit image dimensions, and no external runtime dependencies.
- Added crawl-friendly SEO support: robots directives, Open Graph/Twitter metadata, JSON-LD structured data, `robots.txt`, and `sitemap.xml`.
- Added `npm run check` to validate key handoff risks: missing local assets, duplicate IDs, required stylesheet/script references, mobile CSS coverage, JSDoc presence, and SEO crawl basics.
- Added `npm run serve` for local preview at `http://localhost:4173`.

## Pending Tasks
- Run a real PageSpeed Insights audit against the deployed GitHub Pages URL after pushing changes.
- Replace project copy, metrics, and contact email if any portfolio facts need updating.
- Add a favicon and a dedicated Open Graph image if you want stronger link previews.
- Consider adding a downloadable resume only after the final PDF is ready and optimized.
- Submit `https://yogakhatri.github.io/sitemap.xml` in Google Search Console after deployment.

## Action Items for User
- Verify the FormSubmit recipient `thebotnet@duck.com` is correct and confirmed with FormSubmit.
- Deploy to GitHub Pages, then test the live URL on PageSpeed Insights because local scores do not capture GitHub Pages CDN behavior.
- Verify the canonical live URL is exactly `https://yogakhatri.github.io/`; update `index.html`, `robots.txt`, and `sitemap.xml` together if the domain changes.
- Keep screenshots in `images/` compressed as WebP and update their `width`/`height` attributes in `index.html` when replacing them.
- Before publishing future edits, run:

```bash
npm run check
```

For local preview:

```bash
npm run serve
```
