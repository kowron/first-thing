// Ćwiartka tęczówki od przodu (dwa pierścienie, kryzka, zatoki, beleczki) i jej grubość na krawędzi cięcia: blaszka brzeżna przednia, zrąb
// z kołami tętniczymi, mięsień zwieracz i rozwieracz źrenicy, nabłonek barwnikowy. Układ porównany z opisem w podręczniku (t. V, s. 521–524); ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const P = (r, a) => [Math.round(r * Math.cos(a * Math.PI / 180) * 10) / 10, Math.round(r * Math.sin(a * Math.PI / 180) * 10) / 10];
const luk = (r, a = -92, b = -2, n = 24) => Array.from({ length: n + 1 }, (_, i) => P(typeof r === 'function' ? r(i) : r, a + (b - a) * i / n));
const wyc = (r0, r1) => [...luk(r1), ...luk(r0).reverse()];
const kryzka = luk(i => 58 + (i % 2 ? 2.6 : -2.2), -92, -2, 26);
let z = 7; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
const beleczki = Array.from({ length: 56 }, (_, i) => { const a = -91 + i * 88 / 55, r1 = 60 + los() * 6, r2 = 92 + los() * 10; return [i === 8 ? 'beleczki-teczowki' : 0, 'laczna', pas([P(r1, a), P((r1 + r2) / 2, a + los() * 4 - 2), P(r2, a + los() * 3 - 1.5)], [1.4, 1.1, .7]), { w: P((r1 + r2) / 2, a), cienkie: 1 }]; });
const zatoki = [[47, -82, 3.6, 2.6], [50, -64, 4.4, 3], [45, -48, 3.2, 2.4], [51, -34, 4, 2.8], [46, -20, 3.6, 2.6], [52, -10, 3, 2.2], [52, -54, 2.8, 2], [53, -74, 3, 2]];

export default podklad({
  id: 'teczowka-klin', nazwa: 'Tęczówka', poziom: 'ćwiartka od przodu i krawędź cięcia', la: 'iris', str: 't. V, s. 521–524', bezOdbicia: 1,
  pole: [-12, -110, 118, 50], malarz: { okno: 3, naczynka: 0 },
  pola: [
    [0, 'teczowka', wyc(32, 104), { gladkosc: 0 }],
    ['pierscien-wiekszy-teczowki', 0, wyc(62, 102), { w: P(92, -38), gladkosc: 0 }],
    ...beleczki,
    [0, 'laczna', pas(kryzka, kryzka.map(() => 3.2)), { cienkie: 1 }],
    ['pierscien-mniejszy-teczowki', 0, wyc(34, 56), { w: P(45, -48), gladkosc: 0 }],
    ...Array.from({ length: 40 }, (_, i) => { const a = -91 + i * 88 / 39; return [0, 'wlokno', pas([P(36, a), P(55, a + (i % 2 ? 1 : -1))], [.8, .9]), { cienkie: 1 }]; }),
    ...zatoki.map(([r, a, x, y], i) => [i === 1 ? 'zatoki-teczowki' : 0, 'barwnik', elipsa(...P(r, a), x, y, a), { w: P(r, a), miekko: 1.2, brzeg: null }]),
    ['brzeg-zreniczny-teczowki', 'barwnik', pas(luk(33.4), Array(25).fill(3.4)), { w: P(33.4, -66) }],
    ['brzeg-rzeskowy-teczowki', 'naczyniowka', pas(luk(103), Array(25).fill(4)), { w: P(103, -58) }],
    // krawędź cięcia (promień od źrenicy po prawej stronie ćwiartki)
    ['zrab-teczowki', 'teczowka', [[34, 7], [50, 5], [62, 4], [80, 5], [104, 6], [106, 28], [80, 26], [50, 27], [34, 25], [31, 16]], { w: [70, 13], wl: 'wzdluz' }],
    ['blaszka-brzezna-przednia-teczowki', 'laczna', pas([[34, 6], [50, 4.4], [62, 3], [80, 4], [105, 5]], [2.6, 3, 2.4, 3, 2.8]), { w: [84, 4.6], cienkie: 1 }],
    ['miesien-zwieracz-zrenicy', 'miesien', elipsa(41, 18, 8, 5.4), { w: [41, 18], brzeg: ['#7a3b34', 1, .6] }],
    ['miesien-rozwieracz-zrenicy', 'miesien', pas([[47, 24.6], [70, 24], [104, 25]], [2.8, 3, 3]), { w: [72, 24], cienkie: 1 }],
    ['nablonek-barwnikowy-teczowki', 'barwnik', pas([[34.6, 7], [31.4, 16], [33.4, 25], [40, 29.6], [70, 29.6], [105, 30]], [3, 4, 4.4, 5, 5, 5]), { w: [88, 30] }],
    ['kolo-tetnicze-wieksze-teczowki', 'tet', elipsa(98, 15, 4.4, 4.4), { w: [98, 15], brzeg: ['#6d1f1a', 1.4, .8] }],
    ['kolo-tetnicze-mniejsze-teczowki', 'tet', elipsa(58, 13, 2.6, 2.6), { w: [58, 13], brzeg: ['#6d1f1a', 1, .8] }],
  ],
});
