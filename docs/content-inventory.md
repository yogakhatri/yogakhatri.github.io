# Portfolio 2.0 content review

Reviewed: 12 October 2026. This is an editorial record, not a claim that every project has been independently tested.

## Hosting decision

Use `https://yogakhatri.github.io` as the primary origin because the existing repository, canonical URLs and sitemap target that domain. GitHub Pages receives the static `dist/` artifact through Actions. Vercel can build the same repository with `vercel.json`. `SITE_URL` can override the canonical origin at build time if the owner deliberately changes the primary host. Do not index two hosts as separate primary sites.

## Featured work

| Project | Evidence inspected | Publication decision |
| --- | --- | --- |
| ApplianceAdda | Live homepage; local `smart-appliance-india/package.json` and methodology source | Feature with real screenshot, 17 publicly visible categories and evidence/eligibility architecture. Omit changing model counts and unmeasured business outcomes. |
| TravelMore | Live homepage; local `travel-more-2026/package.json` | Feature current Next.js/TypeScript product, not the old HTML/CSS description. Eight destination hubs are publicly linked. No booking or revenue claims. |
| ExpenseFlow | Local README, Go configuration, PWA source and MIT license; public GitHub repository verified by HTTP status and repository identity metadata | Feature confirmed implementation. Screenshot uses actual app UI with empty fixture metadata. No personal data or unverified public demo link. Include the confirmed public repository. |
| NSE Research Engine | Public repository README and directory structure | Feature the Python/Streamlit research pipeline, offline demo and limitations. Screenshot shows its public repository; no investment-performance claims. |
| USB Rescue | Supplied ZIP including wizard, guides, tests, scripts and license | Publish as a guide, tool and case study. Preserve the upstream content, risk gates and attribution. Link the portfolio and full documentation. |

Live evidence:

- https://applianceadda.in/
- https://applianceadda.in/methodology
- https://www.travelmore.net.in/
- https://github.com/yogakhatri/expenseflow
- https://github.com/yogakhatri/nse_screener
- https://github.com/yogakhatri/upstox-token-generator

## Retained and omitted material

- Retain Jai Sundha Mata and Learn Alphabets in the earlier-work directory. Their demo URLs both returned HTTP 200 during the final check; they remain earlier work rather than flagship projects.
- Remove the old “3+ years”, “10+ projects” and “5+ client outcomes” counters because no supporting records were supplied.
- Omit the old client testimonial and education/employment claims until provenance is confirmed.
- Retain relevant Angular, NestJS, Node.js and MongoDB capabilities as owner-supplied experience from the strategy; recent project links illustrate the domain, not proof that every listed technology is used in that project.
- Add Go and Cloudflare D1 based on the inspected ExpenseFlow implementation.
- Do not feature alpha-1, Meesho Image Generator or other undocumented projects merely to fill the directory.
- Upstox is listed with a documentation-review status. Its README has placeholder setup paths and references files that were not visible in its root listing. It is not described as verified secure or ready for production.
- Keep the existing email `thebotnet@duck.com` and social URLs. Use direct contact links; delivery to the third-party contact form was not established, so no success claim is shown.

## USB Rescue integration and technical review

The supplied ZIP is the source artifact. Original MIT license, project documentation, diagnostics and tests remain in `public/usb-rescue/`. No proprietary binaries are present. Integration changes add portfolio navigation, keyboard-focusable command blocks, decorative-arrow semantics and heading focus after wizard choices. CommonJS metadata preserves the original test runner. Build output adds canonical URLs and a favicon without changing repair instructions or wizard decisions.

The project documents 22 symptom paths, an observation-first flow, English/Hindi UI, desktop OS instructions and phone/TV support. The Innostor case records an owner-reported outcome; it does not establish durability or tool safety. Optional scripts are described as read-only inspection; this implementation does not execute them on a user's devices.

The guide hub links to the original source list and software verification policy. Links to controller utilities remain historical references, not endorsed executable downloads. Exact third-party download availability, malware safety and hardware compatibility cannot be established from a static integration review.

Validation covers site navigation, readable risk labels, Hindi switching, unknown-disk help and blocked destructive progression when files are not backed up. It does not claim that physical repair procedures were tested on actual USB devices. No `lastTested` hardware date is invented.

## Legacy URLs

The homepage retains `#hero`, `#about`, `#skills`, `#projects`, `#contact`, `#main` and `#navbar`. `#testimonials` now lands at the About preview without publishing an unsupported quotation. Current project and guide image URLs remain available; unreferenced pre-redesign image assets were removed in the final cleanup. All new primary pages are actual directories, so clean URLs work on static hosting without a server router.

## Write-protection v2 source update

Imported from the owner's `usb-rescue-write-protection-complete-v2 (1).zip`. Loose `write-protected.md` and `repair-coverage-audit.md` were compared byte-for-byte with ZIP documents and match. The supplied material is source content, not authorization to operate disks or run/download repair utilities.

Adds a dedicated English/Hindi wizard, a full portfolio article, six original case screenshots, Hindi documentation and an evidence audit. The original general guide links to the expanded article; the USB case study and tool directory expose the new material. Both published guides link to each other.

The source audit distinguishes observed, tried, suggested and reported results. The photographed MPTool profile `EC1E98AF84CD` differs from the raw ChipGenius ID `EC5E98AF84CD`; equivalence is not established. Final successful settings are reported rather than pictured, and no post-repair longevity evidence is supplied. These limitations remain visible.

The import preserves local navigation and accessibility patches. Additional changes make the dedicated wizard move focus to new questions, retain focus when toggling controller confirmation, expose scrollable commands and reference tables to keyboards, update document language, localize risk labels and provide a written fallback without JavaScript. The symptom-count typo and nested route label are corrected, and success claims are attributed to the owner.

## 13 October 2026 presentation update

The four featured projects remain unchanged in scope. NSE now uses a screenshot of its actual Streamlit research table, generated with the repository’s documented `make demo-run` workflow and bundled 20-stock fixture at source commit `9f2e919a7865e64f34e7e34932fde53a9bee858a`. The fixture run retains its upstream demo date (2099-12-31); no current market-data claim is made. The caption explicitly identifies sample data. No changes to the research engine or scoring were made.

Home merges capabilities and About into one section and moves Guides/Open Source discovery to the Work page and footer. Existing guide pages, case-study routes and home anchors remain. The About toolkit also retains its `#skills` anchor. Contact details and optional résumé URL live in `content/site.json`. The former related-project links on skill groups are removed to avoid implying that every listed technology is demonstrated by that project.
