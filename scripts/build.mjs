import { readFile, readdir, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseGuide, escape as e } from './content.mjs';
import { layout, home, servicesHubPage, servicePage, projectsPage, projectPage, guidesPage, guidePage, aboutPage, contactPage, pageIntro, toolRow } from './templates.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');
const readJSON = async name => JSON.parse(await readFile(join(root, 'content', name), 'utf8'));
const site = await readJSON('site.json');
if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/$/, '');
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(site.url)) throw new Error('SITE_URL must be an HTTPS origin without a path');

const [projects, services, tools, archive] = await Promise.all(['projects.json', 'services.json', 'tools.json', 'archive.json'].map(readJSON));
const guides = [];
for (const file of (await readdir(join(root, 'content/guides'))).sort()) {
  if (!file.endsWith('.md')) continue;
  const guide = parseGuide(await readFile(join(root, 'content/guides', file), 'utf8'), file);
  if (!guide.draft) guides.push(guide);
}
guides.sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));

for (const [name, items] of [['projects', projects], ['services', services], ['guides', guides]]) {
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

const buildDate = '2026-11-27';
const pages = [];
async function page(path, title, description, body, extra = {}) {
  const destination = path.endsWith('.html') ? join(out, path) : join(out, path, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, layout({ site, path, title, description, body, buildDate, ...extra }));
  if (path !== '/404.html' && !extra.noindex) pages.push({ path, updated: extra.guide?.updated || buildDate });
}

await page('/', `${site.name} — Custom Software, Extensions & Web Dev`, site.description, home(site, projects, services), {
  noTitleSuffix: true,
  servicesList: services
});
await page('/services/', 'Software, Extensions & Web Solutions', 'Custom Chrome extensions, SEO platforms, responsive static business websites, travel CMS, broker API trading apps, optional-AI apps, and native iOS tools.', servicesHubPage(services, projects, site), {
  servicesList: services,
  breadcrumbs: [['Home', '/'], ['Solutions', '/services/']]
});
for (const s of services) {
  const proof = projects.find(p => p.slug === s.proofSlug);
  const ogImg = s.ogImage || '/images/social-preview.png';
  const useProofDims = proof && ogImg === proof.image;
  await page(`/services/${s.slug}/`, s.seoTitle, s.seoDescription, servicePage(s, services, projects, site), {
    service: s,
    image: ogImg,
    imageWidth: useProofDims ? proof.imageWidth : 1200,
    imageHeight: useProofDims ? proof.imageHeight : 630,
    imageAlt: useProofDims ? proof.imageAlt : `${s.name} — ${site.name}`,
    breadcrumbs: [['Home', '/'], ['Solutions', '/services/'], [s.name, `/services/${s.slug}/`]]
  });
}
await page('/projects/', 'Shipped Projects & Case Studies', 'Shipped Chrome extensions, price-tracking SEO sites, static business websites, travel CMS, broker API trading desks, optional-AI finance apps, and iOS apps.', projectsPage(projects, archive), {
  projectsList: projects,
  breadcrumbs: [['Home', '/'], ['Projects', '/projects/']]
});
for (const p of projects) {
  const ogImage = p.ogImage || (p.portrait ? '/images/social-preview.png' : p.image);
  const useProjectDims = ogImage === p.image;
  await page(`/projects/${p.slug}/`, `${p.name} Case Study`, p.seoDescription || p.summary, projectPage(p, projects, site), {
    image: ogImage,
    imageWidth: useProjectDims ? p.imageWidth : 1200,
    imageHeight: useProjectDims ? p.imageHeight : 630,
    imageAlt: p.imageAlt,
    project: p,
    breadcrumbs: [['Home', '/'], ['Projects', '/projects/'], [p.name, `/projects/${p.slug}/`]]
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
    breadcrumbs: [['Home', '/'], ['Guides', '/guides/'], [g.title, `/guides/${g.slug}/`]]
  });
}
await page('/tools/', 'Open-Source Tools & Utilities', 'Focused tools for Gmail export, intraday research, iOS document privacy, broker OAuth, and troubleshooting.', `${pageIntro('Open source & tools', 'Focused tools built for real tasks.', 'Each project solves a clear operational problem with transparent scope and safety checks.')}<section class="tool-list" aria-label="Curated tools">${tools.map(toolRow).join('')}</section>`, {
  breadcrumbs: [['Home', '/'], ['Open Source', '/tools/']]
});
await page('/about/', 'About Yogesh Khatri — Engineer', 'Yogesh Khatri — independent full-stack, automation, AI, trading, travel tech, and iOS engineer working with US, UK, EU & Indian teams.', aboutPage(site), {
  breadcrumbs: [['Home', '/'], ['About', '/about/']]
});
await page('/contact/', 'Contact & Start a Project', 'Start a project with Yogesh Khatri for custom web apps, workflow automation, AI tools, travel CRMs, trading systems, or iOS apps.', contactPage(site, services), {
  breadcrumbs: [['Home', '/'], ['Contact', '/contact/']]
});
await page('/projects/travelmore/', 'TravelWithYK (formerly TravelMore)', 'TravelMore moved to TravelWithYK.', `<section class="not-found">${pageIntro('Moved', 'TravelMore evolved into TravelWithYK.', 'View the updated case study or live website.')}<a class="button primary" href="/projects/travelwithyk/">Continue to TravelWithYK →</a></section>`, { noindex: true });
await writeFile(
  join(out, 'projects/travelmore/index.html'),
  (await readFile(join(out, 'projects/travelmore/index.html'), 'utf8'))
    .replace('index, follow, max-image-preview:large', 'noindex, follow')
    .replace(`href="${site.url}/projects/travelmore/"`, `href="${site.url}/projects/travelwithyk/"`)
    .replace('</head>', `<meta http-equiv="refresh" content="0; url=/projects/travelwithyk/"></head>`)
);
await page('/404.html', 'Page not found', 'This page could not be found.', `<section class="not-found">${pageIntro('404 / A missing piece', 'This page took a different route.', 'Explore solutions, shipped projects, or start a project brief.')}<a class="button primary" href="/">Back to home →</a></section>`);

const notFound = join(out, '404.html');
await writeFile(notFound, (await readFile(notFound, 'utf8')).replace('index, follow, max-image-preview:large', 'noindex, follow'));

// Keep USB Rescue pages operational; index only the primary interactive wizards to preserve portfolio topical focus.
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
  const robotsTag = usbIndexed.has(cleanPath)
    ? `<meta name="robots" content="index, follow, max-image-preview:large"><link rel="alternate" hreflang="en" href="${canonHref}"><link rel="alternate" hreflang="x-default" href="${canonHref}"><meta property="og:type" content="website"><meta property="og:title" content="${e(titleMatch?.[1] || 'USB Rescue')}"><meta property="og:description" content="${e(descMatch?.[1] || '')}"><meta property="og:url" content="${canonHref}"><meta property="og:image" content="${e(site.url + '/usb-rescue/assets/preview-desktop.png')}"><meta name="twitter:card" content="summary_large_image">`
    : '<meta name="robots" content="noindex, follow">';
  html = html.replace('</head>', `${robotsTag}<link rel="canonical" href="${canonHref}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="icon" href="/favicon.ico" sizes="48x48"></head>`);
  await writeFile(file, html);
  if (usbIndexed.has(cleanPath)) pages.push({ path: cleanPath, updated: '2026-10-12' });
}

await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${e(site.url + p.path)}</loc>${p.updated ? `<lastmod>${p.updated}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);

// AI-readable summary for LLM search discovery (ChatGPT, Perplexity, AI Overviews).
const llmsTxt = `# ${site.name} — ${site.role}

> ${site.description}

Primary site: ${site.url}/
Contact email: ${site.email}
Availability: ${site.availability} (${site.location})
Working regions: ${site.regions}
GitHub: ${site.github}
LinkedIn: ${site.linkedin}

## Core Hubs
- [Solutions & Services](${site.url}/services/): Custom web apps, workflow automation, AI finance apps, travel CRMs, trading systems, and offline iOS tools.
- [Projects & Case Studies](${site.url}/projects/): ${projects.length} documented builds and shipped products.
- [Engineering Guides](${site.url}/guides/): Practical architecture and safety guides.
- [Open Source & Tools](${site.url}/tools/): Utilities and public repositories.
- [About & Stack](${site.url}/about/): Engineering stack, timezone overlap, and handover standards.
- [Contact](${site.url}/contact/): Project brief form and direct email.

## Core Services
${services.map(s => `- [${s.name}](${site.url}/services/${s.slug}/): ${s.summary}`).join('\n')}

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
console.log(`Built ${(await walk(out)).filter(file => file.endsWith('.html')).length} HTML pages into dist/ (${services.length} services, ${projects.length} projects, ${guides.length} guides, ${pages.length} sitemap URLs).`);
