#!/usr/bin/env node
// Kontrola i zrzuty rycin w kroju strony nerwowej. Wzór: figtool.js z Brzuszka.
//   node kontrola.mjs KATALOG_NA_ZRZUTY <id> [<id>…]   → <id>_tel.png (360 px, 2×), <id>_duzy.png (900 px); napisy poza ramką, nachodzące na siebie, odnośniki przez napisy
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), TU = path.dirname(fileURLToPath(import.meta.url)), K = path.resolve(TU, '../../../robocza/final/src/kroje'), [DO, ...ids] = process.argv.slice(2); fs.mkdirSync(DO, { recursive: true });
const F = `@font-face{font-family:A;src:url(file://${K}/Atkinson-latin.woff2);font-weight:400 700}@font-face{font-family:A;src:url(file://${K}/Atkinson-latin-ext.woff2);font-weight:400 700;unicode-range:U+0100-024F,U+2C60-2C7F}`;
const str = (w, svg) => `<!doctype html><meta charset=utf8><style>${F}body{margin:0;background:#eee6f8}.b{width:${w}px;padding:8px;box-sizing:border-box;background:#fdfbf2;color:#1b2520}.b svg{display:block;width:100%;height:auto;font-family:A}</style><div class=b>${svg}</div>`;
const b = await chromium.launch(); let zle = 0;
for (const id of ids) {
  const svg = fs.readFileSync(path.join(TU, '..', id + '.svg'), 'utf8'); console.log(`[${id}] ${(svg.length / 1024).toFixed(0)} KB`);
  for (const q of ['<script', '<style', '<image', '<filter', '<foreignObject', 'font-family']) if (svg.includes(q)) { zle++; console.log('  NIEDOZWOLONE ' + q); }
  for (const [n, w, s] of [['tel', 360, 2], ['duzy', 900, 1]]) {
    const t = path.join(DO, `_${id}_${process.pid}.html`); fs.writeFileSync(t, str(w, svg)); const p = await b.newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: s }); await p.goto('file://' + t); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    if (n === 'tel') { const r = await p.evaluate(() => {
      const s = document.querySelector('svg'), vb = s.viewBox.baseVal, inv = s.getScreenCTM().inverse(), L = [], poza = [], na = [], li = new Set(); let mf = 99;
      const pt = (e, x, y) => { const q = s.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(inv.multiply(e.getScreenCTM())); };
      [...s.querySelectorAll('text')].forEach((t, i) => { const T = [...t.querySelectorAll('tspan')]; (T.length ? T : [t]).forEach(e => { if (!e.textContent.trim()) return; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let k = 0; k < e.getNumberOfChars(); k++) { const q = e.getExtentOfChar(k), a = pt(t, q.x, q.y), c = pt(t, q.x + q.width, q.y + q.height); x0 = Math.min(x0, a.x, c.x); x1 = Math.max(x1, a.x, c.x); y0 = Math.min(y0, a.y, c.y); y1 = Math.max(y1, a.y, c.y); } const fs = parseFloat(getComputedStyle(e).fontSize); mf = Math.min(mf, fs); L.push({ i, t: e.textContent.slice(0, 28), ...(t.getAttribute('transform') ? { x0: x0 + fs * .18, x1: x1 - fs * .2, y0, y1 } : { x0, x1, y0: y0 + fs * .18, y1: y1 - fs * .2 }) }); }); });
      L.forEach(r => { if (r.x0 < 2 || r.y0 < 0 || r.x1 > vb.width - 2 || r.y1 > vb.height) poza.push(`${r.t} [${r.x0.toFixed(0)}…${r.x1.toFixed(0)}]`); });
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], c = L[j]; if (a.i !== c.i && Math.min(a.x1, c.x1) - Math.max(a.x0, c.x0) > 1 && Math.min(a.y1, c.y1) - Math.max(a.y0, c.y0) > 2) na.push(`${a.t} ↔ ${c.t}`); }
      [...s.querySelectorAll('path[data-o]')].forEach(e => { const n = e.getTotalLength(); for (let d = 0; d <= n; d += 1.5) { const m = e.getPointAtLength(d); L.forEach(r => { if (m.x > r.x0 + 1 && m.x < r.x1 - 1 && m.y > r.y0 + 1 && m.y < r.y1 - 1) li.add(r.t); }); } });
      return { ile: L.length, mf, wys: vb.height, poza, na, li: [...li] }; });
      console.log(`  napisów ${r.ile}, najmniejszy ${r.mf}, wysokość ${r.wys}`); for (const [k, o] of [['poza', 'POZA RAMKĄ'], ['na', 'NACHODZĄ'], ['li', 'ODNOŚNIK PRZEZ NAPIS']]) if (r[k].length) { zle++; console.log(`  ${o}: ${r[k].join('; ')}`); } }
    await (await p.$('.b')).screenshot({ path: path.join(DO, `${id}_${n}.png`) }); await p.close(); fs.unlinkSync(t);
  }
}
await b.close(); process.exit(zle ? 2 : 0);
