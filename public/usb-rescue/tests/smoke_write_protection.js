const fs=require('fs'), vm=require('vm');
class E{constructor(tag='div'){this.tag=tag;this.children=[];this.textContent='';this.className='';this.style={};this.listeners={};this.checked=false;} append(...n){this.children.push(...n);} replaceChildren(...n){this.children=[...n];} addEventListener(n,fn){this.listeners[n]=fn;} }
const ids=['wp-current','wp-language','wp-eyebrow','wp-title','wp-description','wp-start','wp-details','wp-fast-title','wp-fast-note','wp-fast-cta','wp-guide-title','wp-reset','wp-progress-bar','wp-progress-text','wp-progress-label'];let els=Object.fromEntries(ids.map(k=>[k,new E()]));let doc={getElementById:id=>els[id],createElement:tag=>new E(tag),createTextNode:s=>{let z=new E('text');z.textContent=s;return z;}};
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'..','assets','write-protection.js'),'utf8'),{document:doc,console,navigator:{}});
function deep(el){return [el,...(el.children||[]).flatMap(deep)];}
function button(txt){const bs=deep(els['wp-current']).filter(e=>e.tag==='button'&&e.textContent===txt);if(!bs.length)throw Error('Button not found: '+txt+'; available='+deep(els['wp-current']).filter(e=>e.tag==='button').map(e=>e.textContent));return bs[0];}
function txt(){return deep(els['wp-current']).map(e=>e.textContent).join(' ')}
if(!txt().includes('Which system'))throw Error('OS missing');button('Windows 10 / 11').onclick();button('No — important files are still on it / not sure').onclick();if(!txt().includes('Physical lock'))throw Error('early stage missing');
button('Still write-protected → Next').onclick();button('Still write-protected → Next').onclick();button('Current Yes / Read-only No').onclick();
for(let i=0;i<25;i++){if(txt().includes('Your files may be at risk.'))break;const b=deep(els['wp-current']).find(e=>e.tag==='button'&&e.textContent==='Still write-protected → Next');if(!b)break;b.onclick();}
if(!txt().includes('Your files may be at risk.'))throw Error('not-backed blocking missing');
console.log('Unbacked destructive-step block: PASS');
els['wp-reset'].listeners.click();els['wp-language'].listeners.click();if(!txt().includes('आप कौन-सा सिस्टम'))throw Error('Hindi not translated');console.log('Hindi OS switch: PASS');
button('Windows 10 / 11').onclick();button('हाँ — Backup चेक कर लिया / USB खाली है').onclick();
for(let i=0;i<25;i++){let x=txt();if(x.includes('DiskPart से Read-only चेक'))button('Current No / Read-only No').onclick();else if(x.includes('मैंने controller और NAND'))break;else{let b=deep(els['wp-current']).find(e=>e.tag==='button'&&e.textContent==='अब भी Write Protected → आगे');if(!b)break;b.onclick();}}
if(!txt().includes('Exact match नहीं है?'))throw Error('Controller exact match gate missing');console.log('Controller matching gate: PASS');
