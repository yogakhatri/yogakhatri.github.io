# Portfolio redesign validation

13 October 2026. Implemented and verified locally. Changes have not been committed, pushed or deployed.

## Result

The homepage now has four sections instead of eight. Contact is visible in the hero, the navigation is Work / About / Contact, and Guides and Open Source remain discoverable in the footer and Work directory. All 59 HTML pages and five case-study paths remain available. Technical content and USB risk gates are retained.

A shared project card now has an authentic screenshot, concise description, at most three technologies and explicit case-study plus live/source actions. Featured work is separated from smaller tools and earlier experiments. About uses a short profile and a compact shared expertise list. Contact prioritizes email with an optional clipboard action. Dark mode is the new-visitor default; saved light/system preferences and no-JavaScript navigation still work.

## Before and after

Full-page screenshots were captured for Home, Work, About, Contact, Guides, Open Source, all five case studies and the USB troubleshooting article: 12 routes × five viewports × two versions, 120 captures. Each version also has a `metrics.json`. Baseline includes the live Vercel homepage. Final captures use the actual local production build, reduced motion and dark theme.

| Viewport | Before home | After home | Reduction |
| --- | --- | --- | --- |
| 360 × 800 | 6,871px | 4,082px | 41% |
| 390 × 844 | 6,818px | 4,117px | 40% |
| 768 × 1024 | 5,214px | 2,663px | 49% |
| 1440 × 900 | 5,323px | 2,954px | 45% |
| 1920 × 1080 | 5,323px | 2,954px | 45% |

Desktop header height decreased from 87px to 73px; mobile from 75px to 65px. No horizontal overflow or broken images remains in the final 60 capture combinations. Final browser regression checks additionally cover 20 routes × five widths.

Visual review covered hero wrapping, content alignment, first-project visibility, screenshot crops, card proportions, typography, contact prominence, mobile menu, focus outlines, hover borders and footer wrapping. An intermediate 768px About grid overflow was fixed by using proportional columns; the toolkit panel now sizes to its content. Lighthouse exposed a small mobile navigation shift: setting the enhanced layout in the synchronous before-paint script removed it. The final measured home CLS is zero.

Extra screenshots include mobile menu open, keyboard focus, desktop card hover and light mode on desktop and phone. Evidence is local in ignored `artifacts/redesign/`; it is not included in the deployed website.

## Performance and accessibility

Lighthouse 13.5.0, default simulated mobile configuration, local HTTP production build, installed Chrome. These are synthetic measurements, not field Core Web Vitals or deployed guarantees.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 100 | 1.2s | 0ms | 0 |
| USB troubleshooting guide | 100 | 100 | 100 | 100 | 1.1s | 0ms | 0 |

Reports: `artifacts/redesign/lighthouse-home.json`, `lighthouse-guide.json`.

Axe WCAG A/AA rules (including WCAG 2.1/2.2 tags where available) found zero automated violations on 13 principal portfolio routes in both themes at 360px, plus an open mobile-menu state (27 checks). This does not establish full WCAG conformance. Results: `artifacts/redesign/accessibility.json`. Text contrast, focus presentation and keyboard use were also reviewed. INP requires representative real-user interaction data and is not established by the Lighthouse TBT measurement.

Responsive images retain dimensions and 600px/1200px WebP sources, with corrected card `sizes`. Offscreen project media is lazy loaded. The NSE screenshot is its real Streamlit interface from the documented offline fixture workflow; its caption distinguishes sample data from current research. No framework, fonts, runtime libraries, backend or CMS were added. Temporary QA dependencies were installed outside the repository.

## Validation results

- `npm run build`: 59 HTML pages, five case studies, two Markdown guides.
- `npm run check`: local links, fragments, images/assets, metadata, JSON-LD parsing, sitemap coverage and frontend asset budgets pass on every generated page.
- `npm test`: all five content tests and both imported USB wizard smoke suites pass.
- `python3 public/usb-rescue/tests/check_repo.py --site-root dist`: 45 USB HTML pages, 650 internal links, 22 symptom guides, scripts and manifest pass.
- `npm run check:browser`: 20 routes at 360, 390, 768, 1440 and 1920px pass; no overflow, broken images, unexpected failed responses or uncaught exceptions. Menu selection/Escape/focus return, theme persistence/system changes, keyboard skip link, code/email copy, visible hero contact, legacy anchors, no-JavaScript navigation and both USB wizards pass. An intentionally missing route returns HTTP 404.
- `npm run check:visual`: 60 full-page captures at the exact requested viewport dimensions pass layout/image checks.
- Changed JavaScript files pass `node --check`; `git diff --check` passes. The repository has no separate lint or TypeScript check command, and no new linter was added.

## External links

All 32 distinct external anchor destinations in the generated HTML were checked by HTTP GET with redirects. Twenty-nine returned HTTP 200. All featured project demos, repositories and earlier-work demos returned 200.

| Destination | Observed result | Treatment |
| --- | --- | --- |
| Existing LinkedIn profile | HTTP 999 on the first check, 429 on the complete check | Automated inspection blocked/rate-limited; retained owner-supplied URL. |
| `https://www.usbdev.ru/?wpfb_dl=10274` | HTTP 500 on both checks | Preserved historical guide reference; currently unreachable in this check. |
| `https://www.mydigit.cn/forum.php?mod=viewthread&tid=451926` | Connection timeout | Preserved historical USB source reference; not verified reachable. |

Complete results: `artifacts/redesign/all-external-links.json`. HTTP success alone does not prove download safety or software compatibility. No downloads or repair commands were executed. No email was sent to test mailbox delivery.

## Changed files and decisions

| Files | Purpose |
| --- | --- |
| `scripts/templates.mjs`, `scripts/build.mjs` | Reuse static rendering and shared components; four-section Home, shared expertise, simplified navigation/footer, clearer Work/About/Contact. Case-study and guide URLs remain. |
| `assets/style.css` | Readable design tokens, restrained surfaces/borders, proportional responsive grids, compact spacing; remove obsolete monogram, capability and principles layouts. |
| `assets/theme.js`, `assets/site.js` | Dark default with explicit theme choices; before-paint navigation layout; accessible email clipboard feedback. |
| `content/site.json`, `content/projects.json` | Central contact/skills/optional résumé; concise project stacks and accurate prototype/demo labels. |
| `public/images/nse-research*.webp`, `public/images/social-preview.png` | Genuine offline dashboard and current homepage previews. |
| `scripts/browser-check.cjs`, `scripts/capture-portfolio.cjs`, `package.json` | Five-width regressions and reproducible full-page capture command; no package dependencies. |
| `README.md`, `docs/content-inventory.md`, `docs/redesign-audit.md`, this report | Maintenance instructions, evidence provenance, findings and current validation. |

## Remaining owner input and release limits

The existing `thebotnet@duck.com` address is retained until a replacement is confirmed. The optional résumé field is `null`; no unverified résumé link, portrait or hiring-availability claim is shown. A résumé or authentic photograph can be supplied later.

The configured GitHub Pages canonical origin is preserved. Vercel still uses the same `dist/` build; `SITE_URL` is the existing explicit primary-origin override. No hosting settings, remote Git state or deployment were changed. Recheck public-host performance and HTTP behavior after release.

## Reproduce

Run `npm test`, `npm run build`, `npm run check`, then `npm run serve`. With Playwright and Chrome available, run `npm run check:browser` and `npm run check:visual`. Use `PLAYWRIGHT_MODULE`, `CHROME_EXECUTABLE` and optionally `BASE_URL` for an existing installation as described in the README. Captures are full-page; the viewport dimensions above control their layout rather than constraining their final image height.

## Final cleanup — 13 October 2026

Removed the unused root image duplicates, six obsolete public image assets, two unreferenced USB homepage previews, and the superseded standalone browser test. These 15 source files total 1,484,758 bytes. Removed unused design tokens, hidden theme-label markup and its updater, unreferenced classes/exports/site metadata, empty section-number markup and the unreachable Home navigation condition. Removed unused USB style groups (including the obsolete completion panel and child styles for a text-only inspection panel), a never-used disabled-button rule, 22 unused English/Hindi strings and the general wizard’s unreachable `clearflag` step (write protection already redirects to its dedicated guide).

Browser regressions and screenshot capture now have separate entry points; redundant screenshot generation/imports were removed from `check:browser`. The build excludes contributor-only USB tests and nested package metadata from the visitor artifact while retaining documented contributor tools in source. Active pages, content, safety gates, licenses, responsive media and legacy navigation anchors remain. Current before/after screenshots and validation reports remain available as review evidence.

Cleanup verification: production build, all static/content/USB tests, 100 browser route/width checks and 60 responsive captures pass. Asset references were rescanned: no unreferenced public images or obsolete CSS class groups remain. 13 superseded local QA files were pruned; current indexed before/after evidence remains under `artifacts/redesign/`.
