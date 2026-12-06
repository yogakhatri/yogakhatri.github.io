import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, resolve, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(dirname(fileURLToPath(import.meta.url))),'dist');
const failures=[];
const decodeEntities=s=>s.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
async function walk(dir) {
 const files=[];
 for(const entry of await readdir(dir,{withFileTypes:true})) {
  const file=join(dir,entry.name);
  if(entry.isDirectory()) files.push(...await walk(file));else files.push(file);
 }
 return files;
}
const files=await walk(root).catch(()=>{throw new Error('Build first: npm run build');});
const pages=new Map();
const attributes=(html,name)=>Array.from(html.matchAll(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`,'gi')),match=>match[1]);
for(const file of files.filter(file=>file.endsWith('.html'))) {
 const html=await readFile(file,'utf8');
 const ids=attributes(html,'id');
 const label=relative(root,file);
 pages.set(file,{html,ids:new Set(ids)});
 if(ids.length!==new Set(ids).size)failures.push(`${label}: duplicate IDs`);
 if(!/<html\s[^>]*lang=/.test(html))failures.push(`${label}: missing document language`);
 if(!/<title>[^<]+<\/title>/.test(html))failures.push(`${label}: missing title`);
 const isNoindex=html.includes('content="noindex');
 const canonHref=html.match(/rel="canonical" href="([^"]*)"/)?.[1];
 if(!isNoindex && !canonHref)failures.push(`${label}: missing canonical`);
 if(isNoindex && canonHref)failures.push(`${label}: noindex page must not declare rel="canonical"`);
 if(canonHref && canonHref.includes('#'))failures.push(`${label}: canonical must not contain fragment (${canonHref})`);
 if(html.includes('hreflang='))failures.push(`${label}: unexpected hreflang tag`);
 if(html.includes('FAQPage'))failures.push(`${label}: unexpected FAQPage schema bloat`);
 const legacy=label.startsWith('usb-rescue/');
 if(!legacy && !isNoindex && !label.endsWith('404.html')) {
  for(const token of ['name="description"','property="og:image"','name="twitter:card"','application/ld+json','href="#main"','id="main"','aria-label="Primary"']) if(!html.includes(token))failures.push(`${label}: missing ${token}`);
  const headings=html.match(/<h1\b/g)||[];
  if(headings.length!==1)failures.push(`${label}: expected one h1`);
  const schemas=Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
  for(const schema of schemas){
   try{
    const parsed=JSON.parse(schema[1]);
    for(const node of (parsed['@graph']||[])){
     if(node['@type']==='SoftwareApplication' && !node.offers)failures.push(`${label}: SoftwareApplication missing offers`);
    }
   }catch{failures.push(`${label}: invalid JSON-LD`);}
  }
  if(true) {
   const titleText=decodeEntities(html.match(/<title>([^<]+)<\/title>/)?.[1]||'');
   const descText=decodeEntities(html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'');
   if(titleText.length>65)failures.push(`${label}: title exceeds 65 chars (${titleText.length})`);
   if(descText.length<50 || descText.length>160)failures.push(`${label}: description length out of 50-160 range (${descText.length})`);
   for(const og of html.matchAll(/<meta (?:property|name)="(?:og:image|twitter:image)" content="([^"]+)"/g)) {
    if(/\.svg(\?|$)/i.test(og[1]))failures.push(`${label}: social preview image must be raster, not SVG (${og[1]})`);
   }
  }
 }
 for(const tag of html.matchAll(/<img\b[^>]*>/g)) if(!/\balt=/.test(tag[0]))failures.push(`${label}: image without alt text`);
 for(const anchor of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
  if(/aria-hidden="true"/.test(anchor[1]))continue;
  const text=anchor[2].replace(/<[^>]*>/g,'').trim();
  const hasLabel=/aria-label=/.test(anchor[1]);
  const hasImgAlt=/<img\b[^>]*alt="[^"]+"/.test(anchor[2]);
  if(!text && !hasLabel && !hasImgAlt)failures.push(`${label}: anchor without accessible name`);
 }
}
for(const [file,{html}] of pages) {
 const origin=html.match(/rel="canonical" href="(https:\/\/[^/]+)\//)?.[1];
 const previews=Array.from(html.matchAll(/<meta (?:property|name)="(?:og:image|twitter:image)" content="([^"]+)"/g),m=>m[1]).filter(url=>origin && url.startsWith(origin+'/')).map(url=>new URL(url).pathname);
 for(let href of [...attributes(html,'href'),...attributes(html,'src'),...previews]) {
  href=href.replace(/&amp;/g,'&');
  if(/^(https?:|mailto:|tel:|data:)/i.test(href))continue;
  if(/^javascript:/i.test(href)){failures.push(`${relative(root,file)}: unsafe URL`);continue;}
  const url=new URL(href,'https://local.test/'+relative(root,file));
  const target=resolve(root,'.'+decodeURIComponent(url.pathname));
  let actual=target;
  try {
   if((await stat(actual)).isDirectory())actual=join(actual,'index.html');
   await stat(actual);
  } catch {failures.push(`${relative(root,file)}: missing ${href}`);continue;}
  if(url.hash && pages.has(actual)) {
   const id=decodeURIComponent(url.hash.slice(1));
   if(id && !pages.get(actual).ids.has(id))failures.push(`${relative(root,file)}: missing fragment ${href}`);
  }
 }
}
const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
const urls=Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]);
if(urls.length!==new Set(urls).size)failures.push('Sitemap has duplicate URLs');
for(const url of urls){
 const pathname=new URL(url).pathname;
 let target=resolve(root,'.'+pathname);
 if(pathname.endsWith('/'))target=join(target,'index.html');
 if(!pages.has(target))failures.push(`Sitemap points to missing page: ${pathname}`);
 else if(pages.get(target).html.includes('content="noindex'))failures.push(`Sitemap includes noindex page: ${pathname}`);
}
for(const [file,{html}] of pages) {
 const name=relative(root,file);
 if(html.includes('content="noindex'))continue;
 const pathname='/'+name.replace(/(^|\/)index\.html$/,'$1');
 if(!urls.some(url=>new URL(url).pathname===pathname))failures.push(`Page missing from sitemap: ${pathname}`);
}
await stat(join(root,'llms.txt')).catch(()=>failures.push('Missing llms.txt'));
await stat(join(root,'robots.txt')).catch(()=>failures.push('Missing robots.txt'));
await stat(join(root,'favicon.ico')).catch(()=>failures.push('Missing favicon.ico'));
await stat(join(root,'site.webmanifest')).catch(()=>failures.push('Missing site.webmanifest'));
for(const path of ['assets/style.css','assets/site.js','assets/theme.js'])if((await stat(join(root,path))).size>40000)failures.push(`${path}: exceeded 40KB raw asset budget`);
if(failures.length){console.error(failures.map(item=>'- '+item).join('\n'));process.exitCode=1;}
else console.log(`Passed: ${pages.size} HTML pages, SEO/metadata budgets, local assets/fragments, sitemap and asset budgets.`);
