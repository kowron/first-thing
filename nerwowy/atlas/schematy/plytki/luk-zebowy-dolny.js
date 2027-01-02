// Dolny łuk zębowy z dziąsłem i trzonem żuchwy, widok od góry (siekacze na dole). Własny rysunek z wiedzy ogólnej:
// po każdej stronie 2 siekacze, kieł, 2 przedtrzonowe i 3 trzonowe; kształty uproszczone.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
export const LUK = [[0, 66], [13, 64], [25, 57], [34, 46], [41, 31], [46, 13], [50, -7], [54, -30], [57, -54]];
const D = [0]; for (let i = 1; i < LUK.length; i++) D.push(D[i - 1] + Math.hypot(LUK[i][0] - LUK[i - 1][0], LUK[i][1] - LUK[i - 1][1]));
export const na = s => { let i = D.findIndex(x => x > s) - 1; if (i < 0) i = LUK.length - 2; const u = (s - D[i]) / (D[i + 1] - D[i]), [a, b] = LUK[i], [c, d] = LUK[i + 1], L = Math.hypot(c - a, d - b); return { x: a + (c - a) * u, y: b + (d - b) * u, tx: (c - a) / L, ty: (d - b) / L }; };
// [długość wzdłuż łuku, grubość, ile guzków]
const ZEBY = [[8.4, 10, 0], [9.4, 11, 0], [11, 13.5, 1], [11.4, 13, 2], [11.6, 13.6, 2], [17, 17, 4], [16, 16.4, 4], [14.6, 15.4, 4]];
const zab = [], guzki = []; let s = .6;
for (const [dl, gr, g] of ZEBY) {
  const p = na(s + dl / 2), nx = p.ty, ny = -p.tx;          // t – wzdłuż łuku, n – na zewnątrz
  for (const z of [1, -1]) {
    const pkt = (u, v) => [r(z * (p.x + p.tx * u + nx * v)), r(p.y + p.ty * u + ny * v)];
    const a = dl / 2 - .5, b = gr / 2, k = g ? .62 : .8;
    zab.push([pkt(-a, -b * k), pkt(-a * .6, -b), pkt(a * .6, -b), pkt(a, -b * k), pkt(a, b * k), pkt(a * .6, b), pkt(-a * .6, b), pkt(-a, b * k)]);
    const W = g === 1 ? [[0, 0]] : g === 2 ? [[0, 3], [0, -3]] : g === 4 ? [[-3.4, 3.4], [3.4, 3.4], [-3.4, -3.4], [3.4, -3.4]] : [];
    for (const [u, v] of W) guzki.push(elipsa(...pkt(u, v), g === 1 ? 2.6 : 2.2, g === 1 ? 2.6 : 2.2));
    if (!g) guzki.push(pas([pkt(-a * .7, 1), pkt(a * .7, 1)], [1.3, 1.3]));
  }
  s += dl;
}
const obie = pkt => [pkt, pkt.map(([x, y]) => [-x, y])];
const calosc = [...LUK.map(([x, y]) => [-x, y]).reverse(), ...LUK.slice(1)];

export default podklad({
  id: 'luk-zebowy-dolny', nazwa: 'Łuk dolny', poziom: 'od góry', la: 'arcus dentalis inferior', str: 't. V', bezOdbicia: 1,
  pole: [-80, -86, 80, 88], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'kosc', pas(calosc, calosc.map(() => 34)), { wl: 'wzdluz' }],
    [0, 'kosc', obie([[57, -54], [60, -70]]).map(p => pas(p, [28, 20])), {}],
    [0, 'sluz', pas(calosc, calosc.map(() => 25)), { kol: '#D79089' }],
    [0, 'szkliste', zab, { kol: '#F4EEDF', brzeg: ['#9C8A70', .8, .8] }],
    [0, 'szkliste', guzki, { kol: '#E2D6BC', brzeg: null, miekko: 1 }],
  ],
});
