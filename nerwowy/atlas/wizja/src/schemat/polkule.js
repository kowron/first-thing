// Przekrój czołowy półkul (przez tylną odnogę torebki wewnętrznej) – góra każdej „drogi przez piętra”.
import { el, krzywa } from './nici.js'; import { zamk } from './przekroje.js';
const odb = P => P.map(([x, y]) => [-x, y]).reverse(), cal = P => [...P, ...odb(P).filter(([x]) => x < -.5)];
// obrys prawej połowy bez bruzd; od szczeliny podłużnej przez sklepistość, bruzdę boczną i płat skroniowy do środka
const BAZA = [[6, -46], [6, -74], [14, -100], [44, -113], [84, -108], [122, -90], [152, -60], [169, -24], [170, 10]];
const SKRON = [[166, 44], [168, 66], [154, 90], [126, 103], [94, 100], [66, 86]];
/** pofałdowanie: bruzda to wąskie, zaokrąglone wcięcie, zakręt – łagodny pagórek między dwiema bruzdami */
function faldy(P, gdzie) { const L = krzywa(P, 2), n = L.length, W = []; const nor = i => { const a = L[Math.max(0, i - 3)], b = L[Math.min(n - 1, i + 3)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / d, -(b[0] - a[0]) / d]; }; const p = (t, o) => { const i = Math.max(0, Math.min(n - 1, Math.round(t * (n - 1)))), m = nor(i); return [L[i][0] + m[0] * o, L[i][1] + m[1] * o]; };
  let pop = 0; const zakret = (a, b) => { const d = b - a; W.push(p(a + d * .24, 3.6), p(a + d * .5, 5.4), p(a + d * .76, 3.6)); }; for (const [t, g] of gdzie) { zakret(pop, t); W.push(p(t - .011, -1), p(t - .006, -g * .6), p(t, -g), p(t + .006, -g * .6), p(t + .011, -1)); pop = t; } zakret(pop, 1); return { W, p }; }
const G = faldy(BAZA, [[.15, 6], [.28, 13], [.385, 17], [.49, 24], [.6, 17], [.705, 21], [.81, 15], [.91, 12]]), T = faldy(SKRON, [[.27, 11], [.52, 13], [.8, 7]]);
export const OBRYS = cal([[0, -40], ...G.W, [158, 22], [134, 14], [112, 8], [101, 8], [103, 17], [120, 22], [144, 30], [160, 36], ...T.W, [56, 78], [46, 66], [40, 74], [30, 78], [14, 71], [0, 67]]);
/** miejsce na korze: t 0–1 od szczeliny podłużnej do bruzdy bocznej; w – ile w głąb */
export const naKorze = (t, w = 7) => G.p(t, -w);
export const JADRA = [['cialo', '#FFF7E3', [[0, -40], [30, -42], [58, -54], [74, -56], [60, -44], [36, -33], [0, -30]], 'ciało modzelowate', 1], ['komb', 'url(#p-pl)', [[4, -27], [22, -30], [44, -39], [53, -35], [40, -22], [20, -13], [5, -15]], 'komora boczna'], ['kom3', 'url(#p-pl)', [[0, -6], [3.4, 6], [3, 26], [0, 34]], 'komora trzecia', 1], ['ogon', 'url(#p-sz)', { e: [60, -27, 8, 12, 34] }, 'jądro ogoniaste'], ['wzg', 'url(#p-sz)', [[5, -8], [22, -14], [38, -8], [43, 8], [32, 24], [14, 22], [5, 12]], 'wzgórze'], ['gb', 'url(#p-sz2)', [[62, 10], [76, -8], [82, 6], [80, 24], [68, 24]], 'gałka blada'], ['skor', 'url(#p-sz)', [[80, -14], [92, -20], [101, -8], [101, 10], [92, 28], [84, 24], [86, 6]], 'skorupa'], ['hip', 'url(#p-sz)', [[56, 56], [68, 50], [80, 56], [78, 68], [66, 68], [70, 60], [60, 63]], 'hipokamp']];
export function polkule(g, { duzy = false } = {}) {
  const d = zamk(OBRYS, .92), id = 'c-pol' + (duzy ? 'd' : ''), q = el('g', { class: 'przekroj-tkanki', 'data-poziom': 'kora' }, g); el('clipPath', { id }, q).innerHTML = `<path d="${d}"/>`;
  el('path', { d, fill: '#fff', stroke: '#fff', 'stroke-width': 5, class: 'plyta' }, q); el('path', { d, fill: 'url(#p-plyta)' }, q); el('path', { d, fill: 'none', stroke: 'url(#p-szH)', 'stroke-width': 15, 'clip-path': `url(#${id})`, class: 'st', 'data-st': 'kora' }, q); el('path', { d, fill: 'none', stroke: '#8E74C4', 'stroke-width': 1.2 }, q);
  for (const [k, f, K, , sr] of JADRA) { const a = { fill: f, stroke: '#fff', 'stroke-width': 1.2, class: 'st', 'data-st': k }; for (const z of sr ? [0] : [1, -1]) if (K.e) el('ellipse', { cx: K.e[0] * z, cy: K.e[1], rx: K.e[2], ry: K.e[3], transform: `rotate(${K.e[4] * z} ${K.e[0] * z} ${K.e[1]})`, ...a }, q); else el('path', { d: zamk(z === 0 ? cal(K) : z > 0 ? K : odb(K)), ...a }, q); }
  return q;
}
