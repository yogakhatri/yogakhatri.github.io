# Portfolio 2.0 verification

Date: 12 October 2026. Status: implemented and verified locally; not pushed or deployed by this task.

## Initial portfolio verification

| Check | Result |
| --- | --- |
| `npm run build` | 55 HTML pages, five project case studies and one Markdown guide generated successfully. |
| `npm run check` | All generated HTML local links, fragments, assets, social images, canonical metadata, sitemap coverage and frontend asset budgets pass. |
| `npm test` | Five content-publishing tests pass, including malformed metadata, duplicate heading IDs, warning preservation and unsafe URL rejection. |
| Imported USB wizard smoke test | 22 symptom paths × four device families; observation-first routing, unsure path, OS inspection, no-backup guard and Hindi switching pass in the supplied mock DOM. |
| Browser responsive checks | 15 representative pages × 360px, 768px and 1440px; no horizontal overflow, broken images, failed requests or uncaught browser exceptions. |
| Browser interactions | Mobile menu, Escape/focus return, theme persistence, system-theme changes, keyboard skip link and code copying pass. |
| USB browser checks | Observation path, unknown-disk help, Hindi switching, question focus and blocked risky progression without backup pass. |
| No-JavaScript checks | Primary navigation and guide article remain accessible; USB wizard provides documentation fallback. |
| axe WCAG A/AA audit | Zero automated violations across 11 representative routes in both themes at 360px (22 page/theme combinations). This is not a claim of complete WCAG conformance. |

Browser QA used the installed Chrome browser with Playwright. Screenshots were visually reviewed in desktop light mode, desktop dark mode and mobile light mode. The build-time parser and static generation are the only publishing additions; no visitor framework, backend or database is needed.

The initial accessibility audit identified keyboard-inaccessible horizontally scrolling command blocks. Those were fixed in the guide renderer and imported USB documentation, then rechecked. Wizard arrows are now decorative for screen readers, and each new question receives focus after a choice. The initial browser test also needed to wait for asynchronous system-theme events; the corrected check passes.

## Initial portfolio local mobile Lighthouse

Lighthouse 13.5.0, default mobile configuration, local HTTP preview. One measured run per page after functional/accessibility fixes.

| Page | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 100 | 1.2 s | 0 ms | 0 |
| USB guide | 100 | 100 | 100 | 100 | 1.1 s | 0 ms | 0 |

These are local synthetic results, not field Core Web Vitals or a guarantee of deployed scores. Recheck PageSpeed Insights on the chosen public host after deployment.

## Project link review

ApplianceAdda, its methodology, TravelMore, NSE Research and Upstox have public pages. Final direct checks confirmed HTTP 200 for both earlier project demos and ExpenseFlow. ExpenseFlow's returned page title and GitHub repository metadata identify `yogakhatri/expenseflow`; that verified source link is included. A public ExpenseFlow demo remains unverified and is omitted. LinkedIn blocks automated inspection, so the owner's existing profile URL is retained without claiming a successful automated check.

Original USB documentation includes historical controller-software references. Their presence is not an endorsement of third-party executables; no proprietary downloads are bundled or represented as verified safe.

## Release notes and remaining owner decisions

- GitHub Pages is the canonical origin. Configure repository Pages to use GitHub Actions before deployment; Vercel support is also provided.
- Changes are local. Pushing, publishing and enabling repository hosting settings were not performed.
- The existing contact email is retained as a direct mail link. Mail delivery and account ownership were not tested by sending a message.
- Unsupported numeric experience claims, the testimonial and education/employment details are omitted pending evidence.
- The USB interface and data-safety decisions were tested in software; physical USB repair instructions were not validated on hardware.
- There are now two published guides. Filters, full-text search and analytics remain deferred until content size or usage makes them useful; related-guide support and automatic latest-guide lists are ready.

## Reproduce

Run `npm test`, `npm run build` and `npm run check`, then start `npm run serve`.

With Playwright and Chromium available, run `npm run check:browser`. Optional environment variables are documented in the main README. Browser artifacts and Lighthouse JSON reports remain in ignored `artifacts/` locally. QA dependencies were installed in a temporary directory and were not added to the portfolio.

## Write-protection v2 update — 12 October 2026

The following checks apply to the imported v2 update. Earlier Lighthouse scores above describe the initial portfolio and are not new measurements of these added pages.

- Build produces 59 HTML pages, five project case studies and two published Markdown guides.
- Static validation covers all generated pages, local links/fragments/assets, canonical metadata, sitemap coverage and frontend asset budgets.
- Both imported wizard smoke suites run in `npm test`, alongside the five content-publishing tests.

The website update did not execute repair commands or validate repair outcomes on hardware. No deployment or remote publication was performed.

- Browser checks pass for 20 routes at 360px, 768px and 1440px, with no overflow, failed responses or uncaught exceptions. Navigation, themes, keyboard interactions and both no-JavaScript fallbacks pass.
- Dedicated wizard checks verify the general-flow redirect, Windows/macOS/Linux backup gates, controller confirmation and revocation, mismatch stopping, restart clearing approvals, Hindi document language/risk labels, copying and focus retention. No commands are executed by these tests.
- The new-page axe audit reports zero automated WCAG A/AA violations across six route/theme combinations plus the controller-confirmed wizard state. Two scrollable imported reference tables were made keyboard-focusable before the passing audit. This is not a claim of complete WCAG conformance.
- The imported static checker passes for 45 USB HTML pages, 650 internal links, all 22 symptom guides, shell syntax, JavaScript syntax and the software manifest. Run `python3 public/usb-rescue/tests/check_repo.py --site-root dist` after building.

Screenshots and the v2 accessibility report are in ignored `artifacts/`. A related-guide card required narrowing the no-JavaScript article assertion to the main prose article; the final check passes.
