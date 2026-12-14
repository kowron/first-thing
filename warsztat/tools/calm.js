// node tools/calm.js <html> <outprefix> <w> <h> — screenshots with prefers-reduced-motion: reduce for the main views (first screen of each)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const [,, html, out, w = '390', h = '844'] = process.argv; const W = +w, mobile = W < 700;
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: W, height: +h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await p.addInitScript(() => { try { localStorage.setItem('naczyniarum:lang', 'la'); } catch (e) {} });
  await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(1200);
  const tabs = await p.$$eval('.tabs button', bs => bs.map(x => x.id || x.getAttribute('data-v') || x.textContent));
  console.log('tabs', tabs.join(','));
  const n = await p.$$('.tabs button'); let i = 0;
  for (const t of n) { if (!(await t.isVisible())) continue; if (mobile) await t.tap(); else await t.click(); await p.waitForTimeout(700); await p.screenshot({ path: out + '-' + (i++) + '.png' });
    const inv = await p.evaluate(() => { const bad = []; document.querySelectorAll('#app *, #top *').forEach(e => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); if (r.width > 4 && r.height > 4 && (cs.opacity === '0' || cs.scale === '0' || /matrix\(0, 0, 0, 0/.test(cs.transform)) && !e.closest('[hidden]') && cs.visibility !== 'hidden' && cs.display !== 'none') bad.push((e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) + '|' + e.tagName + '|op' + cs.opacity + '|sc' + cs.scale); }); return [...new Set(bad)].slice(0, 30); });
    console.log('view', i - 1, 'zero-opacity/scale elements:', inv.length ? inv.join('  ;  ') : 'none'); }
  console.log(errs.length ? errs.join(' | ') : 'no errors'); await b.close();
})();
