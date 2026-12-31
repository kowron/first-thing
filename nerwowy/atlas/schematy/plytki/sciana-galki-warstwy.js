// Wycinek tylnej ściany gałki w dużym powiększeniu, od zewnątrz (góra) do ciała szklistego. Własny rysunek; kolejność i skład warstw porównane
// z opisem w podręczniku (t. V, s. 513–515); grubości wyrównane dla czytelności, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

let z = 23; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const W = 92, fala = (y, a = 1.6, f = 3) => Array.from({ length: 13 }, (_, i) => [-W + 2 * W * i / 12, y + a * Math.sin(i / 12 * Math.PI * f + y)]);
const warstwa = (cel, b, y0, y1, o = {}) => [cel, b, [...fala(y0), ...fala(y1).reverse()], { gladkosc: .6, brzeg: null, miekko: 1.4, w: [W - 14, (y0 + y1) / 2], ...o }];
const siej = (n, y0, y1, rx, ry, b, kol) => [...Array(n)].map(() => [0, b, elipsa(-W + 6 + los() * (2 * W - 12), y0 + los() * (y1 - y0), rx * (.6 + .8 * los()), ry * (.7 + .6 * los()), los() * 30 - 15), { kol, brzeg: null, miekko: .4 }]);
const naczynie = (x, y, r, kol = '#8E2F33') => [[0, 'm-nablonek', elipsa(x, y, r * 1.22, r * 1.08), { kol: '#C99A94', brzeg: null, miekko: .5 }], [0, 'krew', elipsa(x, y, r, r * .84), { kol, brzeg: null, miekko: .4 }]];
const pasemka = (y0, y1, n, o) => [...Array(n)].map((_, i) => ['pasma', fala(y0 + (i + .5) * (y1 - y0) / n + (los() - .5) * 3, 1.8, 2 + los() * 2), o]);

export default podklad({
  id: 'sciana-galki-warstwy', nazwa: 'Ściana gałki ocznej', poziom: 'wycinek tylnej ściany w powiększeniu', la: null, str: '513–515', bezOdbicia: 1, pole: [-118, -24, 96, 268], malarz: { okno: 5, naczynka: 0 },
  pola: [
    warstwa('pochewka-galki-ocznej', 'powiez', -20, -10, { w: [-58, -15] }), [0, 'plyn', [...fala(-10), ...fala(0).reverse()], { brzeg: null }],
    warstwa('blaszka-nadtwardowkowa', 'laczna', 0, 22, { kol: '#E2D3C4' }), ...naczynie(-52, 11, 4.6), ...naczynie(8, 9, 3.4), ...naczynie(40, 13, 4),
    warstwa('istota-wlasciwa-twardowki', 'twardowka', 22, 100, { wl: 0 }), ...siej(46, 30, 94, 6, 2.2, 'm-wlokniste', '#D9CBBE'), ...siej(60, 28, 96, 2.6, .9, 'm-geste', '#8C7592'),
    warstwa('blaszka-brunatna-twardowki', 'twardowka', 100, 112, { kol: '#B79A86', wl: 0 }), ...siej(34, 102, 110, 3.6, 1.4, 'barwnik', '#5C3B2C'),
    warstwa('blaszka-nadnaczyniowkowa', 'laczna', 112, 134, { kol: '#C7AE9E' }), ...siej(26, 115, 131, 5, 1.5, 'barwnik', '#54362A'), ...siej(14, 116, 130, 9, 1.2, 'plyn', '#DCE2E2'),
    warstwa('blaszka-naczyniowa-naczyniowki', 'naczyniowka', 134, 178), ...[[-70, 147, 10], [-42, 144, 8], [-12, 149, 11], [22, 145, 8.5], [54, 148, 10.5], [-56, 165, 6], [-28, 168, 5], [4, 167, 6.5], [38, 166, 5.5], [70, 167, 5]].flatMap(([x, y, r], i) => naczynie(x, y, r, i % 3 === 1 ? '#A83A36' : '#7C2D3A')),
    warstwa('blaszka-naczyn-wlosowatych', 'naczyniowka', 178, 188, { kol: '#C08478' }), ...Array.from({ length: 27 }, (_, i) => [0, 'krew', elipsa(-86 + i * 6.6, 183, 2.6, 2.9), { kol: '#8E2F33', brzeg: null, miekko: .4 }]),
    warstwa('blaszka-podstawna-naczyniowki', 'miekka', 188, 192.5, { kol: '#EFE3D2' }),
    warstwa('czesc-barwnikowa-siatkowki', 'barwnik', 192.5, 204), ...Array.from({ length: 24 }, (_, i) => [0, 'm-geste', elipsa(-84 + i * 7.3, 196.5, 2.3, 2.1), { kol: '#3A2430', brzeg: null, miekko: .4 }]),
    warstwa('czesc-nerwowa-siatkowki', 'siatkowka', 204, 254),
    warstwa(0, 'm-geste', 217, 228, { kol: '#AC8CAB' }), warstwa(0, 'm-geste', 233, 240, { kol: '#B898B2' }), ...Array.from({ length: 12 }, (_, i) => [0, 'm-komorka', elipsa(-80 + i * 14.6 + los() * 3, 245.5, 3.4, 3.2), { kol: '#9A769A', brzeg: null }]),
    [0, 'szkliste', [...fala(254), [W, 268], [-W, 268]], { gladkosc: .6, brzeg: null }],
    ['twardowka', 'm-geste', [pas([[-106, 2], [-106, 110]], 2), pas([[-106, 2], [-99, 2]], 2), pas([[-106, 110], [-99, 110]], 2)], { kol: '#4A3A66', brzeg: null, miekko: .2, w: [-106, 56], strefa: undefined }],
    ['naczyniowka', 'm-geste', [pas([[-106, 115], [-106, 190]], 2), pas([[-106, 115], [-99, 115]], 2), pas([[-106, 190], [-99, 190]], 2)], { kol: '#7A3040', brzeg: null, miekko: .2, w: [-106, 152], strefa: undefined }],
    ['siatkowka', 'm-geste', [pas([[-106, 195], [-106, 252]], 2), pas([[-106, 195], [-99, 195]], 2), pas([[-106, 252], [-99, 252]], 2)], { kol: '#6A4A72', brzeg: null, miekko: .2, w: [-106, 224], strefa: undefined }],
  ],
  wierzch: [...pasemka(24, 98, 17, { szer: 3.4, ile: 5, sila: .5, kol: '#F7F1E8' }), ...pasemka(24, 98, 8, { szer: 1.4, ile: 2, sila: .45, kol: '#A8988C' }), ...pasemka(114, 133, 5, { szer: 2, ile: 3, sila: .6, kol: '#EADCD0' }),
    ...Array.from({ length: 40 }, (_, i) => ['pasma', [[-88 + i * 4.5, 205], [-88 + i * 4.5 + (los() - .5), 216]], { szer: 2, ile: 2, sila: .8, kol: '#8F6E92' }]), ...pasemka(246, 253, 3, { szer: 1.6, ile: 3, sila: .6, kol: '#F3ECEA' })],
  drogi: {},
});
