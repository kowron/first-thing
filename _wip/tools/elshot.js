// node elshot.js <html> <hash> <width> <outPrefix> <selector> [max]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [, , html, hash, w, outPrefix, sel, max] = process.argv;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: +w, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.log('PAGEERROR', e.message));
  await page.addInitScript(() => { try { localStorage.setItem('naczyniarum:lang', 'la'); } catch (e) {} });
  await page.goto('file://' + path.resolve(html) + hash);
  await page.waitForTimeout(1500);
  const els = await page.$$(sel);
  console.log('found', els.length);
  let i = 0;
  for (const el of els.slice(0, +(max || 99))) {
    const out = `${outPrefix}-${i++}.png`;
    await el.scrollIntoViewIfNeeded();
    await el.screenshot({ path: out });
    const bb = await el.boundingBox();
    console.log(out, Math.round(bb.width) + 'x' + Math.round(bb.height));
  }
  await browser.close();
})();
