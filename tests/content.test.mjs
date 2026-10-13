import test from 'node:test';
import assert from 'node:assert/strict';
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
