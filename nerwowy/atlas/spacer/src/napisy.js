// NAZWY W ŚWIECIE: kropka na strukturze i napis obok. Bierze najważniejsze z tego, co naprawdę widać; limity jak w atlasie (telefon 4–5, tablet 7–8). Napis i kropkę można dotknąć, ale nie zabierają dotyku: ruch zaczęty na napisie chodzi i rozgląda się normalnie, a krótkie dotknięcie sprawdza pod().
import * as THREE from 'three';
import { h } from '../../silnik/powloka/ui.js';
import { SKALA } from './swiat.js';
const LIMIT = { telefon: 4, tablet: 7, komputer: 11 }, ZASIEG = [40, 17, 9, 5.5], V = () => new THREE.Vector3();
/** o ile głębiej niż ściana, o którą opiera się kamera, może leżeć napis; ujścia kanałów w przedsionku są dla maskotki zatkane, a widać w głąb */
export const zapas = q => (q.p === 'v' && /^(odnoga|banka|banki|kanal-pol|kanaly|otwor-przeds)/.test(q.i) ? 3.4 : .34);
/** o: {el, L: pętla, dane: {karty, napisy}, urz(), jezyk(), zajete() → prostokąty, za() → identyfikatory prześwitujące, wyb() → wybrany} */
export function napisy(o) {
  const warstwa = h('div', { class: 'su-napisy' }); o.el.append(warstwa); const K = o.dane.karty, N = o.dane.napisy.map(q => ({ ...q, v: new THREE.Vector3(...q.x).divideScalar(SKALA[q.p]), nn: new THREE.Vector3(...q.n) })), M = new Map(), a = V(), b = V(), d = V(); let pok = 'p', wid = 1, cz = 1, miary = new Map();
  const tekst = q => { const k = K[q.i]; return o.jezyk() === 'la' && k.la ? k.la : q.i.startsWith('sciana-') || q.w === 0 ? (k.skr || k.pl) : k.skr && q.p !== 'l' && /^(głowa|szyjka|podstawa|trzon|rękojeść|odnoga|wyrostek|część|cieśń)/.test(k.skr) ? k.pl.replace(/ (przewodu słuchowego zewnętrznego|przewodu słuchowego)$/, '') : k.skr || k.pl; };
  const widac = (q, D, dl, duch) => { if (q.p === 'l') return o.przeslona(q, D, dl); if (duch) return true; const L = o.L; return L.FZ.droga(L.g, L.kam.position, D, dl + .3, 0) >= dl - zapas(q); };
  function el(q) { let e = M.get(q.i); if (!e) { const t = h('span', {}), n = h('button', { type: 'button', class: 'su-nap' + (q.w === 0 ? ' su-gl' : ''), tabindex: -1 }, h('i', {}), t); warstwa.append(n); M.set(q.i, e = { n, t, q }); } const tt = tekst(q); if (e.tt !== tt) { e.tt = tt; e.t.textContent = tt; e.n.lang = o.jezyk() === 'la' && K[q.i].la ? 'la' : 'pl'; e.w = 0; } e.q = q; return e; }
  function dobierz() {
    const L = o.L, kam = L.kam, W = o.el.clientWidth, H = o.el.clientHeight, za = new Set(o.za()), wyb = o.wyb(), kand = [], tel = o.urz() === 'telefon'; kam.getWorldDirection(b);
    for (const q of N) {
      const duch = za.has(q.i) && (q.p === 'z' || q.p === 'l' || q.p === 'v'); if (!duch && (q.p !== pok || q.z && q.z !== wid)) continue; if (duch && kand.some(x => x.q.i === q.i)) continue; const mm = d.copy(q.v).sub(kam.position).length() * SKALA[q.p], jest = M.get(q.i)?.jest, w = q.i === wyb ? -3 : duch ? -2 : q.w; if (w > 0 && pok !== 'l' && mm > ZASIEG[w] * (jest ? 1.15 : 1) || q.t && q.i !== wyb && !duch && mm > 4) continue; if (d.dot(b) <= .1) continue;
      a.copy(q.v).project(kam); const x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H; if (x < 16 || x > W - 16 || y < 64 || y > H - 34) continue; d.normalize(); const nz = duch || q.i === wyb && o.duch(q.i); if (!nz && q.p !== 'l' && d.dot(q.nn) > -.04) continue; kand.push({ q, x, y, mm, duch: nz, oc: (w < 0 ? w * 40 : w * 9) + mm * .55 + 9 * Math.hypot(a.x, a.y * .8) - (jest ? 5 : 0) + (q.t ? 14 : 0), D: d.clone() });
    }
    kand.sort((p, q) => p.oc - q.oc); const zaj = o.zajete().slice(), ma = new Set(), lim = LIMIT[o.urz()] + (za.size ? 1 : 0); let pr = 0; const ui = zaj.length;
    for (const k of kand) {
      if (ma.size >= lim || pr > 40) break; if (ma.has(k.q.i)) continue; pr++; if (!widac(k.q, k.D, k.mm / SKALA[k.q.p], k.duch)) continue; const e = el(k.q); if (!e.w) { e.n.style.maxWidth = tel ? '128px' : '190px'; e.w = e.t.offsetWidth; e.h = e.t.offsetHeight; }
      if (k.q.i !== wyb && zaj.some((r, i) => (r.m ? k.x > r.x + r.w * .2 && k.x < r.x + r.w * .8 && k.y > r.y + r.h * .1 && k.y < r.y + r.h * .95 : (i >= ui || r.k) && k.x + 7 > r.x && k.x - 7 < r.x + r.w && k.y + 7 > r.y && k.y - 7 < r.y + r.h))) continue;                 // kropka nie staje na cudzym napisie ani na maskotce
      let ok = null; for (const s of e.jest ? [e.s, 0, 1, 2, 3] : [0, 1, 2, 3]) { const x0 = s === 0 ? k.x + 10 : s === 1 ? k.x - 10 - e.w : k.x - e.w / 2, y0 = s < 2 ? k.y - e.h / 2 : s === 2 ? k.y - 10 - e.h : k.y + 10; if (x0 < 8 || x0 + e.w > W - 8 || y0 < 60 || y0 + e.h > H - 10) continue; if (zaj.some(r => x0 < r.x + r.w + 6 && x0 + e.w > r.x - 6 && y0 < r.y + r.h + 4 && y0 + e.h > r.y - 4)) continue; ok = { s, x: x0, y: y0 }; break; }
      if (!ok) continue; e.s = ok.s; zaj.push({ x: Math.min(ok.x, k.x - 6), y: Math.min(ok.y, k.y - 6), w: Math.max(ok.x + e.w, k.x + 6) - Math.min(ok.x, k.x - 6), h: Math.max(ok.y + e.h, k.y + 6) - Math.min(ok.y, k.y - 6) }); ma.add(k.q.i);
    }
    for (const [i, e] of M) { const j = ma.has(i); if (j !== !!e.jest) { e.jest = j; e.n.classList.toggle('su-jest', j); if (j) e.od = 0; } if (j) { e.n.classList.toggle('su-wyb', i === wyb); if (e.ks !== e.s) { e.ks = e.s; e.n.dataset.s = e.s; } } }
  }
  /** co klatkę: położenia; co ok. 0,2 s – wybór na nowo */
  function klatka(dt) { cz += dt; if (cz > .2) { cz = 0; dobierz(); } const W = o.el.clientWidth, H = o.el.clientHeight; for (const e of M.values()) { if (!e.jest) continue; a.copy(e.q.v).project(o.L.kam); const x = (a.x + 1) / 2 * W, y = (1 - a.y) / 2 * H, zly = a.z > 1; e.n.style.transform = zly ? 'translate(-999px,0)' : `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } }
  return { klatka, ustPokoj(p) { pok = p; cz = 1; }, /** błędnik z zewnątrz: 1 – ślimak cały, 2 – otwarty */ ustWidok(w) { wid = w; cz = 1; }, tu: q => q.p === pok && (!q.z || q.z === wid), odswiez() { for (const e of M.values()) e.w = 0; for (const e of M.values()) el(e.q); cz = 1; }, N, widoczne: () => [...M].filter(([, e]) => e.jest).map(([i, e]) => ({ i, t: e.tt, r: e.t.getBoundingClientRect() })), 
    /** nazwa pod dotkniętym punktem (z zapasem na palec) albo null */
    pod(x, y) { const b0 = o.el.getBoundingClientRect(); let naj = null, bo = 1e9; for (const [i, e] of M) { if (!e.jest) continue; for (const [el_, z] of [[e.t, 5], [e.n.firstChild, 11]]) { const r = el_.getBoundingClientRect(), X = x + b0.x, Y = y + b0.y; if (X < r.x - z || X > r.right + z || Y < r.y - z || Y > r.bottom + z) continue; const d = Math.hypot(X - r.x - r.width / 2, Y - r.y - r.height / 2) / Math.max(20, r.width); if (d < bo) { bo = d; naj = i; } } } return naj; },
    zwolnij: () => warstwa.remove() };
}
