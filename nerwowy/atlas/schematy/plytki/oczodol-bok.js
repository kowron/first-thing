// Oczodół przecięty z boku (przód po lewej): ściany kostne, okostna, przegroda, pochewka gałki, mięśnie z powięziami i tłuszcz. Własny rysunek;
// osłony i ich przyczepy porównane z opisem w podręczniku (t. V, s. 571–573); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const R = Math.PI / 180, na = (r, a, cx = 34) => [cx + r * Math.cos(a * R), r * Math.sin(a * R)], luk = (r, a, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => na(r, a + (b - a) * i / n));
const DACH = [[-34, -90], [-20, -100], [20, -106], [70, -96], [120, -68], [176, -30]], DNO = [[-32, 90], [-16, 96], [24, 96], [70, 84], [96, 72]], DNO2 = [[134, 52], [176, 30]];
const PW = '#B7A7C4', OK = '#9DAFC0', PG = '#8FB3A6';
const miesien = (p, s, o = {}) => [[0, 'powiez', pas(p, s.map(v => v + 4.6)), { kol: PW, brzeg: null, miekko: .5 }], [0, 'miesien', pas(p, s), { wl: 'wzdluz', brzeg: null, miekko: .5, ...o }]];
const kosc = (p, gr) => [0, 'kosc', [...p, ...[...p].reverse().map(([x, y]) => [x, y + gr])], { gladkosc: .5, miekko: .6 }];

export default podklad({
  id: 'oczodol-bok', nazwa: 'Oczodół', poziom: 'przekrój strzałkowy, przód po lewej', la: 'orbita', str: '571–573', bezOdbicia: 1, pole: [-66, -124, 190, 118], malarz: { okno: 5, naczynka: 0 },
  pola: [
    ['cialo-tluszczowe-oczodolu', 'tluszcz', [...DACH, [182, 0], ...[...DNO2].reverse(), [96, 66], ...[...DNO].reverse(), [-20, 60], [10, 0], [-22, -60]], { w: [112, -34], peczki: .6 }],
    // ściany i okostna
    kosc(DACH, -15), kosc(DNO, 14), kosc(DNO2, 14),
    ['okostna-oczodolu', 'powiez', [pas(DACH.map(([x, y]) => [x, y + 2.4]), 4.6), pas(DNO.map(([x, y]) => [x, y - 2.4]), 4.6), pas(DNO2.map(([x, y]) => [x, y - 2.4]), 4.6)], { kol: OK, w: [70, -93] }],
    ['opona-twarda-mozgowia', 'opona', pas([[176, -28], [188, -12], [188, 12], [176, 28]], 4), { w: [186, -14] }],
    // mięsień oczodołowy w szczelinie oczodołowej dolnej
    ['szczelina-oczodolowa-dolna', 0, elipsa(115, 66, 18, 8, -28), { w: [115, 71] }],
    ['miesien-oczodolowy', 'miesien', pas([[94, 71], [112, 63], [136, 52]], [4, 9, 4]), { kol: '#C9857C', wl: 'wzdluz', w: [113, 62] }],
    // pochewka gałki i przestrzeń nadtwardówkowa
    ['pochewka-galki-ocznej', 'powiez', pas([...luk(66, -140, -14), ...luk(66, 22, 140)].length ? luk(66, -138, -14) : [], 4), { kol: PG, w: na(66, -62) }],
    [0, 'powiez', pas(luk(66, 22, 138), 4), { kol: PG }],
    ['przestrzen-nadtwardowkowa', 'ciecz', [pas(luk(60.5, -138, -12), 7), pas(luk(60.5, 20, 138), 7)], { kol: '#D5E6E6', brzeg: null, w: na(60.5, -46) }],
    // gałka
    ['twardowka', 'twardowka', elipsa(34, 0, 57, 57), { w: na(54, -100) }], [0, 'naczyniowka', elipsa(34, 0, 51, 51)], ['galka-oczna', 'szkliste', elipsa(34, 0, 46, 46), { w: [42, 10] }],
    [0, 'rogowka', pas([[0, -44], [-20, -28], [-31, 0], [-20, 28], [0, 44]], 6.5), {}], [0, 'ciecz', [[-28, -4], [-18, -26], [-4, -34], [-4, 34], [-18, 26]]],
    [0, 'teczowka', [pas([[-4, -36], [-7, -12]], [5, 3.4]), pas([[-4, 36], [-7, 12]], [5, 3.4])]], [0, 'soczewka', elipsa(1, 0, 9, 19)],
    // nerw wzrokowy z pochewkami
    ['pochewka-zewnetrzna-nerwu-wzrokowego', 'opona', pas([[88, 9], [112, 16], [146, 8], [180, 0]], [21, 17, 15, 15]), { w: [126, 7] }], ['nerw-wzrokowy', 'nerw', pas([[84, 8], [112, 16], [146, 8], [180, 0]], [11, 9.6, 9, 9]), { w: [146, 8] }],
    // mięśnie w osłonkach powięziowych
    ...miesien([[178, -20], [120, -56], [66, -82], [14, -84], [-18, -66], [-30, -52]], [5, 9, 10, 6, 4, 3]), ...miesien([[176, -14], [120, -44], [74, -66], [38, -66], [20, -57]], [6, 10, 11, 7, 3.6]),
    ...miesien([[176, 16], [120, 42], [74, 66], [38, 66], [20, 57]], [6, 10, 11, 7, 3.6]),
    [0, 'powiez', elipsa(40, 76, 13, 10), { kol: PW, brzeg: null }], [0, 'miesienp', elipsa(40, 76, 10, 7.4), { brzeg: null }],
    ['powiezie-miesniowe-oczodolu', 0, pas([[74, -73], [108, -60]], 9), { w: [96, -65] }],
    ['miesien-dzwigacz-powieki-gornej', 0, pas([[14, -84], [66, -82], [104, -66]], 9), { w: [46, -85] }], ['miesien-prosty-gorny', 0, pas([[30, -66], [74, -66], [104, -52]], 9), { w: [52, -67] }],
    ['miesien-prosty-dolny', 0, pas([[30, 65], [74, 66], [120, 42]], 9), { w: [66, 67] }], ['miesien-skosny-dolny', 0, elipsa(40, 77, 11, 9), { w: [40, 78] }],
    // powieki: skóra, tarczki, przegroda od brzegu oczodołu do tarczek
    [0, 'laczna', [[-34, -88], [-46, -62], [-46, -34], [-38, -8], [-31, -8], [-28, -40], [-22, -66], [-24, -86]], { kol: '#EAD3C6' }], [0, 'laczna', [[-32, 88], [-44, 62], [-45, 30], [-38, 8], [-31, 8], [-28, 32], [-22, 62], [-24, 84]], { kol: '#EAD3C6' }],
    [0, 'skora', [pas([[-33, -92], [-48, -64], [-48, -34], [-37, -6]], [6, 5, 4.6, 4]), pas([[-31, 92], [-46, 64], [-47, 32], [-37, 6]], [6, 5, 4.6, 4])]],
    ['tarczka-gorna', 'sciegno', pas([[-31, -46], [-34, -28], [-33, -8]], [4, 8, 6]), { w: [-33, -27] }], ['tarczka-dolna', 'sciegno', pas([[-33, 8], [-34, 20], [-31, 32]], [6, 7, 4]), { w: [-33, 20] }],
    ['przegroda-oczodolowa', 'powiez', [pas([[-30, -91], [-27, -68], [-33, -44]], 3.6), pas([[-28, 91], [-25, 62], [-32, 32]], 3.6)], { kol: '#C7B6A4', w: [-27, -66] }],
    [0, 'sluz', [pas([[-30, -40], [-27, -22], [-28, -8]], 2.6), pas([[-30, -40], [-18, -52], [-6, -52], [-2, -47]], 2.4), pas([[-28, 8], [-27, 24], [-20, 44], [-6, 50], [-2, 46]], 2.4)], {}],
    ['kanal-wzrokowy', 0, elipsa(177, 0, 7, 16), { w: [178, 4] }],
  ],
  drogi: {},
});
