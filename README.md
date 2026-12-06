# Yogesh Khatri — Portfolio 2.0

A static portfolio for full-stack development, independent products and automation, with project case studies and a Markdown guide publishing workflow.

## Run locally

Requires Node.js 24. No dependency installation is needed.

```sh
npm test
npm run build
npm run check
npm run serve
```

Open `http://localhost:4173`. `npm run dev` builds once and starts the preview; rebuild after editing content, then refresh the browser. The preview serves only `dist/`, not the repository or private source files.

## What Is Pending From Your Side (Owner Action Checklist)

All codebase changes, pages, 2-step form, Cloudflare backend function (`functions/api/lead.js`), privacy page, SEO/schema fixes, and redirects are built. Complete the manual setup items below in order to go live on your own `.com` domain:

### Step 1: Personal Assets & Direct Contact Channels
- [ ] **Portrait headshot:** Add a crisp portrait photo under `public/images/headshot.webp` (recommended `400×400` or square WebP), then set `"headshot"` in `content/site.json`:
  ```json
  "headshot": { "src": "/images/headshot.webp", "alt": "Portrait of Yogesh Khatri", "width": 400, "height": 400 }
  ```
- [ ] **60–90s product walkthrough video (optional):** Record a quick screen+voice walkthrough of `Shoonya Analyst`, `TravelMore Trips CMS`, and `InboxFoundry`, upload to YouTube (Unlisted/Public) or `public/videos/`, and set `"walkthroughVideo"` in `content/site.json`.
- [ ] **Cal.com 15-min booking link:** Create a free 15-minute event on Cal.com and paste the URL into `content/site.json` (`"bookingUrl"`).
- [ ] **Business WhatsApp number:** Paste your number with country code into `content/site.json` (`"whatsapp": "+9198XXXXXXXX"`).

### Step 2: Domain, Branded Email & Payment Accounts
- [ ] **Register `.com` domain:** Purchase your `.com` domain on Cloudflare Registrar (wholesale cost, free WHOIS privacy).
- [ ] **Set up Zoho Mail:** Configure custom domain email (e.g. `yogesh@yourdomain.com`) with SPF/DKIM/DMARC DNS records on Cloudflare, then update `"email"` in `content/site.json`.
- [ ] **Move demo worker subdomains (optional cleanup):** Map custom subdomains (e.g. `travelmore.yourdomain.com`, `wealthaxis.yourdomain.com`) instead of `*.khatriyoga.workers.dev` and update those two `live` URLs in `content/projects.json`.
- [ ] **Verify receiving payment accounts:** Complete KYC on Xflow / PayGlocal / Wise Business / Infinity for international USD/GBP/EUR invoices and confirm domestic INR UPI/bank details.

### Step 3: Cloudflare Pages, D1 Lead Database, Turnstile & Resend
- [ ] **Create Cloudflare Pages project:** Connect your GitHub repository with build command `npm run build && npm run check`, build output directory `dist`, and Node.js version `24`.
- [ ] **Create Cloudflare D1 database:** Create a D1 database (e.g. `portfolio-leads`), run `functions/schema.sql` against it (`wrangler d1 execute portfolio-leads --remote --file=functions/schema.sql`), and bind it in **Pages → Settings → Functions → Bindings** as variable name **`DB`**.
- [ ] **Set up Resend:** Verify your `.com` domain in Resend and create an API key.
- [ ] **Create Cloudflare Turnstile widget:** Create a Managed/Invisible Turnstile widget for your `.com` domain (plus `localhost` for local testing).
- [ ] **Add Cloudflare Pages environment secrets:**
  - `RESEND_API_KEY` = your Resend key
  - `RESEND_FROM` = `Yogesh Khatri <hello@yourdomain.com>` (verified domain sender)
  - `NOTIFY_EMAIL` = your Zoho Mail address (where new leads arrive)
  - `TURNSTILE_SECRET_KEY` = Turnstile secret key
  - `ALLOWED_ORIGIN` = `https://yourdomain.com` (optional extra origin lock)
- [ ] **Enable backend in `content/site.json`:** Set `"leadEndpoint": "/api/lead"` and `"turnstileSiteKey": "<your-public-sitekey>"`.

### Step 4: `.com` Launch, Redirects & Google Search Console
- [ ] **Set primary origin & clean commercial sitemap:** In `content/site.json`, update `"url": "https://yourdomain.com"` and set `"excludeLegacyUsbFromSitemap": true` (keeps `/usb-rescue/` live for users without diluting your commercial software sitemap).
- [ ] **Test live end-to-end before announcing:** Submit Step 1 and Step 2 on `/contact/`, verify D1 row insertion + Resend notification + Turnstile check, and confirm mobile usability.
- [ ] **Redirect old `vercel.app` host:** In `vercel.json`, replace legacy route redirects with a 1:1 catch-all `301` redirect to `https://yourdomain.com/:path*` (`"permanent": true`), then submit **Change of Address** for `vercel.app` in Google Search Console (only if `vercel.app` was indexed).
- [ ] **Update `yogakhatri.github.io` mirror:** Because GitHub Pages does not support HTTP `301` redirects on `*.github.io`, deploy `github.io` with `SITE_URL=https://yourdomain.com` and `SITE_NOINDEX=1` (do **not** run Search Console Change of Address from `github.io`).
- [ ] **Verify Google Indexing & Analytics:**
  - Paste your Search Console verification token into `"googleVerification"` in `content/site.json`.
  - Submit `https://yourdomain.com/sitemap.xml` in Google Search Console and run **URL Inspection** + **Rich Results Test** on `/`, `/services/`, `/broker-api-trading-apps/`, `/chrome-extensions/`, `/fast-seo-websites/`, `/travel-cms-automation/`, `/about/`, `/contact/`, and `/privacy/`.
  - Optionally add `"clarityId"` in `content/site.json` for Microsoft Clarity heatmaps/recordings (automatically skips visitors with DNT/GPC enabled).
  - Run PageSpeed Insights against live URLs to confirm field Core Web Vitals.

## Structure

- `content/site.json` — identity, canonical origin, optional add-later integrations (WhatsApp, Cal.com, Cloudflare `/api/lead`, Turnstile, headshot, walkthrough video, Clarity, Search Console), and skills.
- `content/services.json` — 3 homepage solution pillars.
- `content/verticals.json` — 4 dedicated vertical landing pages (`/broker-api-trading-apps/`, `/chrome-extensions/`, `/fast-seo-websites/`, `/travel-cms-automation/`).
- `content/pricing.json` — INR/USD 3-tier pricing and third-party running cost breakdown.
- `content/projects.json` — project cards and case studies.
- `content/tools.json` — curated tool listings.
- `content/archive.json` — earlier work.
- `content/guides/*.md` — guides with publication metadata.
- `functions/api/lead.js` & `functions/schema.sql` — Cloudflare Pages Function + D1 schema for 2-step Save-First / Enrich-Second lead capture with Turnstile & Resend.
- `assets/` — shared design, theme and progressive enhancement scripts.
- `public/` — screenshots, favicon, `_headers`, `_redirects`, and the imported USB Rescue project. Contributor tests and package metadata are excluded from `dist/`.
- `scripts/build.mjs` — static generation; `dist/` is disposable build output.
- `vendor/marked/` — licensed Marked 17.0.5 parser, used only at build time.
- `docs/content-inventory.md` — evidence, omitted claims and hosting decisions.
- `docs/validation.md` — local verification results and remaining release checks.

## Portfolio presentation & add-later config (`content/site.json`)

The homepage has three focused sections: a compact hero with an interactive 3-pillar solution explorer (including code rescue for existing apps), a production-reliability trust section with a concise pricing teaser linking to `/services/#pricing`, and a 2-step project brief form with a `/privacy/` notice. Primary navigation is Solutions, Work, About and Contact; four dedicated vertical pages (`/broker-api-trading-apps/`, `/chrome-extensions/`, `/fast-seo-websites/`, `/travel-cms-automation/`), Privacy, Guides and Open Source remain discoverable in Solutions and the footer.

Dark mode is the default for a new visitor. The theme control cycles through system, light and dark, preserving an explicit preference. Design and spacing tokens live in `assets/style.css`; no external font or animation library is loaded.

### Optional fields in `content/site.json` (ready to fill in anytime)

- `url` — Primary origin (override with `SITE_URL=https://yourdomain.com` at build time when migrating).
- `email` — Update from Gmail to your Zoho Mail `.com` address once ready.
- `whatsapp` — International number (e.g. `"+9198XXXXXXXX"`) to reveal pre-filled WhatsApp CTAs.
- `bookingUrl` — Your 15-minute Cal.com booking URL.
- `leadEndpoint` — Set to `"/api/lead"` when deploying to Cloudflare Pages with `functions/api/lead.js` + D1 + Resend (`RESEND_API_KEY`, `RESEND_FROM`, `NOTIFY_EMAIL`, `TURNSTILE_SECRET_KEY`).
- `turnstileSiteKey` — Cloudflare Turnstile public site key for the 2-step form.
- `headshot` — `null`, or `{ "src": "/images/headshot.webp", "alt": "Portrait of Yogesh Khatri", "width": 400, "height": 400 }` (also populates `Person.image` JSON-LD).
- `walkthroughVideo` — `null`, or `{ "url": "https://www.youtube.com/watch?v=...", "poster": "/images/shoonya-analyst.jpg", "title": "Product walkthrough", "duration": "75s" }` (renders a zero-LCP click-to-play facade).
- `clarityId` — Microsoft Clarity project ID (loads deferred after page load).
- `googleVerification` — Google Search Console verification token.
- `excludeLegacyUsbFromSitemap` — Set `true` on your commercial `.com` build to keep `/usb-rescue/` live (`noindex`) without diluting commercial sitemap focus.
- `noindex` — Set `true` (or `SITE_NOINDEX=1`) on legacy mirror deployments such as `github.io` while pointing `SITE_URL` cross-domain canonicals to `.com`.
- `resume` — Public résumé URL or `null`.

## Publish a guide

Add one `.md` file in `content/guides/` with JSON frontmatter between `---` delimiters. JSON is a valid YAML subset; this workflow intentionally accepts JSON frontmatter only, so there is no second parser dependency.

```markdown
---
{
  "slug": "your-guide",
  "title": "A practical guide title",
  "description": "The problem this guide helps someone solve.",
  "platform": "Windows",
  "category": "Troubleshooting",
  "tags": ["Storage"],
  "difficulty": "Beginner",
  "risk": "Read-only inspection",
  "published": "2026-10-12",
  "updated": "2026-10-12",
  "related": []
}
---

A short introduction.

## First safe check

Explain the observation and what it means.

> [!CAUTION]
> Explain any risk before the relevant action.
```

Use h2/h3 headings; the template provides the h1. The table of contents, reading time, guide directory, SEO and sitemap are generated automatically. Related guides are selected by slug and must exist. Duplicate slugs, invalid dates and missing metadata fail the build.

Optional fields:

- `lastTested`: a genuine `YYYY-MM-DD` test date; omit if not established.
- `image` and `imageAlt`: a real screenshot in `public/`, referenced with a root-relative URL such as `/images/guides/example.webp`.
- `action`: `{ "label": "Open the tool", "href": "/tool/" }`.
- `draft`: `true` keeps the guide out of generated pages and listings.

Add images under `public/images/guides/`. Code fences get copy buttons with a manual-selection fallback. Alerts support NOTE, TIP, IMPORTANT, WARNING and CAUTION. Markdown is trusted, reviewable source; raw HTML is escaped and executable URL schemes are rejected.

## Projects and screenshots

Edit `content/projects.json` to update every project surface together. Each published project has a summary, real screenshot, problem, approach, decisions, results and limitations. Use genuine facts and verified links. Do not add placeholder public URLs to fill missing fields.

The live ApplianceAdda and TravelMore screenshots were captured on 12 October 2026. NSE uses its real Streamlit research table with the bundled 20-stock offline demo, captured on 13 October 2026; it is explicitly labelled as sample data. ExpenseFlow uses its actual local UI with an empty demonstration fixture, identified in its caption. USB Rescue uses the supplied project preview. `imageWidth`, `imageHeight` and the 600px companion image keep responsive media stable.

## Deploy

**GitHub Pages:** In repository Settings → Pages, set the source to **GitHub Actions**. The included workflow builds, tests and validates pull requests; pushes to `main` or `master` also deploy the `dist/` artifact. This task does not push or publish changes on its own.

The workflow uses Node.js 24 action releases (`checkout@v7`, `setup-node@v7`, `upload-pages-artifact@v5`, `configure-pages@v6`, `deploy-pages@v5`) and pins both jobs to `ubuntu-24.04`. This avoids the reported Node.js 20 action warnings and an implicit runner-image migration. Artifact upload includes hidden files from `dist/` so the generated `.nojekyll` files are retained.

If `actions/configure-pages` reports `Get Pages site failed` or `actions/deploy-pages` fails with `Failed to create deployment (status: 404)` after finding the `github-pages` artifact, first enable the repository's Pages site:

1. Open [repository Pages settings](https://github.com/yogakhatri/yogakhatri.github.io/settings/pages) with an administrator or maintainer account.
2. Under **Build and deployment → Source**, select **GitHub Actions**. Keep the existing workflow; a second template is not needed.
3. After pushing workflow changes, run **Build and deploy portfolio** from the Actions tab on `main` or `master`. If only the repository setting changed, re-run the failed deployment job.

The deployment job runs `actions/configure-pages@v6` before publishing, so missing Pages configuration is detected before attempting deployment. The built-in `GITHUB_TOKEN` cannot enable a missing Pages site automatically; adding `enablement: true` alone does not resolve that requirement. Action-runtime and runner-image warnings are separate from the Pages API's fatal 404 response. The default workflow token already has `pages: write` and `id-token: write` in this job.

### Source is already GitHub Actions, but the Pages API returns 404

The 13 October 2026 diagnosis found that the public repository API returned `has_pages: false`, despite the owner's Source selector showing **GitHub Actions**. Run `38334533990` built and uploaded successfully on `master`; deployment stopped while retrieving the Pages site. Changing action versions addresses runtime warnings but cannot create that missing repository resource with the default workflow token.

With GitHub CLI installed and authenticated as a repository administrator or maintainer, inspect the site first:

```sh
gh api repos/yogakhatri/yogakhatri.github.io/pages
```

If that authenticated request returns 404, create the missing site with workflow publishing:

```sh
gh api --method POST repos/yogakhatri/yogakhatri.github.io/pages -f build_type=workflow
```

GitHub should return HTTP 201. Repeat the GET request to confirm the site exists, then re-run the failed deployment job. If the GET succeeds already, do not create another site; compare its `build_type` and the workflow token's repository access. A 403 or 422 response to creation needs its actual API error reviewed instead of another workflow edit. Fine-grained credentials for site creation require **Pages: write** and **Administration: write** for this repository, according to the [Pages REST API documentation](https://docs.github.com/en/rest/pages/pages#create-a-github-pages-site). No token belongs in this repository or chat.

See GitHub's [publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [configure-pages action inputs](https://github.com/actions/configure-pages/blob/v6/action.yml) and [Pages artifact inputs](https://github.com/actions/upload-pages-artifact/blob/v5/action.yml).

**Vercel:** Import the same repository. `vercel.json` selects `dist/` and the build/check command. The canonical origin remains GitHub Pages unless deliberately changed. Set `SITE_URL=https://your-primary-host.example` during the build to change it. Directory-based routes work on either host.

Before release, verify the intended primary host, public contact address and public project links. Then review the deployed site and run PageSpeed Insights against the real URL. The custom 404 page works with static hosting.

## Optional browser QA

`npm run check:browser` requires Playwright and a Chromium browser in the development environment. These are QA tools, not production dependencies. Set `PLAYWRIGHT_MODULE` to a module path and `CHROME_EXECUTABLE` to an existing browser executable if they are not installed locally; optionally set `BASE_URL` (defaults to port 4173). Start the preview first.

The browser check covers 20 representative routes at 360px, 390px, 768px, 1440px and 1920px, navigation, themes, keyboard skip link, code/email copying, legacy anchors, HTTP 404 status, no-JavaScript fallback and USB safety gates. Dedicated write-protection checks cover Windows/macOS/Linux backup blocking, controller-match confirmation and revocation, restart clearing approvals, Hindi labels, question focus and command copying. Browser checks do not generate screenshots. Run `npm run check:visual` with the same environment variables to capture all principal pages at the five exact viewport sizes; full-page screenshots and layout measurements are saved in `artifacts/redesign/after/`.

## License and attribution

USB Rescue's supplied MIT license remains at `public/usb-rescue/LICENSE`; its original notices and third-party software policy remain intact. Imported HTML gets portfolio navigation and build-time canonical metadata; its diagnostic decisions and repair instructions are preserved. Keyboard focus after wizard choices, decorative arrow semantics and scrollable command blocks receive accessibility fixes. Third-party recovery executables are not included.

The build-time Markdown parser retains its upstream license in `vendor/marked/LICENSE.md`.

## USB Rescue write-protection v2

The supplied `usb-rescue-write-protection-complete-v2 (1).zip` updates the imported project under `public/usb-rescue/`. The two supplied Markdown documents match the ZIP copies. Their contents are documentation; no disk commands, diagnostics or controller tools were executed during the website update.

- `/guides/usb-write-protection/` publishes the complete illustrated walkthrough using the portfolio's guide template, with related guides, reading time and a table of contents. Its source is `content/guides/usb-write-protection.md`.
- `/usb-rescue/write-protection.html` provides the dedicated English/Hindi wizard; the general symptom wizard routes write-protection choices here.
- `/usb-rescue/docs/write-protection-hindi.html` and `/usb-rescue/docs/repair-coverage-audit.html` retain the supplied Hindi walkthrough and evidence audit.

Six source screenshots remain under `public/usb-rescue/assets/real-case/`. The USB project preview now reflects v2. Project evidence links, tools, guide directory and sitemap update with the build.

Local integration restores portfolio navigation and keyboard accessibility, adds a no-JavaScript fallback, and keeps backup/controller gates intact. Minor editorial corrections fix the symptom count and route prefix and attribute the repair result to its owner. Final reported settings are not claimed to be pictured; the EC5E…/EC1E… identity mismatch and unverified download status remain explicit. No proprietary repair binaries are bundled.

For a future upstream import, preserve `assets/portfolio.css`, nested CommonJS `package.json`, navigation/focus patches and these browser checks. Review changes to the full guide and update its portfolio Markdown copy together.
