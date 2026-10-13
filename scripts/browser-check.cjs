const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs/promises');
const assert=require('node:assert/strict');
const path=require('node:path');
const base=process.env.BASE_URL || 'http://127.0.0.1:4173';
const artifacts=path.resolve(__dirname,'../artifacts');
(async()=>{
 await fs.mkdir(artifacts,{recursive:true});
 const browser=await chromium.launch({headless:true,...(process.env.CHROME_EXECUTABLE ? {executablePath:process.env.CHROME_EXECUTABLE} : {})});
 try {
 const context=await browser.newContext({colorScheme:'light',reducedMotion:'reduce'});
 const page=await context.newPage();
 async function loadImages(){
  await page.locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
  await page.waitForFunction(()=>Array.from(document.images).every(img=>img.complete));
 }
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 const failed=[];page.on('response',r=>{if(r.status()>=400 && new URL(r.url()).pathname!=='/this-page-does-not-exist/')failed.push(`${r.status()} ${r.url()}`)});
 const paths=['/','/projects/','/projects/applianceadda/','/projects/travelmore/','/projects/expenseflow/','/projects/nse-research/','/projects/usb-rescue/','/guides/','/guides/usb-troubleshooting/','/tools/','/about/','/contact/','/usb-rescue/','/usb-rescue/docs/01-windows.html','/usb-rescue/docs/05-innostor-is918m-ga-case-study.html','/guides/usb-write-protection/','/usb-rescue/write-protection.html','/usb-rescue/docs/write-protection-hindi.html','/usb-rescue/docs/repair-coverage-audit.html','/usb-rescue/docs/issues/write-protected.html'];
 for(const width of [360,390,768,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const path of paths){
   await page.goto(base+path,{waitUntil:'networkidle'});
   await loadImages();
   const overflow=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
   assert.ok(overflow[0]<=overflow[1]+1,`${path} overflow at ${width}: ${overflow}`);
   const badImages=await page.locator('img').evaluateAll(imgs=>imgs.filter(img=>img.complete&&!img.naturalWidth).map(i=>i.src));
   assert.deepEqual(badImages,[],`Broken images ${path}`);
  }
  console.log(`PASS ${width}px: ${paths.length} pages; no horizontal overflow or broken images`);
 }
 await page.setViewportSize({width:360,height:800});
 await page.goto(base+'/');
 const menu=page.locator('[data-nav-toggle]');
 await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');
 await page.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');assert.ok(await menu.evaluate(e=>e===document.activeElement));
 await menu.click();await page.locator('#nav-links a[href="/about/"]').click();assert.ok(page.url().endsWith('/about/'));
 console.log('PASS mobile menu navigation, Escape and focus return');
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.getByRole('button',{name:'Color theme:'}).click(); // default dark -> system
 await page.getByRole('button',{name:'Color theme:'}).click(); // system -> light
 await page.getByRole('button',{name:'Color theme:'}).click(); // light -> dark
 assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.goto(base+'/about/');assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.getByRole('button',{name:'Color theme:'}).click(); // dark -> system
 await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
 console.log('PASS theme persistence, cycling and system preference changes');
 await page.goto(base+'/');await page.keyboard.press('Tab');
 assert.equal(await page.locator(':focus').innerText(),'Skip to content');
 await page.keyboard.press('Enter');assert.equal(await page.locator(':focus').getAttribute('id'),'main');
 console.log('PASS keyboard skip link');
 await page.goto(base+'/guides/usb-troubleshooting/');
 await page.context().grantPermissions(['clipboard-read','clipboard-write']);
 await page.locator('[data-copy]').first().click();
 assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/diskutil list external physical/);
 console.log('PASS command copy');
 await page.goto(base+'/contact/');
 await page.locator('[data-copy-email]').click();
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),await page.locator('[data-copy-email]').getAttribute('data-copy-email'));
 assert.equal(await page.locator('#copy-status').innerText(),'Email address copied.');
 await page.goto(base+'/');
 assert.equal(await page.locator('main > section').count(),4);
 assert.equal(await page.locator('.project-card').count(),4);
 assert.ok(await page.getByRole('link',{name:'Contact Me',exact:false}).isVisible());
 assert.ok(await page.locator('.hero-actions').evaluate(el=>el.getBoundingClientRect().bottom<innerHeight));
 for(const hash of ['hero','about','skills','projects','contact','main','navbar','testimonials','guides','tools'])assert.equal(await page.locator('#'+hash).count(),1);
 const missing=await page.goto(base+'/this-page-does-not-exist/');assert.equal(missing.status(),404);
 console.log('PASS email copying, four homepage sections/projects, visible hero contact, legacy anchors and real 404 status');

 await page.goto(base+'/usb-rescue/');
 await page.getByRole('button',{name:'🪟 Windows 10 / 11'}).click();
 await page.getByRole('button',{name:'My files are backed up / nothing important'}).click();
 await page.getByRole('button',{name:'🧭 I am not sure — help me find the problem'}).click();
 assert.equal(await page.locator(':focus').evaluate(el=>el.tagName),'H3');
 await page.getByRole('button',{name:'No, nothing like that',exact:true}).click();
 await page.getByRole('button',{name:'I cannot find it in Files'}).click();
 assert.match(await page.locator('#step').innerText(),/diskmgmt.msc/);
 await page.getByRole('button',{name:'Cannot identify the correct disk'}).click();
 assert.match(await page.locator('#step').innerText(),/Do not guess or format/);
 await page.locator('#reset').click();await page.locator('#language').click();
 assert.match(await page.locator('#step h3').innerText(),/डिवाइस/);
 await page.locator('#language').click();
 await page.getByRole('button',{name:'🪟 Windows 10 / 11'}).click();
 await page.getByRole('button',{name:'Important files are NOT backed up'}).click();
 await page.locator('summary').click();
 await page.getByRole('button',{name:'File over 4 GB will not copy'}).click();
 await page.getByRole('button',{name:'Still broken → next step'}).click();
 await page.getByRole('button',{name:'Still broken → next step'}).click();
 assert.match(await page.locator('#step').innerText(),/Stop here: Important data is not backed up/);
 assert.equal(await page.getByRole('button',{name:'Still broken → next step'}).count(),0);
 console.log('PASS USB observation path, unknown-disk help, Hindi and no-backup safety gate');
 // Dedicated write-protection routing and risk gates, including real DOM focus.
 await page.goto(base+'/usb-rescue/');
 await page.getByRole('button',{name:'🪟 Windows 10 / 11'}).click();
 await page.getByRole('button',{name:'My files are backed up / nothing important'}).click();
 await page.locator('summary').click();
 await page.getByRole('button',{name:'Write protected / cannot delete',exact:true}).click();
 await page.waitForURL('**/usb-rescue/write-protection.html');
 const wp=page.locator('#wp-current');
 const next=()=>wp.getByRole('button',{name:'Still write-protected → Next',exact:true}).click();
 async function begin(os,backup){
  await page.locator('#wp-reset').click();
  await wp.getByRole('button',{name:os,exact:true}).click();
  await wp.getByRole('button',{name:backup?'Yes — backup verified or USB is empty':'No — important files are still on it / not sure',exact:true}).click();
 }
 async function advanceTo(text){
  for(let n=0;n<18;n++){
   if((await wp.innerText()).includes(text))return;
   if(await wp.getByRole('button',{name:'Current No / Read-only No',exact:true}).count())await wp.getByRole('button',{name:'Current No / Read-only No',exact:true}).click();
   else await next();
  }
  throw Error('Stage not reached: '+text);
 }
 await begin('Windows 10 / 11',false);
 assert.equal(await page.locator(':focus').evaluate(el=>el.tagName),'H3');
 await advanceTo('Your files may be at risk.');
 assert.equal(await wp.getByRole('checkbox').count(),0);
 assert.equal(await wp.getByRole('button',{name:'Still write-protected → Next',exact:true}).count(),0);
 assert.ok(!(await wp.innerText()).includes('Start MP;'));
 await wp.getByRole('button',{name:'I have now verified my backup',exact:true}).click();
 assert.equal(await wp.getByRole('checkbox').isChecked(),false);
 assert.ok(!(await wp.innerText()).includes('Start MP;'));
 await wp.getByRole('checkbox').check();
 assert.ok(await wp.getByRole('checkbox').evaluate(el=>el===document.activeElement));
 assert.match(await wp.innerText(),/Start MP;/);
 await wp.getByRole('checkbox').uncheck();
 assert.ok(!(await wp.innerText()).includes('Start MP;'));
 await wp.getByRole('button',{name:'My controller does not match',exact:true}).click();
 assert.match(await wp.locator('h3').innerText(),/Stop here/);
 assert.equal(await wp.getByRole('button',{name:'Still write-protected → Next',exact:true}).count(),0);
 // Restart must discard both prior approvals.
 await begin('Windows 10 / 11',false);await advanceTo('Your files may be at risk.');
 await wp.getByRole('button',{name:'I have now verified my backup',exact:true}).click();
 assert.equal(await wp.getByRole('checkbox').isChecked(),false);
 for(const os of ['macOS','Linux']){
  await begin(os,false);await advanceTo('Your files may be at risk.');
  assert.equal(await wp.getByRole('button',{name:'Still write-protected → Next',exact:true}).count(),0);
 }
 await page.locator('#wp-language').click();
 assert.equal(await page.locator('html').getAttribute('lang'),'hi');
 assert.match(await wp.innerText(),/ज़रूरी फाइलें बचाइए/);
 assert.match(await wp.locator('.risk-label').innerText(),/फाइल सिस्टम/);
 await page.locator('#wp-language').click();
 await begin('Windows 10 / 11',true);await next();
 await wp.getByRole('button',{name:'Copy',exact:true}).click();
 assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'diskmgmt.msc');
 await next();assert.equal(await wp.locator('pre').getAttribute('tabindex'),'0');
 console.log('PASS dedicated wizard routing, Windows/macOS/Linux backup gates, controller confirmation/revocation, restart, Hindi, copy and focus');
 await page.setViewportSize({width:360,height:900});await page.goto(base+'/usb-rescue/write-protection.html');
 await loadImages();
 await page.screenshot({path:path.join(artifacts,'write-protection-mobile.png'),fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/guides/usb-write-protection/');
 await loadImages();
 await page.screenshot({path:path.join(artifacts,'write-protection-guide-desktop.png'),fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/');
 await fs.mkdir(artifacts,{recursive:true});
 await page.screenshot({path:path.join(artifacts,'home-desktop.png'),fullPage:true});
 await page.evaluate(()=>{localStorage.setItem('portfolio-theme','dark')});await page.reload();
 await page.screenshot({path:path.join(artifacts,'home-dark.png'),fullPage:true});
 await page.setViewportSize({width:360,height:800});
 await page.screenshot({path:path.join(artifacts,'home-mobile.png'),fullPage:true});
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:360,height:800}});
 const plain=await nojs.newPage();await plain.goto(base+'/guides/usb-troubleshooting/');
 assert.equal(await plain.locator('#nav-links a:visible').count(),3);assert.ok(await plain.locator('article.prose').innerText());
 assert.equal(await plain.locator('[data-nav-toggle]:visible').count(),0);
 await plain.goto(base+'/usb-rescue/');assert.ok(await plain.locator('noscript a').first().isVisible());
 await plain.goto(base+'/usb-rescue/write-protection.html');assert.ok(await plain.locator('noscript a').first().isVisible());
 console.log('PASS no-JavaScript navigation, article and USB fallback');
 assert.deepEqual(errors,[],'Browser exceptions');assert.deepEqual(failed,[],'Failed network responses');
 console.log('ALL BROWSER CHECKS PASSED');
 } finally { await browser.close(); }
})();
