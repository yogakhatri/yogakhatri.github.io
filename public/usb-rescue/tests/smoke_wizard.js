/* No external packages. Runs the browser flow with a minimal in-memory DOM. */
const fs = require('fs'), vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');
class Element {
  constructor(tag='div'){this.tagName=tag;this.children=[];this.events={};this.className='';this.dataset={};this.attrs={};this._text='';this.style={};}
  appendChild(child){this.children.push(child);return child;}
  get firstChild(){return this.children[0]||null;}
  removeChild(child){this.children.splice(this.children.indexOf(child),1);return child;}
  set textContent(value){this.children=[];this._text=String(value);}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
  set innerHTML(value){this._html=value;}
  get innerHTML(){return this._html;}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(evt,func){this.events[evt]=func;}
  click(){if(!this.events.click)throw Error('no click event');this.events.click();}
}
const elements=new Map();for(const id of ['step','phase','progressPercent','progressFill','language','reset'])elements.set(id,new Element());
const i18nKeys=['eyebrow','heroTitle','heroSub','start','fast','introWarning','wizardEyebrow','wizardTitle','restart','deepTitle','deepText','decision','decisionDetail','winDetail','macDetail','lastResort','download','downloadDetail'];
const staticNodes=i18nKeys.map(key=>{let e=new Element();e.dataset.i18n=key;return e;});
const doc={documentElement:{lang:'en'},getElementById:id=>elements.get(id),createElement:tag=>new Element(tag),querySelectorAll:s=>s==='[data-i18n]'?staticNodes:[]};
const navigations=[];
vm.runInNewContext(fs.readFileSync(path.join(root,'assets/wizard.js'),'utf8'),{document:doc,console,window:{location:{assign:uri=>navigations.push(uri)}},navigator:{clipboard:{writeText:async()=>{}}}});
const step=()=>elements.get('step');
const find=txt=>{const stack=[step()];while(stack.length){let n=stack.shift();if(n.tagName==='button'&&n.textContent.includes(txt))return n;stack.push(...n.children);}throw Error('Button not found: '+txt+' in: '+step().textContent.slice(0,200));};
const click=t=>find(t).click();
assert(step().textContent.includes('Which system are you using?'));
click('🪟 Windows');click('backed up');
const descendants=root=>root.children.flatMap(c=>[c,...descendants(c)]);
let choices=descendants(step()).filter(x=>x.tagName==='button'&&x.className==='option');
assert.strictEqual(choices.length,22,'expected all 22 known issue choices');
const issueLabels=choices.filter(x=>!x.textContent.includes('I am not sure')&&!x.textContent.includes('Write protected')).map(x=>x.textContent.replace(/→$/,'').trim());
function runAll(os){
  for(const label of issueLabels){
    click(label);let tries=0;
    while(step().textContent.includes('Still broken → next step')){click('Still broken → next step');if(++tries>12)throw Error('infinite steps');}
    assert(step().textContent.includes('Do not force more repairs'),'must finish with clear stop guidance');
    click('Choose another issue');
  }
}
click('Write protected / cannot delete');assert.strictEqual(navigations.pop(),'write-protection.html','write protection uses the full dedicated flow');
runAll('win');
click('← Back');click('← Back');
click('🍎 macOS');click('backed up');runAll('mac');
click('← Back');click('← Back');
click('🐧 Linux');click('backed up');runAll('linux');
click('← Back');click('← Back');
click('📱 Android');click('backed up');runAll('other');
// Unknown-issue user can safely reach a suggested guide without knowing technical terms.
elements.get('reset').click();click('🪟 Windows');click('backed up');
click('I am not sure');click('No, nothing like that');
click('I cannot find it');
assert(step().textContent.includes('diskmgmt.msc'),'OS-specific read-only inspection');
click('USB listed as 0 bytes');
assert(step().textContent.includes('not a confirmed diagnosis'),'uncertain finding is not promised as certainty');
assert(step().textContent.includes('direct port'));
elements.get('reset').click();click('🐧 Linux');click('NOT backed up');
click('I am not sure');click('I have not noticed');
click('I do not know what to look for');
assert(step().textContent.includes('lsblk -e7'),'Linux inspection instruction');
click('Cannot identify');
assert(step().textContent.includes('safe way to identify'));
assert(step().textContent.includes('Copy observations'));
assert(step().textContent.includes('Do not guess or format'));
elements.get('language').click();
assert(step().textContent.includes('अभी भी समझ नहीं आ रहा'),'Hindi fallback');
elements.get('language').click();
elements.get('reset').click();click('🪟 Windows');click('NOT backed up');click('File over 4 GB');click('Still broken');click('Still broken');
assert(step().textContent.includes('Stop here: Important data is not backed up'),'data safety guard');
assert(!step().textContent.includes('Still broken → next step'),'no unsafe continue');
elements.get('language').click();
assert(step().textContent.includes('यहीं रुकें'),'Hindi safety message');
assert.strictEqual(doc.documentElement.lang,'hi');
console.log('PASS: 22 issues × 4 devices, observation-first diagnosis, unsure path, OS-specific inspection, no-backup guard, Hindi toggle (mock DOM)');
