import { readFile, readdir, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseGuide, escape as e } from './content.mjs';
import { layout, home, servicesHubPage, verticalPage, projectsPage, projectPage, guidesPage, guidePage, aboutPage, contactPage, privacyPage, pageIntro, toolRow } from './templates.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');
const readJSON = async name => JSON.parse(await readFile(join(root, 'content', name), 'utf8'));
const site = await readJSON('site.json');
if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/$/, '');
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(site.url)) throw new Error('SITE_URL must be an HTTPS origin without a path');
if (process.env.SITE_NOINDEX === '1' || process.env.SITE_NOINDEX === 'true') site.noindex = true;

const [projects, services, verticals, pricing, tools, archive] = await Promise.all([
  'projects.json',
  'services.json',
  'verticals.json',
  'pricing.json',
  'tools.json',
  'archive.json'
].map(readJSON));

const guides = [];
for (const file of (await readdir(join(root, 'content/guides'))).sort()) {
  if (!file.endsWith('.md')) continue;
  const guide = parseGuide(await readFile(join(root, 'content/guides', file), 'utf8'), file);
  if (!guide.draft) guides.push(guide);
}
guides.sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

for (const [name, items] of [['projects', projects], ['services', services], ['verticals', verticals], ['guides', guides]]) {
  const slugs = new Set();
  for (const item of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || slugs.has(item.slug)) throw new Error(`Invalid or duplicate ${name} slug: ${item.slug}`);
    slugs.add(item.slug);
  }
}
for (const g of guides) for (const slug of g.related) if (!guides.some(x => x.slug === slug) || slug === g.slug) throw new Error(`${g.slug}: related guide ${slug} is unpublished, missing or self-referencing`);
for (const s of services) {
  if (!projects.some(p => p.slug === s.proofSlug)) throw new Error(`${s.slug}: missing proof project ${s.proofSlug}`);
  for (const slug of s.relatedSlugs) if (!projects.some(p => p.slug === slug)) throw new Error(`${s.slug}: missing related project ${slug}`);
}
for (const v of verticals) {
  for (const slug of v.proofSlugs) if (!projects.some(p => p.slug === slug)) throw new Error(`${v.slug}: missing proof project ${slug}`);
}
for (const p of projects) {
  if (p.guideSlug && !guides.some(g => g.slug === p.guideSlug)) throw new Error(`${p.slug}: missing guide ${p.guideSlug}`);
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'public'), out, {
  recursive: true,
  filter: source => source !== join(root, 'public/usb-rescue/tests') && source !== join(root, 'public/usb-rescue/package.json')
});
await cp(join(root, 'assets'), join(out, 'assets'), { recursive: true });

const latestGuideDate = guides.map(g => g.updated).sort().at(-1) || '2026-12-06';
const buildDate = latestGuideDate > '2026-12-06' ? latestGuideDate : '2026-12-06';
const pages = [];
async function page(path, title, description, body, extra = {}) {
  const destination = path.endsWith('.html') ? join(out, path) : join(out, path, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, layout({ site, path, title, description, body, buildDate, ...extra }));
  if (path !== '/404.html' && !extra.noindex && !site.noindex) {
    if (site.excludeLegacyUsbFromSitemap && /^\/guides\/usb-/.test(path)) return;
    pages.push({ path, updated: extra.guide?.updated || buildDate });
  }
}

await page('/', `${site.name} — Custom Software, Broker APIs & Web`, site.description, home(site, projects, services, pricing), {
  noTitleSuffix: true,
  verticalsList: verticals,
  hasForm: true
});

await page('/services/', 'Services & Pricing (INR / USD)', 'Four software engineering verticals plus code rescue and custom Go/Node/iOS builds—with INR & USD ranges and third-party cost estimates.', servicesHubPage(verticals, projects, site, pricing), {
  verticalsList: verticals,
  breadcrumbs: [['Home', '/'], ['Solutions', '/services/']]
});

for (const v of verticals) {
  const proof = projects.find(p => p.slug === v.proofSlugs[0]);
  const ogImg = v.ogImage || '/images/social-preview.png';
  const useProofDims = proof && ogImg === proof.image;
  await page(`/${v.slug}/`, v.seoTitle, v.seoDescription, verticalPage(v, verticals, projects, site, pricing), {
    vertical: v,
    image: ogImg,
    imageWidth: useProofDims ? proof.imageWidth : 1200,
    imageHeight: useProofDims ? proof.imageHeight : 630,
    imageAlt: useProofDims ? proof.imageAlt : `${v.title} — ${site.name}`,
    breadcrumbs: [['Home', '/'], ['Solutions', '/services/'], [v.navLabel, `/${v.slug}/`]],
    showStickyCta: true,
    stickyService: v.slug,
    hasForm: true
  });
}

await page('/projects/', 'Shipped Projects & Case Studies', 'Shipped Chrome extensions, price-tracking SEO sites, static business websites, travel CMS, broker API trading desks, optional-AI finance apps, and iOS apps.', projectsPage(projects, archive), {
  projectsList: projects,
  breadcrumbs: [['Home', '/'], ['Projects', '/projects/']]
});

const categoryToServiceParam = {
  automation: 'chrome-extensions',
  travel: 'travel-cms-automation',
  trading: 'broker-api-trading-apps',
  'ai-finance': 'custom-web-ios-app',
  web: 'fast-seo-websites',
  ios: 'custom-web-ios-app'
};
for (const p of projects) {
  const ogImage = p.ogImage || (p.portrait ? '/images/social-preview.png' : p.image);
  const useProjectDims = ogImage === p.image;
  await page(`/projects/${p.slug}/`, `${p.name} Case Study`, p.seoDescription || p.summary, projectPage(p, projects, site), {
    image: ogImage,
    imageWidth: useProjectDims ? p.imageWidth : 1200,
    imageHeight: useProjectDims ? p.imageHeight : 630,
    imageAlt: p.imageAlt,
    project: p,
    breadcrumbs: [['Home', '/'], ['Projects', '/projects/'], [p.name, `/projects/${p.slug}/`]],
    showStickyCta: true,
    stickyService: categoryToServiceParam[p.category] || 'custom-web-ios-app'
  });
}

await page('/guides/', 'Engineering & Automation Guides', 'Practical engineering guides on Gmail automation, AI validation, travel operations CRMs, and safe USB troubleshooting.', guidesPage(guides), {
  breadcrumbs: [['Home', '/'], ['Guides', '/guides/']]
});
for (const g of guides) {
  const ogImg = g.image || '/images/social-preview.png';
  await page(`/guides/${g.slug}/`, g.seoTitle || g.title, g.description, guidePage(g, guides), {
    guide: g,
    image: ogImg,
    imageWidth: g.image ? 1024 : 1200,
    imageHeight: g.image ? 750 : 630,
    kind: 'article',
    breadcrumbs: [['Home', '/'], ['Guides', '/guides/'], [g.title, `/guides/${g.slug}/`]],
    showStickyCta: !/^usb-/.test(g.slug),
    noindex: Boolean(site.excludeLegacyUsbFromSitemap && /^usb-/.test(g.slug))
  });
}

await page('/tools/', 'Open-Source Tools & Utilities', 'Focused tools for Gmail export, intraday research, iOS document privacy, broker OAuth, and troubleshooting.', `${pageIntro('Open source & tools', 'Focused tools built for real tasks.', 'Each project solves a clear operational problem with transparent scope and safety checks.')}<section class="tool-list" aria-label="Curated tools">${tools.map(toolRow).join('')}</section>`, {
  breadcrumbs: [['Home', '/'], ['Open Source', '/tools/']]
});

await page('/about/', 'About — Independent Software Engineer', 'Yogesh Khatri — independent software engineer building broker API tools, Chrome extensions, fast websites, operations CMS, and custom apps.', aboutPage(site), {
  breadcrumbs: [['Home', '/'], ['About', '/about/']]
});

await page('/contact/', 'Contact & Scope a Project', 'Enter your project details in 30 seconds or email directly. Written scope and estimated third-party running costs agreed upfront.', contactPage(site, pricing), {
  breadcrumbs: [['Home', '/'], ['Contact', '/contact/']],
  hasForm: true
});

await page('/privacy/', 'Privacy Policy', 'How inquiry details, spam checks, email notifications, and optional analytics are handled when contacting Yogesh Khatri.', privacyPage(site), {
  breadcrumbs: [['Home', '/'], ['Privacy', '/privacy/']]
});

// Legacy URL stubs (noindex, nofollow, no conflicting canonical). True HTTP 301s run in public/_redirects and vercel.json.
const legacyRedirects = [
  ['/projects/travelmore/', '/projects/travelwithyk/', 'TravelWithYK (formerly TravelMore)'],
  ['/services/trading-fintech-tools/', '/broker-api-trading-apps/', 'Broker API Trading Apps'],
  ['/services/workflow-automation/', '/chrome-extensions/', 'Custom Chrome Extensions'],
  ['/services/custom-web-apps/', '/fast-seo-websites/', 'Fast SEO Websites'],
  ['/services/static-business-sites/', '/fast-seo-websites/', 'Fast SEO & Business Websites'],
  ['/services/travel-software/', '/travel-cms-automation/', 'Travel & Custom Operations CMS'],
  ['/services/ai-finance-apps/', '/services/#custom-apps', 'Custom Web, iOS & Code Rescue'],
  ['/services/ios-privacy-apps/', '/services/#custom-apps', 'Custom Web, iOS & Code Rescue']
];

for (const [fromPath, toPath, label] of legacyRedirects) {
  await page(fromPath, label, `This page moved to ${label}.`, `<section class="not-found">${pageIntro('Moved', `${label} moved to a new location.`, 'Continue to the updated page below.')}<a class="button primary" href="${e(toPath)}">Continue to ${e(label)} →</a></section>`, {
    noindex: true,
    nofollow: true,
    omitCanonical: true
  });
}

await page('/404.html', 'Page not found', 'The requested page could not be found on this website.', `<section class="not-found">${pageIntro('404 / Not found', 'This page could not be found.', 'Explore verticals, shipped projects, or start a project inquiry.')}<a class="button primary" href="/">Back to home →</a></section>`, {
  noindex: true,
  nofollow: true,
  omitCanonical: true
});

async function walk(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(path));
    else result.push(path);
  }
  return result;
}
const usbIndexed = new Set(['/usb-rescue/', '/usb-rescue/write-protection.html']);
for (const file of await walk(join(out, 'usb-rescue'))) {
  if (!file.endsWith('.html')) continue;
  const path = '/' + file.slice(out.length + 1).split('\\').join('/');
  const cleanPath = path.replace(/\/index\.html$/, '/');
  let html = await readFile(file, 'utf8');
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const canonHref = e(site.url + cleanPath);
  const indexUsb = usbIndexed.has(cleanPath) && !site.excludeLegacyUsbFromSitemap && !site.noindex;
  const robotsTag = indexUsb
    ? `<meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="${canonHref}"><meta property="og:type" content="website"><meta property="og:title" content="${e(titleMatch?.[1] || 'USB Rescue')}"><meta property="og:description" content="${e(descMatch?.[1] || '')}"><meta property="og:url" content="${canonHref}"><meta property="og:image" content="${e(site.url + '/usb-rescue/assets/preview-desktop.png')}"><meta name="twitter:card" content="summary_large_image">`
    : '<meta name="robots" content="noindex, follow">';
  html = html.replace('</head>', `${robotsTag}<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/favicon.ico" sizes="48x48"></head>`);
  await writeFile(file, html);
  if (indexUsb) pages.push({ path: cleanPath, updated: '2026-10-12' });
}

await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${e(site.url + p.path)}</loc>${p.updated ? `<lastmod>${p.updated}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);

const llmsTxt = `# ${site.name} — ${site.role}

> ${site.description}

Primary site: ${site.url}/
Contact email: ${site.email}
Privacy policy: ${site.url}/privacy/
Availability: ${site.availability} (${site.location})
Working regions: ${site.regions}
GitHub: ${site.github}
LinkedIn: ${site.linkedin}

## Dedicated Verticals & Solutions
${verticals.map(v => `- [${v.title}](${site.url}/${v.slug}/): ${v.summary}`).join('\n')}
- [Services & Pricing (INR / USD)](${site.url}/services/): ${pricing.tiers.map(t => `${t.name}: ${t.inr} / ${t.usd}`).join('; ')}.

## Core Hubs
- [Projects & Case Studies](${site.url}/projects/): ${projects.length} documented builds and shipped products.
- [Engineering Guides](${site.url}/guides/): Practical architecture and safety guides.
- [Open Source & Tools](${site.url}/tools/): Utilities and public repositories.
- [About & Stack](${site.url}/about/): Engineering stack, timezone overlap, and handover standards.
- [Contact](${site.url}/contact/): 2-step project inquiry form and direct channels.

## Selected Shipped Projects
${projects.map(p => {
  const dest = p.live ? (p.live.startsWith('/') ? site.url + p.live : p.live) : p.repo;
  return `- [${p.name}](${site.url}/projects/${p.slug}/): ${p.summary}${dest ? ` (${p.live ? 'Live' : 'Repo'}: ${dest})` : ''}`;
}).join('\n')}

## Practical Guides
${guides.map(g => `- [${g.title}](${site.url}/guides/${g.slug}/): ${g.description}`).join('\n')}
`;
await writeFile(join(out, 'llms.txt'), llmsTxt);
await writeFile(join(out, '.nojekyll'), '');
console.log(`Built ${(await walk(out)).filter(file => file.endsWith('.html')).length} HTML pages into dist/ (${services.length} pillars, ${verticals.length} verticals, ${projects.length} projects, ${guides.length} guides, ${pages.length} sitemap URLs).`);
