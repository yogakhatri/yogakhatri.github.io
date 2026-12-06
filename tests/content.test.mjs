import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseGuide, renderMarkdown, safeUrl } from '../scripts/content.mjs';

const meta={slug:'test-guide',title:'Test',description:'A useful guide',platform:'Windows',category:'Troubleshooting',difficulty:'Beginner',risk:'Inspection only',published:'2026-10-12',updated:'2026-10-12',tags:['USB'],related:[]};
const source=(body='## Check first\n\nText.',values={})=>`---\n${JSON.stringify({...meta,...values})}\n---\n${body}`;

test('guide metadata fails publication for missing fields, invalid dates and traversal slugs',()=>{
 for(const values of [{risk:''},{slug:'../../private'},{published:'2026-02-30'},{updated:'2025-01-01'},{tags:'USB'},{image:'/image.png'}]) assert.throws(()=>parseGuide(source(undefined,values)));
});

test('headings produce unique stable IDs and a navigable table of contents',()=>{
 const guide=parseGuide(source('## Check first\n\n### Windows\n\n## Check first'));
 assert.deepEqual(guide.toc.map(x=>x.id),['check-first','windows','check-first-2']);
 for(const item of guide.toc)assert.ok(guide.html.includes(`id="${item.id}"`));
 assert.throws(()=>parseGuide(source('# Second page title')));
});

test('warning blocks retain their safety text and commands are escaped',()=>{
 const guide=parseGuide(source('> [!CAUTION]\n> Do not format before backup.\n\n```sh\necho "<unsafe>"\n```'));
 assert.match(guide.html,/class="callout warning"/);
 assert.match(guide.html,/Do not format before backup/);
 assert.match(guide.html,/&lt;unsafe&gt;/);
 assert.match(guide.html,/data-copy/);
});

test('Markdown rejects executable links and escapes raw HTML',()=>{
 for(const href of ['javascript:alert(1)','data:text/html,test','//evil.example','https://good.example/\nwrong','\\evil.example'])assert.throws(()=>safeUrl(href));
 assert.throws(()=>renderMarkdown('[bad](javascript:alert)'));
 assert.match(renderMarkdown('<script>alert(1)</script>').html,/&lt;script&gt;/);
 assert.equal(safeUrl('/usb-rescue/#wizard'),'/usb-rescue/#wizard');
});

test('guide metadata preserves last-tested only when supplied and related slugs',()=>{
 const guide=parseGuide(source(undefined,{lastTested:'2026-10-10',related:['another-guide']}));
 assert.equal(guide.lastTested,'2026-10-10');
 assert.deepEqual(guide.related,['another-guide']);
 assert.equal(parseGuide(source()).lastTested,undefined);
});

test('portfolio pillars, verticals, pricing, and projects retain SEO limits, security notes, and cross-references',async()=>{
 const [site,services,verticals,pricing,projects]=await Promise.all([
  readFile(new URL('../content/site.json',import.meta.url),'utf8').then(JSON.parse),
  readFile(new URL('../content/services.json',import.meta.url),'utf8').then(JSON.parse),
  readFile(new URL('../content/verticals.json',import.meta.url),'utf8').then(JSON.parse),
  readFile(new URL('../content/pricing.json',import.meta.url),'utf8').then(JSON.parse),
  readFile(new URL('../content/projects.json',import.meta.url),'utf8').then(JSON.parse)
 ]);
 assert.ok(site.description.length<=160,'site.description must fit SERP limits');
 const dump=JSON.stringify({site,services,verticals,pricing});
 assert.ok(!/AI[\s-]*(speed|assisted|accelerated|delivery)|Security-Audited|SEBI[\s\w-]*Compliance/i.test(dump),'overcommitting or unverified claims must remain absent');
 assert.equal(services.length,3);
 assert.equal(verticals.length,4);
 assert.equal(pricing.tiers.length,3);
 assert.equal(projects.length,10);
 const projectSlugs=new Set(projects.map(p=>p.slug));
 for(const s of services){
  assert.ok(s.ctaLabel && s.ctaLabel.length>5,`${s.slug}: ctaLabel required`);
  assert.ok(projectSlugs.has(s.proofSlug),`${s.slug}: missing proofSlug ${s.proofSlug}`);
 }
 for(const v of verticals){
  assert.ok(v.seoTitle.length<=49,`${v.slug}: seoTitle exceeds 49 chars before brand suffix`);
  assert.ok(v.seoDescription.length<=160,`${v.slug}: seoDescription exceeds 160 chars`);
  assert.ok(v.proofSlugs.length>0 && v.proofSlugs.every(slug=>projectSlugs.has(slug)),`${v.slug}: invalid proofSlugs`);
 }
 for(const p of projects){
  assert.ok(p.security && p.security.length>20,`${p.slug}: explicit security summary required`);
  assert.ok((p.seoDescription||p.summary).length<=160,`${p.slug}: meta description exceeds 160 chars`);
 }
});
