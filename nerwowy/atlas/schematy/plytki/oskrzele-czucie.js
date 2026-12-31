// Ściana oskrzela w przekroju – przykład trzewi: zakończenia czuciowe pod nabłonkiem i w mięśniu, podobne do ciałek Ruffiniego, ale bez torebki. Zakończenia sprawdzone z opisem (t. V, s. 374); warstwy ściany z wiedzy ogólnej.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, nablonek, r1, wypustka } from '../rdzen/komorki.js';
const l = losuj(15), kr = (r, f = 0, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n * 6.283; return [r1((r + f * Math.sin(u * 7)) * Math.cos(u)), r1((r + f * Math.sin(u * 7)) * Math.sin(u))]; }), N = nablonek(kr(46, 5).reverse(), kr(36, 4.4).reverse(), [[1, 4.6, [.35, 1.2, 2.2]]], { los: l });
const ZAK = [[58, 24], [58, 140], [60, 262]].flatMap(([r, k]) => { const a = k / 57.3; return [pas([[96 * Math.cos(a + .1), 96 * Math.sin(a + .1)], [78 * Math.cos(a + .04), 78 * Math.sin(a + .04)], [r * Math.cos(a), r * Math.sin(a)]].map(q => q.map(r1)), [2.6, 2.2, 1.8]), ...wypustka(r1(r * Math.cos(a)), r1(r * Math.sin(a)), k + 120, 8, { gr: 1.6, poziomy: 4, rozwarcie: 40, los: l }), ...wypustka(r1(r * Math.cos(a)), r1(r * Math.sin(a)), k - 120, 8, { gr: 1.6, poziomy: 4, rozwarcie: 40, los: l })]; });
export default podklad({
  id: 'oskrzele-czucie', nazwa: 'Oskrzele', poziom: 'przekrój poprzeczny', la: null, str: 't. V, s. 374', bezOdbicia: 1, pole: [-104, -104, 104, 104], malarz: { naczynka: .4 },
  pola: [
    [0, 'laczna', kr(94, 1.4).slice(0, -1), { kol: '#E9D0C2', brzeg: ['#A06B58', .8, .4] }], [0, 'chrzastka', [[-60, 30], [80, 150], [195, 250]].map(([a, b]) => pas(Array.from({ length: 9 }, (_, i) => { const u = (a + (b - a) * i / 8) / 57.3; return [r1(78 * Math.cos(u)), r1(78 * Math.sin(u))]; }), [5, 11, 13, 13, 11, 5])), { brzeg: ['#7C8C8A', .7, .5], wys: 1 }], [0, 'miesien', pas(kr(61, 1), 6), { wl: 'wzdluz' }], [0, 'm-wlokniste', kr(58, 2).slice(0, -1), { kol: '#EBC6BE', brzeg: null }],
    [0, 'm-splotowate', N.obrys, { gladkosc: 0, brzeg: null, kol: '#CF9690' }], [0, 'm-cialo', N.ciala, { kol: '#E6BAB6' }], [0, 'm-jadro', N.jadra, {}], [0, 'swiatlo', kr(36, 4.4).slice(0, -1), { kol: '#6E504A' }], ['czuciowe-zakonczenia-nerwowe-w-trzewach', 'm-cialo', ZAK, { kol: '#A3BEE2', brzeg: ['#3E5E92', .4, .55], w: [r1(58 * Math.cos(24 / 57.3)), r1(58 * Math.sin(24 / 57.3))] }],
  ],
});
