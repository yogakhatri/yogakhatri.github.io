import { readFile, readdir, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseGuide, escape as e } from './content.mjs';
import { layout, home, projectsPage, projectPage, guidesPage, guidePage, aboutPage, contactPage, pageIntro, toolRow } from './templates.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');
const readJSON = async name => JSON.parse(await readFile(join(root,'content',name),'utf8'));
const site = await readJSON('site.json');
if (process.env.SITE_URL) site.url = process.env.SITE_URL.replace(/\/$/, '');
if (!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(site.url)) throw new Error('SITE_URL must be an HTTPS origin without a path');
const [projects,tools,archive] = await Promise.all(['projects.json','tools.json','archive.json'].map(readJSON));
const guides = [];
for (const file of (await readdir(join(root,'content/guides'))).sort()) {
  if (!file.endsWith('.md')) continue;
  const guide = parseGuide(await readFile(join(root,'content/guides',file),'utf8'),file);
  if (!guide.draft) guides.push(guide);
}
guides.sort((a,b)=>b.published.localeCompare(a.published)||a.slug.localeCompare(b.slug));
for (const [name,items] of [['projects',projects],['guides',guides]]) {
  const slugs = new Set();
  for (const item of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) || slugs.has(item.slug)) throw new Error(`Invalid or duplicate ${name} slug: ${item.slug}`);
    slugs.add(item.slug);
  }
}
for (const g of guides) for (const slug of g.related) if (!guides.some(x=>x.slug===slug) || slug===g.slug) throw new Error(`${g.slug}: related guide ${slug} is unpublished, missing or self-referencing`);
// Build into a dedicated disposable directory; source content is never removed.
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
await cp(join(root,'public'),out,{recursive:true,filter:source=>source!==join(root,'public/usb-rescue/tests') && source!==join(root,'public/usb-rescue/package.json')});
await cp(join(root,'assets'),join(out,'assets'),{recursive:true});
const pages=[];
async function page(path,title,description,body,extra={}) {
  const destination = path.endsWith('.html') ? join(out,path) : join(out,path,'index.html');
  await mkdir(dirname(destination),{recursive:true});
  await writeFile(destination,layout({site,path,title,description,body,...extra}));
  if(path!=='/404.html') pages.push({path,updated:extra.guide?.updated});
}
await page('/','Software Engineer & Product Builder',site.description,home(site,projects));
await page('/projects/','Projects','Independent products, client work and open-source research by Yogesh Khatri.',projectsPage(projects,archive));
for (const p of projects) await page(`/projects/${p.slug}/`,p.name,p.summary,projectPage(p,projects),{image:p.image});
await page('/guides/','Technical Guides','Practical troubleshooting guides and lessons from building software.',guidesPage(guides));
for (const g of guides) await page(`/guides/${g.slug}/`,g.title,g.description,guidePage(g,guides),{guide:g,image:g.image,kind:'article'});
await page('/tools/','Open Source & Tools','Curated utilities for troubleshooting, research and automation.',`${pageIntro('Open source & tools','Less repetitive work. More useful tools.','A small collection of utilities and research projects. Each has a specific job, clear limitations and a place to explore further.')}<section class="tool-list" aria-label="Curated tools">${tools.map(toolRow).join('')}</section>`);
await page('/about/','About','Yogesh Khatri — full-stack developer, independent product builder and automation engineer.',aboutPage(site));
await page('/contact/','Contact','Contact Yogesh Khatri for web products, automation and engineering collaboration.',contactPage(site));
await page('/404.html','Page not found','This page could not be found.',`<section class="not-found">${pageIntro('404 / A missing piece','This page took a different route.','The address may have changed. Explore the projects or guides to find your way back.')}<a class="button primary" href="/">Back to home ↗</a></section>`);
const notFound=join(out,'404.html');
await writeFile(notFound,(await readFile(notFound,'utf8')).replace('index, follow, max-image-preview:large','noindex, follow'));
// USB Rescue keeps its original pages and gets canonical metadata for this host.
async function walk(dir) {
 const result=[];
 for(const entry of await readdir(dir,{withFileTypes:true})) {
  const path=join(dir,entry.name);
  if(entry.isDirectory()) result.push(...await walk(path)); else result.push(path);
 }
 return result;
}
for(const file of await walk(join(out,'usb-rescue'))) {
 if(!file.endsWith('.html')) continue;
 const path='/'+file.slice(out.length+1).split('\\').join('/');
 let html=await readFile(file,'utf8');
 html=html.replace('</head>',`<link rel="canonical" href="${e(site.url+path.replace(/\/index\.html$/,'/'))}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"></head>`);
 await writeFile(file,html);
 if(!/^\/usb-rescue\/(README|CONTRIBUTING|SECURITY)\.html$/.test(path)) pages.push({path:path.replace(/\/index\.html$/,'/')});
}
await writeFile(join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p=>`  <url><loc>${e(site.url+p.path)}</loc>${p.updated?`<lastmod>${p.updated}</lastmod>`:''}</url>`).join('\n')}\n</urlset>\n`);
await writeFile(join(out,'.nojekyll'),'');
console.log(`Built ${(await walk(out)).filter(file=>file.endsWith(".html")).length} HTML pages into dist/ (${projects.length} projects, ${guides.length} guide).`);
