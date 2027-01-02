// Dolny odcinek kanału kręgowego w przekroju strzałkowym (przód po lewej): trzony i krążki, wyrostki kolczyste z więzadłami, jama
// nadtwardówkowa, worek opony twardej, płyn, stożek rdzenia, ogon koński i nici. Poziomy porównane z opisem w podręczniku (t. IV, s. 58,
// 450–451, 461); kształty kręgów uproszczone, ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const r = v => Math.round(v * 10) / 10;
const W = [[-160, 10], [-110, 6], [-60, 1], [-10, -7], [35, -5], [60, 3], [90, 14], [120, 27], [150, 36], [170, 36]];
export const os = y => { let i = W.findIndex(q => q[0] >= y); if (i <= 0) return i ? W.at(-1)[1] : W[0][1]; const [a, b] = W[i - 1], [c, d] = W[i]; return r(b + (d - b) * (y - a) / (c - a)); };
const ciag = (y0, y1, dx, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const y = y0 + (y1 - y0) * i / n; return [r(os(y) + dx), r(y)]; });
const wstega = (y0, y1, a, b) => [...ciag(y0, y1, a), ...ciag(y0, y1, b).reverse()];
// kręgi: góra i dół trzonu (Th11, Th12, L1–L5)
export const KREGI = [[-150, -128], [-122, -99], [-93, -68], [-62, -37], [-31, -6], [0, 25], [31, 52]];
const trzon = ([a, b]) => [[os(a) - 45, a + 1], [os(a) - 30, a + 3], [os(a) - 14, a], [os(b) - 14, b], [os(b) - 30, b - 3], [os(b) - 45, b - 1], [os((a + b) / 2) - 41, (a + b) / 2]];
const wyrostek = ([a, b]) => { const m = (a + b) / 2; return [[os(m - 6) + 24, m - 8], [os(m) + 36, m - 4], [os(m + 8) + 58, m + 5], [os(m + 8) + 57, m + 12], [os(m + 6) + 36, m + 8], [os(m + 6) + 24, m + 6]]; };
export const WOREK = [...ciag(-162, 62, -10, 18), [os(76) - 7, 76], [os(88), 88], [os(76) + 9, 76], ...ciag(-162, 62, 13, 18).reverse()];
const korzen = (i) => { const x = -6 + (i % 7) * 2.7, y0 = -84 + (i % 4) * 4, y1 = 14 + i * 4.6; return pas([[os(y0) + x * .4, y0], [os((y0 + y1) / 2) + x, (y0 + y1) / 2], [os(y1) + x * .9, y1]].map(p => p.map(r)), [1.6, 1.5, 1.3]); };

export default podklad({
  id: 'kanal-ledzwiowy', nazwa: 'Kanał kręgowy', poziom: 'przekrój strzałkowy, przód po lewej', la: 'canalis vertebralis', str: 't. IV, s. 450–451', bezOdbicia: 1,
  pole: [-56, -164, 112, 172], malarz: { okno: 4, naczynka: .15 },
  pola: [
    [0, 'skora', pas(ciag(-160, 140, 76, 16), Array(17).fill(9)), {}],
    [0, 'tluszcz', wstega(-160, 130, 60, 72), {}],
    [0, 'miesien', wstega(-160, 118, 46, 62), { wl: 'wzdluz' }],
    [0, 'laczna', wstega(-160, 90, 16, 48), {}],
    ...KREGI.map(k => [0, 'gabczasta', trzon(k), { brzeg: ['#8a7356', 1.2, .9], gladkosc: .5 }]),
    ...KREGI.map(([, b], i) => [0, 'chrzastka', elipsa(r(os(b + 3) - 29), r(b + 3), 15.4, 3.2), {}]),
    [0, 'gabczasta', [[os(58) - 40, 57], [os(58) - 14, 56], [os(84) - 14, 84], [os(110) - 14, 110], [os(132) - 12, 134], [os(132) - 20, 134], [os(108) - 27, 108], [os(82) - 36, 84]], { brzeg: ['#8a7356', 1.2, .9], gladkosc: .5 }],
    [0, 'kosc', [...ciag(56, 128, 19, 8), ...ciag(56, 122, 27, 8).reverse()], {}],
    [0, 'gabczasta', pas([[os(138) - 16, 139], [os(150) - 18, 152], [os(160) - 22, 161]], [9, 7, 4]), {}],
    ...KREGI.map(k => [0, 'kosc', wyrostek(k), { gladkosc: .5 }]),
    [0, 'sciegno', wstega(-160, 56, 17, 22), { wl: 'wzdluz' }],
    [0, 'tluszcz', wstega(-162, 122, -13, 17), {}],
    [0, 'opona', WOREK, { gladkosc: .4 }],
    [0, 'plyn', [...ciag(-162, 60, -7, 18), [os(74) - 4, 74], [os(83), 83], [os(74) + 6, 74], ...ciag(-162, 60, 10, 18).reverse()], {}],
    ...Array.from({ length: 14 }, (_, i) => [0, 'nerw', korzen(i), { cienkie: 1 }]),
    [0, 'wlokno', [[os(-162) - 4.5, -163], [os(-120) - 4.6, -120], [os(-98) - 5.4, -98], [os(-84) - 2.5, -82], [os(-70) + .5, -68], [os(-84) + 5.5, -82], [os(-98) + 8, -98], [os(-120) + 7, -120], [os(-162) + 7, -163]], { kol: '#EAD9B4' }],
    [0, 'sz', pas(ciag(-160, -90, 1.4, 8), [3.4, 3.4, 2.4]), { brzeg: null }],
    [0, 'sciegno', pas([[os(-69) + .5, -69], ...ciag(-40, 80, 1.5, 6), [os(88), 90]].map(p => p.map(r)), [1.8, 1.7, 1.6]), { cienkie: 1 }],
    [0, 'opona', pas([[os(86), 86], [os(110) + 2, 110], [os(128) + 1, 128], [os(142) - 9, 143]].map(p => p.map(r)), [5, 3, 2.6, 2]), {}],
  ],
});
