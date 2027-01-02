// To samo dno z nerwami: odcięte pęczki stoją w polach, przez które przechodzą. Kształt dna: dno-przewodu.js.
// Który nerw w którym polu – sprawdzone z opisem (t. V, s. 441, 447–448, 481–482).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1 } from '../rdzen/komorki.js';
import { SPI, pola } from './dno-przewodu.js';
const l = losuj(19), P = (id, x, y, a, b, o = {}) => [id, 'nerwp', elipsa(x, y, a, b, o.k || 0), { peczki: .32, wys: 2.4, brzeg: ['#8D7340', .8, .5], w: [x, y], ...o }], bez = q => [0, ...q.slice(1)];
export default podklad({
  id: 'dno-przewodu-nerwy', nazwa: 'Dno przewodu słuchowego wewnętrznego', poziom: 'z nerwami, przód po lewej', la: null, str: 't. V, s. 441, 447–449, 481–482', bezOdbicia: 1, pole: [-126, -106, 126, 106], malarz: { okno: 6, naczynka: 0 },
  pola: [
    ...pola.map(q => (q[0] === 'grzebien-poprzeczny' ? q : bez(q))), ['pole-przedsionkowe-gorne', 0, [[8, -58], [40, -64], [72, -50], [70, -30], [36, -28], [10, -32]], { w: [68, -34] }], ['pole-przedsionkowe-dolne', 0, [[20, -4], [54, -8], [70, 8], [58, 30], [26, 30]], { w: [64, 6] }], ['otwor-pojedynczy', 0, elipsa(72, 40, 8, 7), { w: [76, 43] }], ['pole-nerwu-twarzowego', 0, elipsa(-40, -42, 26, 15), { w: [-60, -42] }], P('nerw-twarzowy', -38, -43, 17, 13), ['galaz-gorna-nerwu-przedsionka', 0, [[8, -60], [40, -66], [74, -52], [72, -28], [36, -26], [10, -30]], { w: [16, -56] }], P('nerw-lagiewkowy', 24, -45, 12, 10), P('nerw-bankowy-przedni', 46, -51, 9, 7.4), P('nerw-bankowy-boczny', 56, -37, 8, 6.6),
    ['czesc-slimakowa-nerwu-przedsionkowo-slimakowego', 'nerwp', SPI.filter((_, i) => i % 1.5 < 1).map(([x, y]) => elipsa(r1(x + (l() - .5)), r1(y + (l() - .5)), 4.2, 3.9)), { peczki: .3, wys: 1.6, brzeg: ['#8D7340', .6, .5], w: SPI[12] }], P('nerw-woreczkowy', 44, 11, 15, 12), P('nerw-bankowy-tylny', 72, 40, 6, 5.2), ['tetnica-blednika', 'tet', [pas([[-60, 112], [-20, 84], [6, 58], [10, 20], [8, -10]], [4.4, 4, 3.4, 2.6, 1.6]), pas([[8, 40], [-6, 34], [-14, 24]], [2, 1.6, .8]), pas([[10, 14], [22, 4], [30, 2]], [1.8, 1.3, .7]), pas([[8, -8], [2, -26], [6, -40]], [1.7, 1.3, .7])], { w: [-8, 72] }],
  ],
});
