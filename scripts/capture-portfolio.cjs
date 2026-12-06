// Optional development QA. Uses an existing Playwright/Chrome installation.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');
const phase = process.argv[2] || 'after';
assert.match(phase, /^[a-z0-9-]+$/, 'Use a simple capture label');
const destination = path.resolve(__dirname, '../artifacts/redesign', phase);
const base = process.env.BASE_URL || 'http://127.0.0.1:4173';
const routes = ['/', '/services/', '/broker-api-trading-apps/', '/chrome-extensions/', '/fast-seo-websites/', '/travel-cms-automation/', '/projects/', '/about/', '/contact/', '/guides/', '/tools/',
  '/projects/inboxfoundry/', '/projects/travelmore-trips/', '/projects/shoonya-analyst/', '/projects/expenseflow/',
  '/projects/applianceadda/', '/projects/travelwithyk/', '/projects/nse-research/', '/projects/usb-rescue/', '/guides/usb-troubleshooting/'];
const sizes = [[360, 800], [390, 844], [768, 1024], [1440, 900], [1920, 1080]];
(async () => {
  await fs.mkdir(destination, { recursive: true });
  const browser = await chromium.launch({ headless: true,
    ...(process.env.CHROME_EXECUTABLE ? { executablePath: process.env.CHROME_EXECUTABLE } : {}) });
  try {
    const context = await browser.newContext({ colorScheme: 'dark', reducedMotion: 'reduce' });
    const page = await context.newPage();
    const metrics = [];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const route of routes) {
        const response = await page.goto(base + route);
        assert.equal(response.status(), 200, route);
        await page.locator('img').evaluateAll(async images => {
          images.forEach(image => { image.loading = 'eager'; });
          await Promise.all(images.map(image => image.decode().catch(() => {})));
        });
        const result = await page.evaluate(() => ({
          width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          sections: document.querySelectorAll('main > section').length,
          brokenImages: [...document.images].filter(image => !image.naturalWidth).map(image => image.src),
          h1: document.querySelector('h1').innerText,
          header: document.querySelector('.site-header').getBoundingClientRect().height
        }));
        assert.ok(result.scrollWidth <= width + 1, `${route} overflow at ${width}px`);
        assert.deepEqual(result.brokenImages, [], `${route} broken images`);
        metrics.push({ route, ...result });
        const name = route === '/' ? 'home' : route.replaceAll('/', '-').slice(1, -1);
        await page.screenshot({ path: path.join(destination, `${name}-${width}.png`), fullPage: true });
      }
      console.log(`PASS ${width} × ${height}: ${routes.length} routes captured`);
    }
    await fs.writeFile(path.join(destination, 'metrics.json'), JSON.stringify(metrics, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
