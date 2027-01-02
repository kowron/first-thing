// Trzy fazy cyklu włosa obok siebie: wzrost (cebulka na brodawce sięga tkanki podskórnej), zanik (włos kolbowaty oderwany od brodawki wędruje w górę), spoczynek i nowy włos na odnowionej brodawce. Zasady i źródło: _mieszek.js.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1, rozsiej } from '../rdzen/komorki.js';
import { naskorek, skoraDookola } from './_mieszek.js';
const l = losuj(11), S = skoraDookola(-210, 210, l, 156), A = -138, B = 4, C = 142, k = (P, x) => P.map(([a, b]) => [a + x, b]), w = { brzeg: ['#7E4A44', .6, .45] };
const pochewka = (x, dol, g = 11) => [[x - g * .8, 4], [x - g, 40], [x - g, dol - 24], [x - g * 1.06, dol], [x + g * 1.06, dol], [x + g, dol - 24], [x + g, 40], [x + g * .8, 4]];
const cebula = (x, y, s = 1) => [[0, -44], [9, -30], [15, -12], [17, 4], [13, 17], [6, 20], [-6, 20], [-13, 17], [-17, 4], [-15, -12], [-9, -30]].map(([a, b]) => [r1(x + a * s), r1(y + b * s)]), brodawka = (x, y, s = 1) => [[-5, 24], [-3, 14], [-6, 4], [-3, -8], [0, -11], [3, -8], [6, 4], [3, 14], [5, 24]].map(([a, b]) => [r1(x + a * s), r1(y + b * s)]);
const macierz = (x, y, s = 1) => rozsiej(cebula(x, y, s * .94), 3.6 * s, l, { bez: (a, b) => Math.abs(a - x) < 6 * s && b > y - 11 * s }).map(([a, b]) => elipsa(a, b, 1.5 * s, 1.8 * s)), T = (id, P, o = {}) => [id, 'laczna', P, { kol: '#E6BFAE', ...w, ...o }];
const kolba = (x, y) => [[-4.4, -26], [4.4, -26], [5, -10], [7.6, -2], [6, 6], [2, 9], [-2, 9], [-6, 6], [-7.6, -2], [-5, -10]].map(([a, b]) => [x + a, y + b]);
export default podklad({
  id: 'cykl-wlosa', nazwa: 'Cykl włosa', poziom: 'trzy fazy jednego mieszka', la: 'pilus', str: 't. V, s. 350–353', bezOdbicia: 1, pole: [-206, -48, 206, 236], malarz: { okno: 6, naczynka: 0 },
  znaki: [[A, 252, 'wzrost (anagen)'], [B, 252, 'zanik (katagen)'], [C - 6, 252, 'spoczynek (telogen)']],
  pola: [
    // gruczoł łojowy i mięsień przywłosowy po tej samej stronie, mięsień niżej (t. V, s. 348, 350)
    ...S.tlo, ...[A, B, C].flatMap((x, i) => [[0, 'gruczol', [elipsa(x - 23, 56, 9.5, 8), elipsa(x - 30, 64, 8, 7), elipsa(x - 21, 69, 7.6, 6.6)], { peczki: .55, kol: '#EBCB9A' }], [0, 'przewod', pas([[x - 21, 50], [x - 14, 43], [x - 9, 39]], [5, 4, 3]), { kol: '#E2B98E' }], [0, 'miesien', pas([[x - 60, 28], [x - 49, 62], [x - 32, 88], [x - 12, [110, 100, 100][i]]], [3, 5, 5, 4]), {}]]),
    // wzrost
    T(0, pochewka(A, 190, 14)), [0, 'laczna', cebula(A, 192, 1.18), { kol: '#E6BFAE', ...w }], [0, 'm-splotowate', pochewka(A, 180, 11), { kol: '#D9A3A0', ...w }], ['mieszek-wlosa', 0, [pochewka(A, 200, 15), pochewka(B, 128, 13), pochewka(C, 118, 13)], { w: [A - 11, 92] }], ['cebulka-wlosa', 'm-splotowate', cebula(A, 192), { kol: '#B98892', ...w, w: [A + 13, 196] }], [0, 'm-jadro', macierz(A, 192), { kol: '#5E3F6E' }], ['macierz-wlosa', 0, [[A - 14, 206], [A - 13, 188], [A, 176], [A + 13, 188], [A + 14, 206]], { w: [A - 11, 200] }], [0, 'paznokiec', pas([[A, 6], [A, 100], [A, 158]], [13, 13, 12]), { kol: '#EBCDB4' }],
    ['korzen-wlosa', 'wlos', pas([[A, -60], [A, 10], [A, 110], [A, 166], [A, 178]], [7, 7.4, 8, 9, 11]), { w: [A, 128] }], ['brodawka-wlosa', 'm-wlokniste', [brodawka(A, 196), brodawka(C, 196, .8)], { kol: '#F0CFC4', ...w, w: [A, 204], wys: 1 }], [0, 'krew', [elipsa(A - 1.6, 206, 1.2, 4), elipsa(A + 1.8, 200, 1, 3.4)], {}],
    // zanik: pusta pochewka łącznotkankowa ciągnie się do brodawki
    T(0, pochewka(B, 118, 13)), T(0, pas([[B, 122], [B + 1, 150], [B - 1, 176], [B, 186]], [14, 7, 6, 9]), { wl: 90 }), [0, 'm-splotowate', pochewka(B, 118, 10), { kol: '#D9A3A0', ...w }], [0, 'm-jadro', rozsiej(pochewka(B, 116, 9), 5, l, { bez: a => Math.abs(a - B) < 6 }).map(([x, y]) => elipsa(x, y, 1.4, 1.5)), { kryc: .8 }], [0, 'm-geste', elipsa(B, 194, 6.4, 5), { kol: '#D7A9A6', ...w }], [0, 'wlos', pas([[B, -60], [B, 10], [B, 78]], [7, 7.4, 8]), {}], ['wlos-kolbowaty', 'wlos', [kolba(B, 108), kolba(C - 5, 84)], { kol: '#C79B73', w: [B, 108] }],
    // spoczynek i nowy włos
    T(0, pochewka(C, 104, 13)), T(0, pas([[C + 2, 100], [C + 3, 140], [C, 184]], [18, 15, 18])), [0, 'laczna', cebula(C, 193, .94), { kol: '#E6BFAE', ...w }], [0, 'm-splotowate', pochewka(C, 100, 10), { kol: '#D9A3A0', ...w }], [0, 'm-splotowate', pas([[C + 3, 92], [C + 3, 140], [C, 178]], [10, 10, 14]), { kol: '#D9A3A0' }], [0, 'm-splotowate', cebula(C, 192, .8), { kol: '#B98892', ...w }], [0, 'm-jadro', macierz(C, 192, .8), { kol: '#5E3F6E' }], [0, 'wlos', [pas([[C - 5, -60], [C - 5, 10], [C - 5, 62]], [7, 7.2, 7.4]), pas([[C + 5, 72], [C + 3, 110], [C + 1, 160], [C, 180]], [.8, 3.4, 5, 7])], {}], [0, 'wlos', kolba(C - 5, 84), { kol: '#C79B73' }], [0, 'm-wlokniste', brodawka(C, 196, .8), { kol: '#F0CFC4', ...w, wys: 1 }],
    ...naskorek(S, A, l, 0).slice(0, 0), ...(() => { const N = naskorek(S, -999, l, 0); return N; })(), [0, 'wlos', [pas([[A, -60], [A, 20]], [7, 7.4]), pas([[B, -60], [B, 20]], [7, 7.4]), pas([[C - 5, -60], [C - 5, 20]], [7, 7.2])], { wys: 2 }],
  ],
});
