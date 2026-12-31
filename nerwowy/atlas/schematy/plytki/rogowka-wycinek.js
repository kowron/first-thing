// Rogówka pod mikroskopem, wycinek ze środka: pięć warstw od powietrza (u góry) do komory przedniej. Proporcje warstw prawdziwe, tylko obie blaszki graniczne i nabłonek tylny lekko pogrubione.
// Własny rysunek; kolejność i budowa warstw sprawdzone z opisem (t. V, s. 509–511).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, nablonek, r1, rozsiej, rzad } from '../rdzen/komorki.js';
const l = losuj(21), A = -78, B = 78, H = (y0, y1) => [[A - 4, y0], [B + 4, y0], [B + 4, y1], [A - 4, y1]], G = { gladkosc: 0, brzeg: null };
const linia = y => [[A - 6, y], [-30, y + .6], [30, y - .4], [B + 6, y + .3]];
const N = nablonek(linia(22), linia(-.6), [[8.4, 4.1, [.40, 1.25, 2.3]], [4.8, 6.2, [.5, 1.5, 1.35]], [3.7, 7.8, [.5, 1.7, 1.0]], [2.7, 10.5, [.5, 2, .62]], [1.7, 14, [.5, 2.2, .42]], [1.2, 17, 0]], { los: l });
const SZCZ = rozsiej([[A, 32], [B, 32], [B, 214], [A, 214]], 15, l), blaszka = ([x, y], d, g) => pas([[r1(x - d), r1(y + l() * 1.4 - .7)], [x, y], [r1(x + d), r1(y + l() * 1.4 - .7)]], [.2, g, .2]);
const T = rzad(linia(225.6), { szer: 13, wys: 3.4, jadro: [.5, 2.5, .95], los: l, nier: .15 });
export default podklad({
  id: 'rogowka-wycinek', nazwa: 'Rogówka', poziom: 'przekrój pod mikroskopem', la: 'cornea', str: 't. V, s. 509–511', bezOdbicia: 1, pole: [A, -7, B, 246], malarz: { okno: 4, naczynka: 0 },
  pola: [
    ['ciecz-wodnista', 'ciecz', H(224, 260), { ...G, w: [-60, 238] }], ['komora-przednia-galki-ocznej', 0, H(228, 260), { ...G, w: [40, 240] }],
    ['lzy', 'ciecz', H(-3.4, 3), { ...G, w: [-62, -2], kol: '#C9DEE6', cienkie: 1 }],
    ['istota-wlasciwa-rogowki', 'm-wlokniste', H(24, 220), { ...G, w: [-62, 150], kol: '#E7CBC6', wl: 0, sila: .75 }],
    [0, 'szkliste', SZCZ.map(p => blaszka(p, 9 + l() * 15, .9 + l() * 1.1)), { kol: '#F7EDE8', kryc: .75, brzeg: ['#C39A9A', .3, .35], miekko: .25 }], [0, 'm-jadro', SZCZ.filter((_, i) => i % 2).map(([x, y]) => elipsa(x, y, 4.4 + l() * 1.6, .85, l() * 4 - 2)), { kol: '#6F5588' }],
    ['blaszka-graniczna-przednia-rogowki', 'szkliste', H(21.6, 26), { ...G, w: [-66, 23.8], kol: '#F7E4D3', brzeg: ['#A97A7E', .4, .5], cienkie: 1 }],
    [0, 'm-splotowate', N.obrys, { kol: '#D79FAC', gladkosc: 0, brzeg: null }], ['nablonek-przedni-rogowki', 'm-cialo', N.ciala, { w: [-66, 9], kol: '#E3B4BC' }], [0, 'm-jadro', N.jadra],
    ['blaszka-graniczna-tylna-rogowki', 'szkliste', H(218.6, 222.4), { ...G, w: [-66, 220.5], kol: '#F7E4D0', brzeg: ['#A97A7E', .4, .5], cienkie: 1 }],
    ['nablonek-tylny-rogowki', 'm-cialo', T.ciala, { w: [-58, 224], kol: '#DDAAB6', cienkie: 1 }], [0, 'm-jadro', T.jadra],
    ['rogowka', 0, H(0, 226), { ...G, w: [-66, 180] }],
    ['nerwy-rzeskowe-krotkie', 'nerw', [pas([[-70, 96], [-52, 78], [-46, 52], [-42, 27]], [1.6, 1.5, 1.2, .9]), pas([[-46, 54], [-34, 40], [-30, 27]], [1.1, .9, .7]), pas([[-42, 27], [-41, 18], [-36, 10]], [.8, .6, .4]), pas([[-30, 27], [-28, 17], [-31, 9]], [.7, .6, .4])], { w: [-52, 78], kol: '#EFDCA6', brzeg: ['#8D7340', .3, .45], cienkie: 1 }],
  ],
});
