// Gotowe płytki przekrojów: node plytki.mjs              – spis: pola i drogi każdej płytki
//                           node plytki.mjs rdzen-kregowy-szyjny [druga-plytka…] – obraz z siatką współrzędnych do _robocze/plytki/ (żeby wiedzieć, gdzie wpisać własne pole)
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { TU, ATLAS, esbuild, przegladarka } from './dane.mjs';
import { zapewnij, plytkiZPliku, KAT as PODKLADY } from './podklady.mjs';

const KAT = path.join(TU, 'plytki');
export async function spisPlytek() { const W = []; for (const f of fs.readdirSync(KAT).filter(f => f.endsWith('.js') && f[0] !== '_').sort()) { const p = (await import(pathToFileURL(path.join(KAT, f)))).default; if (p?.pola) W.push(`  ${f} – ${p.nazwa}, ${p.poziom} (${p.str || ''}) · pola: ${p.pola.map(q => q.cel).filter(Boolean).join(', ')}${Object.keys(p.drogi || {}).length ? ` · drogi: ${Object.keys(p.drogi).join(', ')}` : ''}`); } return W; }
/** płytka na siatce co 20 jednostek, z identyfikatorami pól */
export async function obraz(pliki, kat = path.join(TU, '_robocze/plytki')) {
  fs.mkdirSync(kat, { recursive: true }); const es = esbuild(), css = fs.readFileSync(path.join(TU, 'rdzen/schematy.css'), 'utf8'), zm = fs.readFileSync(path.join(ATLAS, 'wizja/src/styl/zmienne.css'), 'utf8').replace(/@font-face\s*\{[^}]*\}/g, ''), b = await przegladarka().launch(), p = await b.newPage({ viewport: { width: 1200, height: 900 } }), W = [];
  for (const f of pliki) {
    const PL = await plytkiZPliku(path.resolve(f)), GR = zapewnij(PL, { log: () => {} }), OB = Object.fromEntries(PL.filter(p => GR[p.id]).map(p => [p.id, { g: GR[p.id], url: 'data:image/webp;base64,' + fs.readFileSync(path.join(PODKLADY, p.id + '.webp')).toString('base64') }]));
    const r = await es.build({ bundle: true, format: 'iife', write: false, logLevel: 'silent', charset: 'utf8', stdin: { resolveDir: TU, loader: 'js', contents: `import m from ${JSON.stringify(path.resolve(f))}; import { rysujPlytke, srodekPola, granicePelne as granice, OBRAZY } from './rdzen/plytki.js'; const p = m.przekroj?.plytka.czesci?.[${+(process.env.CZESC || 1) - 1}]?.p || m.przekroj?.plytka || m; for (const [k, v] of Object.entries(${JSON.stringify(OB)})) OBRAZY.set(k, v); import { wzorniki } from './rdzen/wzorniki.js'; import { el } from './rdzen/nici.js';
      wzorniki(); const G = granice(p), x0 = p.bezOdbicia ? G.x0 - 16 : -40, x1 = G.x1 + 100, y0 = G.y0 - 16, y1 = G.y1 + 16, s = el('svg', { viewBox: [x0, y0, x1 - x0, y1 - y0].join(' '), width: 1200, height: 900 }, document.querySelector('.an-schemat'));
      rysujPlytke(s, p, { duzy: true, drogi: Object.keys(p.drogi || {}), strona: 1 }); const kk = Math.max(x1 - x0, (y1 - y0) * 1.33) / 340; const g = el('g', { 'font-size': 4.6 * kk, 'font-family': 'sans-serif' }, s), t = (x, y, w, a = {}) => { const e = el('text', { x, y, ...a }, g); e.textContent = w; };
      for (let x = Math.ceil(x0 / 20) * 20; x < x1; x += 20) { el('path', { d: 'M' + x + ' ' + y0 + 'V' + y1, stroke: x ? '#0006' : '#c00', 'stroke-width': .25 }, g); t(x + .6, y0 + 5, x); } for (let y = Math.ceil(y0 / 20) * 20; y < y1; y += 20) { el('path', { d: 'M' + x0 + ' ' + y + 'H' + x1, stroke: y ? '#0006' : '#c00', 'stroke-width': .25 }, g); t(x0 + .6, y - .6, y); }
      for (const [id, q, ile] of [...p.pola.map(q => [q.cel, q]), ...Object.entries(p.drogi || {}).map(([id, q]) => ['droga: ' + id, q])]) if (id) { const [x, y] = srodekPola(q, p.bezOdbicia); el('circle', { cx: x, cy: y, r: .9, fill: '#c00' }, g); t(x + 1.6, y + 1.6, id, { 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 1.4 }); }` } });
    await p.setContent(`<!doctype html><meta charset="utf-8"><style>${zm}${css} body{margin:0;background:#fff} .an-schemat .sch-malowana > .sch-pole path, .an-schemat .sch-malowana > .sch-pole ellipse { stroke-opacity: .8 !important; stroke-width: .8px !important; }</style><div class="an"><div class="an-schemat"></div></div>`); await p.addScriptTag({ content: r.outputFiles[0].text }); const o = path.join(kat, path.basename(f, '.js') + '.png'); await p.screenshot({ path: o }); W.push(o);
  }
  await b.close(); return W;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const A = process.argv.slice(2); if (!A.length) { console.log((await spisPlytek()).join('\n')); process.exit(0); }
  try { const L = A[0] === 'wszystkie' ? fs.readdirSync(KAT).filter(f => f.endsWith('.js')) : A.map(x => (x.endsWith('.js') ? x : x + '.js')); console.log((await obraz(L.map(f => (fs.existsSync(f) ? f : path.join(KAT, path.basename(f)))))).join('\n')); process.exit(0); } catch (e) { console.error(e.message); process.exit(1); }
}
