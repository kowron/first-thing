// ZNAKI – to, w czym nić się kończy albo przez co przechodzi. Rysuje się je przez Kartkę (R.miesien, R.zwoj…), tutaj są same kształty.
import { el, kl } from './nici.js';
const C = { filter: 'url(#sch-f-cien)' };
/** pierścień z porcelany, przez który przechodzi nić: tył rysujemy pod nićmi (r1), przód nad nimi (r2) */
export function pierscien(r1, r2, x, y, kat, w, g = 7) {
  const t = `translate(${x} ${y}) rotate(${kat})`, ry = w / 2 + 5, rx = Math.max(5, ry * .3), luk = (p, s, sz, k = 0) => el('path', { d: `M${k} ${-ry + (k ? 2 : 0)}A${rx} ${ry} 0 0 ${s} ${k} ${k ? ry - 6 : ry}`, fill: 'none', ...sz }, p);
  const a = el('g', { transform: t, class: 'pierscien' }, r1), b = el('g', { transform: t, class: 'pierscien' }, r2);
  luk(a, 1, { stroke: '#8E78BC', 'stroke-width': g + 1.6 }); luk(a, 1, { stroke: '#CFC2E6', 'stroke-width': g - .6 });
  luk(b, 0, { stroke: '#8E78BC', 'stroke-width': g + 1.8 }); luk(b, 0, { stroke: '#F7F3FC', 'stroke-width': g }); luk(b, 0, { stroke: '#fff', 'stroke-width': g * .34, 'stroke-linecap': 'round' }, -1.2);
  return [a, b];
}
/** kula: zwój albo jądro. b: zwoj (ametyst), ruch, czucie, pw, ws */
export const zwoj = (r, x, y, R, b = 'zwoj', a = {}) => { const g = el('g', { transform: `translate(${x} ${y}) rotate(${a.kat || 0})`, class: 'zwoj' }, r); el('ellipse', { rx: R, ry: R * (a.sp || .82), fill: `url(#sch-g-${b})`, ...C, opacity: a.kr || 1 }, g); el('ellipse', { cx: -R * .28, cy: -R * .34, rx: R * .36, ry: R * .17, fill: '#fff', opacity: .62, transform: 'rotate(-18)' }, g); return g; };
export const wrzeciono = (r, x, y, s = 1, kat = 90) => { const g = el('g', { transform: `translate(${x} ${y}) rotate(${kat}) scale(${s})`, class: 'wrzeciono', ...C }, r); el('path', { d: 'M0-19C7-9 8.500-4 8.500 0S7 9 0 19C-7 9-8.500 4-8.500 0S-7-9 0-19Z', fill: 'url(#sch-g-miesien)', stroke: '#8A1839', 'stroke-width': 1.1 }, g); el('path', { d: 'M0-15C-3.600-6-3.600 6 0 15M0-15C3.600-6 3.600 6 0 15', stroke: '#FBC4D1', 'stroke-width': 1, fill: 'none', opacity: .85 }, g); return g; };
export const kropla = (r, x, y, s = 1) => { const g = el('g', { transform: `translate(${x} ${y}) scale(${s})`, class: 'kropla', ...C }, r); el('path', { d: 'M0-14C6-6 10-1.500 10 4a10 10 0 0 1-20 0C-10-1.500-6-6 0-14Z', fill: 'url(#sch-g-gruczol)', stroke: '#9A4C08', 'stroke-width': 1.1 }, g); el('path', { d: 'M-5.600 4.500a5.600 5.600 0 0 0 4 5.400', stroke: '#FFEBD6', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, g); return g; };
export const platek = (r, x, y, s = 1, kat = 0) => { const g = el('g', { transform: `translate(${x} ${y}) rotate(${kat}) scale(${s})`, class: 'platek', ...C }, r); el('path', { d: 'M-14-7Q-7-12 0-7T14-7V7Q7 12 0 7T-14 7Z', fill: 'url(#sch-g-skora)', stroke: '#194690', 'stroke-width': 1.1 }, g); el('path', { d: 'M-12-1.500Q-6-6 0-1.500T12-1.500', stroke: '#D6E6FC', 'stroke-width': 1.500, fill: 'none' }, g); return g; };
/** staw: główka w panewce, między nimi jasna szpara */
export const staw = (r, x, y, s = 1, kat = 0) => { const g = el('g', { transform: `translate(${x} ${y}) rotate(${kat}) scale(${s})`, class: 'staw', ...C }, r); el('path', { d: 'M-1.500-13.500A13.500 13.500 0 0 0-1.500 13.500L-4.500 8.500A9 9 0 0 1-4.500-8.500Z', fill: 'url(#sch-g-skora)', stroke: '#194690', 'stroke-width': 1.1, 'stroke-linejoin': 'round' }, g); el('circle', { cx: 3.5, r: 8.200, fill: '#F7F3FC', stroke: '#194690', 'stroke-width': 1.1 }, g); el('path', { d: 'M0-4.500A6 6 0 0 1 5-6', stroke: '#fff', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, g); return g; };
/** kolbka: zakończenie nici w jądrze albo zwoju */
export const kolbka = (r, x, y, kat, ton, ciemna, s = 1) => el('path', { transform: `translate(${x} ${y}) rotate(${kat}) scale(${s})`, d: 'M-1-2C3-2 4-6.500 8-6.500L8 6.500C4 6.500 3 2-1 2Z', class: `kolbka pk-${ton}${ciemna ? ' ciemna' : ''}` }, r);
/** krążek z kropkami: przecięty koniec nerwu – tyle punktów, ile nici, w ich barwach */
export function krazek(r, x, y, tony) {
  const n = tony.length, R = [0, 4.4, 6.6, 8.6, 11.2, 13.6, 16.4][n] || 16.4, U = n === 1 ? [[0, 0]] : n <= 6 ? Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i / n * 2 * Math.PI, q = n === 2 ? 4.4 : n === 3 ? 4.8 : n === 4 ? 5.2 : 5.9; return [Math.cos(a) * q, Math.sin(a) * q]; }) : [[0, 0], ...Array.from({ length: n - 1 }, (_, i) => { const a = i / (n - 1) * 2 * Math.PI; return [Math.cos(a) * 6.8, Math.sin(a) * 6.8]; })];
  const sk = R / 9.8, pr = Math.max(2.3, R * .25), g = el('g', { class: 'krazek', transform: `translate(${x} ${y})` }, r); el('circle', { r: R + 3.2, fill: '#fff', ...C }, g); el('circle', { r: R + 1.6, fill: '#FBF3DF', stroke: '#B98A2C', 'stroke-width': 1.5 }, g);
  U.forEach((u, i) => el('circle', { cx: u[0] * sk * 1.02, cy: u[1] * sk * 1.02, r: pr, class: 'pk-' + tony[i] }, g)); return g;
}
/** napis; t – tekst albo lista wierszy; klasy z WIZJA.md, p. 3: nap, nap-la, nap-m, nap-m ciemny, nap-os, nap-cz */
export function napis(r, x, y, klasa, t, kot, a = {}) { const { wys = 16, ...reszta } = a, e = el('text', { x, y, class: kl('t ' + klasa), 'text-anchor': kot, ...reszta }, r), L = [].concat(t); if (L.length === 1) e.textContent = L[0]; else L.forEach((s, i) => { el('tspan', { x, dy: i ? wys : 0 }, e).textContent = s; }); return e; }
/** 'Th1' → Th z małą jedynką u dołu (do napisu na rdzeniu) */
export function segment(r, x, y, klasa, s) { const e = el('text', { x, y, class: kl('t ' + klasa), 'text-anchor': 'middle' }, r), [, a, b] = /^(\D+)(.*)$/.exec(s) || [0, s, '']; e.append(a); if (b) el('tspan', { dy: 4, 'font-size': 12 }, e).textContent = b; return e; }
