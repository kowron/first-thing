#!/usr/bin/env node
// Arkusze wszystkich rycin rozdziału tak, jak widać je w panelu na tablecie (suwak na początku i na końcu) – do kontroli treści.
//   node ryciny.mjs KATALOG_WYDANIA KATALOG_NA_OBRAZY [rozdział …]      → <rozdział>.png; w konsoli ryciny, które się nie pokazały, i błędy
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), [W, DO, ...wyb] = process.argv.slice(2); fs.mkdirSync(DO, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1660, height: 842 } }); p.on('pageerror', e => console.log('błąd strony: ' + e.message)); p.on('console', m => m.type() === 'warning' && !/GPU stall|GL Driver/.test(m.text()) && console.log(m.text()));
await p.goto('file://' + path.resolve(W) + '/index.html#notatki'); await p.waitForSelector('.nt-sek');
for (const r of await p.evaluate(() => NOTATKI_SPIS.r.map(r => r.id))) {
  if (wyb.length && !wyb.includes(r)) continue; await p.evaluate(r => NotatkiDzialu.otworz(r), r); await p.waitForTimeout(700); const kol = (await p.evaluate(() => NotatkiDzialu.stan())).kol, O = [];
  const gotowa = async () => { await p.waitForTimeout(350); await p.waitForFunction(() => !document.querySelector('.nt-czeka, .zmienia'), null, { timeout: 30000 }).catch(() => console.log('nie wczytała się: ' + r + ' ' + O.length)); await p.waitForTimeout(450); };
  for (let i = 0; i < kol.length; i++) {
    for (let n = 0; n < 99; n++) { const t = await p.evaluate(() => NotatkiDzialu.stan().widac); const d = i - kol.indexOf(t); if (!d) break; await p.evaluate(d => document.querySelector(`.nt-lewa [data-ryc="${Math.sign(d)}"]`).click(), d); }
    await gotowa(); const zdj = async pod => O.push([pod, (await p.locator('.nt-lewa .nt-ryc').screenshot()).toString('base64')]); await zdj(kol[i]);
    if (await p.evaluate(() => { const s = document.querySelector('.nt-suwak'); if (s.hidden) return false; const q = s.querySelector('input'); q.value = q.max; q.dispatchEvent(new Event('input')); return true; })) { await p.waitForTimeout(1300); await zdj(kol[i] + ' – koniec suwaka'); }
  }
  const a = await b.newPage({ viewport: { width: 1660, height: 400 } }); await a.setContent(`<body style="margin:8px;font:16px sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${O.map(([t, d]) => `<div>${t}<br><img style="width:100%" src="data:image/png;base64,${d}"></div>`).join('')}`); await a.waitForTimeout(300); await a.screenshot({ path: `${DO}/${r}.png`, fullPage: true }); await a.close(); console.log(`${r}: ${kol.length} rycin`);
}
await b.close();
