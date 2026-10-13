"""Optional browser smoke test (Playwright + Chromium installed on developer machine)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True, args=['--no-sandbox'], **({'executable_path':'/usr/bin/chromium'} if Path('/usr/bin/chromium').exists() else {}))
    page=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content((ROOT/'index.html').read_text(encoding='utf8'))
    page.add_style_tag(content=(ROOT/'assets/styles.css').read_text(encoding='utf8'))
    page.add_script_tag(content=(ROOT/'assets/wizard.js').read_text(encoding='utf8'))
    assert page.locator('#step h3').inner_text()=='Which system are you using?'
    page.screenshot(path=str(ROOT/'assets/preview-mobile.png'),full_page=True)
    page.get_by_role('button',name='🪟 Windows 10 / 11').click()
    page.get_by_role('button',name='My files are backed up / nothing important').click()
    assert page.get_by_role('button',name='🧭 I am not sure — help me find the problem').is_visible()
    page.screenshot(path=str(ROOT/'assets/preview-diagnosis-mobile.png'),full_page=True)
    page.get_by_role('button',name='🧭 I am not sure — help me find the problem').click()
    page.get_by_role('button',name='No, nothing like that').click()
    page.get_by_role('button',name='I cannot find it in Files').click()
    assert 'diskmgmt.msc' in page.locator('#step').inner_text()
    page.get_by_role('button',name='Cannot identify the correct disk').click()
    assert 'Do not guess or format' in page.locator('#step').inner_text()
    page.get_by_role('button',name='Copy observations for help').click()
    page.get_by_role('button',name='↺ Start over').click()
    page.locator('#language').click()
    assert 'डिवाइस' in page.locator('#step h3').inner_text()
    page.locator('#language').click()
    page.get_by_role('button',name='🪟 Windows 10 / 11').click()
    page.get_by_role('button',name='My files are backed up / nothing important').click()
    page.locator('summary').click()
    # Primary repair path uses its own full interactive guide (not the short generic steps).
    assert page.locator('a[href="write-protection.html"]').count() >= 1
    assert page.get_by_role('button',name='Write protected / cannot delete').is_visible()
    # No-backup safety gate: no 'still broken' at destructive stages.
    page.get_by_role('button',name='↺ Start over').click()
    page.get_by_role('button',name='🪟 Windows 10 / 11').click()
    page.get_by_role('button',name='Important files are NOT backed up').click()
    page.locator('summary').click()
    page.get_by_role('button',name='File over 4 GB will not copy').click()
    page.get_by_role('button',name='Still broken → next step').click()
    page.get_by_role('button',name='Still broken → next step').click()
    assert 'Stop here: Important data is not backed up' in page.locator('#step').inner_text()
    assert page.get_by_role('button',name='Still broken → next step').count()==0
    assert not errors, f'Browser runtime errors: {errors}'
    page.set_viewport_size({'width':1280,'height':800})
    page.set_content((ROOT/'index.html').read_text(encoding='utf8'))
    page.add_style_tag(content=(ROOT/'assets/styles.css').read_text(encoding='utf8'))
    page.add_script_tag(content=(ROOT/'assets/wizard.js').read_text(encoding='utf8'))
    page.screenshot(path=str(ROOT/'assets/preview-desktop.png'),full_page=True)
    assert page.locator('a[href="docs/decision-tree.html"]').count()==1
    assert (ROOT/'docs/quick-start.html').exists()
    print('PASS: mobile and desktop browser, language toggle, step navigation, data safety stop, HTML guide file checks; no JavaScript errors')
    browser.close()
