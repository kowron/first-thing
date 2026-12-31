// Dno prawego przewodu słuchowego wewnętrznego od strony mózgu (przód po lewej): grzebień poprzeczny, u góry otwór nerwu twarzowego i pole przedsionkowe górne, u dołu pole ślimaka z pasmem spiralnym i pole przedsionkowe dolne, z tyłu niżej otwór pojedynczy.
// Własny rysunek; podział, położenie pól, liczba otworków w polach i półtora zakrętu pasma sprawdzone z opisem (t. V, s. 441, 447–449). Kształt otoczenia dowolny.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1, rozsiej } from '../rdzen/komorki.js';
const l = losuj(47), CI = { kol: '#4A322C', brzeg: ['#8B6F50', .8, .6], miekko: .5 }, wgl = (k, kol = '#CDB690', m = 5) => [0, 'kosc', k, { kol, brzeg: null, miekko: m, sila: .08 }];
export const OBR = [[-74, -52], [-34, -74], [22, -72], [70, -58], [92, -22], [88, 26], [60, 62], [8, 76], [-46, 66], [-84, 34], [-92, -10]];
export const GRZB = [[-92, -20], [-52, -14], [-8, -20], [34, -16], [92, -24]], SPI = Array.from({ length: 40 }, (_, i) => { const u = i / 39 * 9.6, r = 33 - i / 39 * 24; return [r1(-30 + r * Math.cos(.35 + u)), r1(30 + r * .86 * Math.sin(.35 + u))]; }), GORNE = rozsiej([[14, -56], [40, -60], [66, -48], [66, -32], [40, -30], [16, -34]], 5, l), DOLNE = rozsiej([[26, 0], [54, -4], [64, 12], [50, 28], [28, 22]], 7, l);
export const otw = (L, r) => L.map(([x, y]) => elipsa(x, y, r1(r * (.8 + l() * .4)), r1(r * (.75 + l() * .4))));
export const pola = [
  [0, 'kosc', [[-190, -190], [190, -190], [190, 190], [-190, 190]], { gladkosc: 0, wl: 12, sila: .35 }], [0, 'gabczasta', [[-190, -190], [190, -190], [190, -112], [60, -104], [-70, -106], [-128, -60], [-190, -40]], { peczki: 1.1, miekko: 3 }], [0, 'opona', [[-96, -66], [-40, -94], [28, -92], [86, -74], [114, -26], [108, 34], [74, 78], [8, 95], [-58, 84], [-104, 44], [-114, -12]], { kol: '#DDCDBB', brzeg: ['#8E6355', .8, .4], miekko: 2 }],
  ['przewod-sluchowy-wewnetrzny', 'kosc', OBR.map(([x, y]) => [x * 1.08, y * 1.08]), { kol: '#B99F78', brzeg: ['#7D6244', 1, .6], miekko: 1.6, w: [-96, -34], sila: .12 }], ['dno-przewodu-sluchowego-wewnetrznego', 'kosc', OBR, { kol: '#E2D0AC', brzeg: null, miekko: 4, w: [4, 66], sila: .12, obwod: ['#8B6F50', 9, .7] }],
  wgl(elipsa(-40, -42, 28, 15)), wgl(elipsa(38, -42, 34, 15)), wgl(elipsa(-32, 30, 43, 33), '#D3BD97', 7), wgl(elipsa(46, 12, 25, 20)), [0, 'kosc', pas([[8, -12], [10, 16], [4, 52]], [5, 6, 4]), { kol: '#F0E3C6', brzeg: null, miekko: 2.6, wys: 2, sila: .1 }], [0, 'kosc', pas([[-1, -58], [0, -42], [-2, -24]], [4, 5, 4]), { kol: '#F0E3C6', brzeg: null, miekko: 2.4, wys: 1.6 }],
  ['grzebien-poprzeczny', 'kosc', pas(GRZB, [7, 9, 11, 10, 8]), { kol: '#F6EBD2', brzeg: ['#A58A64', .8, .4], miekko: 1.4, wys: 3, w: [62, -20], sila: .25 }],
];
export default podklad({
  id: 'dno-przewodu', nazwa: 'Dno przewodu słuchowego wewnętrznego', poziom: 'od strony mózgu, przód po lewej', la: 'fundus meatus acustici interni', str: 't. V, s. 441, 447–449', bezOdbicia: 1, pole: [-126, -106, 126, 106], malarz: { okno: 6, naczynka: 0 },
  znaki: [[-108, 92, 'przód'], [106, 92, 'tył']],
  pola: [
    ...pola, ['pole-nerwu-twarzowego', 0, elipsa(-40, -42, 26, 15), { w: [-62, -42] }], [0, 'jama', elipsa(-38, -42, 13, 10.4, -8), CI], ['pole-przedsionkowe-gorne', 0, [[8, -58], [40, -64], [72, -50], [70, -30], [36, -28], [10, -32]], { w: [70, -48] }], [0, 'jama', otw(GORNE, 1.9), { ...CI, brzeg: ['#8B6F50', .4, .5], miekko: .3 }],
    ['pole-slimaka', 0, [[-74, 14], [-52, -4], [-14, -4], [4, 14], [2, 46], [-22, 62], [-56, 56]], { w: [-68, 40] }], ['pasmo-spiralne-dziurkowate', 0, pas(SPI, 8), { w: SPI[13] }], [0, 'kosc', pas(SPI, 6.4), { kol: '#BFA67E', brzeg: null, miekko: 1.6 }], [0, 'jama', SPI.flatMap(([x, y], i) => [[x + (l() - .5) * 2.4, y + (l() - .5) * 2.4], ...(i % 2 ? [[x + (l() - .5) * 5, y + (l() - .5) * 5]] : [])]).map(([x, y]) => elipsa(r1(x), r1(y), 1.2, 1.1)), { ...CI, brzeg: null, miekko: .3 }], ['otwor-srodkowy-slimaka', 'jama', elipsa(-30, 30, 3.8, 3.5), { ...CI, w: [-30, 30] }],
    ['pole-przedsionkowe-dolne', 0, [[20, -4], [54, -8], [70, 8], [58, 30], [26, 30]], { w: [64, 10] }], [0, 'jama', otw(DOLNE, 2), { ...CI, brzeg: ['#8B6F50', .4, .5], miekko: .3 }], ['otwor-pojedynczy', 'jama', elipsa(72, 40, 4.6, 4), { ...CI, w: [72, 40] }],
  ],
});
