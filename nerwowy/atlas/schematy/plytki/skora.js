// Słupek skóry owłosionej: naskórek, skóra właściwa, tkanka podskórna, przydatki, naczynia i ciałka czuciowe. Własny rysunek; grubość naskórka powiększona. Porównane z ryc. 138 (t. V, s. 320).
import { elipsa, pas, podklad, przesun } from '../rdzen/klocki.js';
const N = 48, X = Array.from({ length: N + 1 }, (_, i) => -100 + 200 * i / N), r = x => Math.round(x * 10) / 10;
// falista granica naskórka: sople schodzą między brodawki skóry
const FALA = (y, a, f = 0) => X.map(x => [x, r(y + a * (Math.sin(x * .235 + f) + .35 * Math.sin(x * .47 + 1.3)))]), warstwa = (g, d) => ({ d: 'M' + g.map(p => p.join(' ')).join('L') + 'L' + [...d].reverse().map(p => p.join(' ')).join('L') + 'Z', g: [-100, Math.min(...g.map(p => p[1])), 100, Math.max(...d.map(p => p[1]))], s: [92, r((g.at(-3)[1] + d.at(-3)[1]) / 2)] });
const Y = { p: FALA(0, .8), zr: FALA(12, 1), ja: FALA(16, 1), zi: FALA(23, 1.6), ko: FALA(41, 6.5), po: FALA(50, 8.5), br: FALA(80, 2), pb: FALA(100, 3), si: FALA(172, 4, 1), ps: FALA(238, 2), pw: FALA(250, 1), dol: X.map(x => [x, 260]) };
const kl = (x, y, R) => [[x, y - R], [x + R, y - R * .4], [x + R * .5, y + R * .3], [x - R * .6, y - R * .1], [x - R, y + R * .6], [x + R * .2, y + R], [x + R * 1.1, y + R * .7]];
// powierzchnia i boczna ściana słupka
const GORA = [[-100, 0], [-78, -24], [122, -24], [100, 0]], BOK = (a, b) => [[100, a], [122, a - 24], [122, b - 24], [100, b]];
const bok = [['rogowa', 0, 12], ['szkliste', 12, 16], ['naskorek', 16, 50], ['wlasciwa', 50, 172], ['tluszcz', 172, 238], ['powiez', 238, 250], ['miesien', 250, 260]].map(([b, a, d]) => [b, BOK(a, d), { gladkosc: 0, jasn: .78, fala: 0, ...(b === 'szkliste' ? { kol: '#E4CDB2' } : {}), wl: 0 }]);
// nad – podmiana pól podkładu (np. inny wycinek pod własną nazwą)
export const skora = (nad = {}) => podklad({
  id: 'skora', nazwa: 'Skóra', poziom: 'słupek skóry owłosionej', la: 'cutis', str: 't. V, s. 302, 319–367', bezOdbicia: 1,
  tlo: [['skora', [[-100, 4], ...GORA.slice(1, 3), [100, 4]], { gladkosc: 0, jasn: 1.04 }], ...bok],
  pola: [
    ['warstwa-zrogowaciala', 'rogowa', warstwa(Y.p, Y.zr), { w: [90, 6], wl: 0 }], ['warstwa-jasna', 'szkliste', warstwa(Y.zr, Y.ja), { w: [90, 14], kol: '#EBD8BE' }], ['warstwa-ziarnista', 'naskorek', warstwa(Y.ja, Y.zi), { w: [90, 19.5], kol: '#B98874', wl: 0, sila: 3 }], ['warstwa-kolczysta', 'm-nablonek', warstwa(Y.zi, Y.ko), { w: [90, 31], kol: '#D9A48E', peczki: .8, jadro: '#A56A62', jadra: .55 }], ['warstwa-podstawna', 'm-walcowaty', warstwa(Y.ko, Y.po), { w: [90, 43], kol: '#BF8370', peczki: .5, jadro: '#85504E', jadra: .6 }],
    ['warstwa-brodawkowa', 'wlasciwa', warstwa(Y.po, Y.br), { w: [90, 66], wl: 90, sila: .5, brzeg: ['#9A5B4C', .7, .4] }], ['warstwa-podbrodawkowa', 'wlasciwa', warstwa(Y.br, Y.pb), { w: [90, 90], wl: 0, sila: .7, brzeg: null, miekko: 3 }], ['warstwa-siateczkowata', 'wlasciwa', warstwa(Y.pb, Y.si), { w: [90, 136], wl: 4, sila: 1.15, brzeg: null, miekko: 3, gran: 1.4 }],
    ['tkanka-podskorna', 'tluszcz', warstwa(Y.si, Y.ps), { w: [90, 205], peczki: 1.35, brzeg: ['#B98A55', 1, .4] }], ['powiez-powierzchowna', 'powiez', warstwa(Y.ps, Y.pw), { w: [90, 244], wl: 0 }], [0, 'miesien', warstwa(Y.pw, Y.dol), { wl: 0 }],
    ['naskorek', 0, warstwa(Y.p, Y.po), { w: [90, 24] }], ['skora-wlasciwa', 0, warstwa(Y.po, Y.si), { w: [90, 110] }], ['brodawki-skory', 0, [elipsa(-20, 57, 5, 9), elipsa(7, 57, 5, 9), elipsa(33, 57, 5, 9), elipsa(60, 57, 5, 9)], { w: [60, 55] }], ['sople-naskorkowe', 0, [elipsa(-33, 53, 5, 8), elipsa(-7, 53, 5, 8), elipsa(20, 53, 5, 8), elipsa(47, 53, 5, 8)], { w: [47, 51] }],
    // sieci naczyń
    ['tetnicza-siec-powieziowa', 0, pas([[-98, 233], [-40, 236], [20, 232], [98, 236]], 7), { w: [66, 233], ak: 'ru' }], ['tetnicza-siec-skorna', 0, pas([[-98, 170], [-40, 174], [20, 169], [98, 173]], 7), { w: [70, 170], ak: 'ru' }], ['tetnicza-siec-podbrodawkowa', 0, pas([[-98, 92], [-40, 95], [20, 91], [98, 94]], 6), { w: [74, 93], ak: 'ru' }], ['petle-naczyniowe-brodawek', 0, [elipsa(7, 62, 4, 9), elipsa(33, 62, 4, 9), elipsa(60, 62, 4, 9)], { w: [33, 60], ak: 'ru' }],
    // włos z mieszkiem, gruczoł łojowy, mięsień
    ['mieszek-wlosa', 'mieszek', pas([[-46.5, 6], [-52, 60], [-62, 140], [-69, 186], [-71, 206]], [8, 10, 11, 15, 19]), { w: [-61, 150] }], ['gruczoly-lojowe', 'gruczol', [elipsa(-41, 84, 8, 12, -16), elipsa(-37, 97, 8, 9), elipsa(-46, 98, 5, 9, -10)], { w: [-38, 92], kol: '#EBCB9A', peczki: .55 }], ['miesien-przywlosowy', 'miesien', pas([[-6, 62], [-26, 98], [-57, 142]], [4, 7, 6]), { w: [-22, 92] }],
    ['wlosy', 'wlos', pas([[-30, -92], [-40, -36], [-47, 14], [-53, 70], [-62, 140], [-69, 190]], [2.4, 4, 4.6, 4.8, 5, 7]), { w: [-41, -30] }], ['cebulka-wlosa', 0, elipsa(-70, 196, 10, 13, 10), { w: [-73, 196] }], ['lodyga-wlosa', 0, pas([[-30, -92], [-40, -36], [-45, 0]], 6), { w: [-35, -62] }], ['korzen-wlosa', 0, pas([[-47, 14], [-53, 70], [-62, 140], [-67, 180]], 6), { w: [-55, 82] }], ['brodawka-wlosa', 'wlasciwa', elipsa(-71, 203, 3.6, 5), { w: [-71, 204], kol: '#D98A7C' }], ['lejek-mieszka-wlosa', 0, elipsa(-47, 6, 7, 9), { w: [-48, 8] }],
    // gruczoł potowy
    ['przewod-potowy', 'przewod', pas([[40, 1], [43, 8], [38, 16], [43, 25], [38, 34], [42, 46], [41, 80], [46, 120], [40, 160], [44, 184]], [2.6, 3.2]), { w: [44, 118], kol: '#C98B79' }], ['cialo-gruczolu-potowego', 'przewod', [pas(kl(42, 196, 11), 6), pas(kl(48, 200, 8).map(([x, y]) => [y - 152, x + 156]), 5.6)], { w: [54, 198], kol: '#D7957F' }], ['gruczoly-potowe', 0, elipsa(44, 197, 16, 17), { w: [34, 192] }], ['otwor-potowy', 0, elipsa(40, 0, 5, 4), { w: [40, 0] }],
    // ciałka czuciowe
    ['cialka-dotykowe', 'laczna', [elipsa(60, 58, 3.6, 7.5)], { w: [60, 58], kol: '#E9D8B8', wl: 0, sila: 1.6 }], ['cialka-blaszkowate', 'twardowka', elipsa(-16, 204, 9, 14, 18), { w: [-16, 206], kol: '#EADFCB', wl: 'wzdluz', sila: 2.2, wys: 1.5 }],
    ['siec-nerwowa-podbrodawkowa', 0, pas([[-98, 94], [0, 97], [98, 95]], 6), { w: [82, 96], ak: 'zl' }], ['nerwy-skory', 'nerw', pas([[-99, 222], [-50, 226], [-6, 216], [12, 180], [18, 130], [46, 100], [58, 74], [60, 66]], [5, 5, 4.6, 4, 3.4, 2.4, 1.6, 1.2]), { w: [16, 150] }],
  ],
  wierzch: [
    ['nerw', pas([[-6, 216], [-13, 212]], [2.4, 1.6])], ['nerw', pas([[-16, 218], [-16, 196]], 1.2)],
    // tętnice (powięziowa → skórna → podbrodawkowa → pętle) i żyły tuż pod nimi
    ['tet', pas([[-99, 231], [-40, 235], [20, 231], [99, 235]], 3.4)], ['zyl', pas([[-99, 226], [-34, 229], [24, 225], [99, 229]], 4)], ['tet', pas([[70, 233], [78, 204], [74, 172]], [3, 2.6])], ['zyl', pas([[78, 228], [86, 204], [82, 178]], [3.4, 3])],
    ['tet', pas([[-99, 168], [-76, 170]], 2.6)], ['tet', pas([[-54, 172], [-10, 173], [30, 168], [99, 172]], 2.6)], ['zyl', pas([[-54, 178], [-6, 179], [34, 175], [99, 178]], 3)], ['tet', pas([[84, 171], [80, 130], [86, 93]], [2.2, 1.8])], ['zyl', pas([[92, 177], [88, 132], [93, 86]], [2.4, 2])],
    // splot żylny leży płycej niż sieć tętnicza (t. V, s. 326)
    ['tet', pas([[-32, 94], [10, 91], [50, 93], [99, 92]], 1.7)], ['zyl', pas([[-30, 87], [12, 84], [52, 86], [99, 85]], 2)],
    ...[7, 33, 86].flatMap(x => [['tet', pas([[x - 1.4, 92], [x - 2, 64], [x, 53]], [1.3, 1])], ['zyl', pas([[x, 53], [x + 2, 64], [x + 1.6, 85]], [1, 1.4])]]),
    ...[[-86, -9], [-52, -12], [-8, -16], [24, -9], [62, -15], [96, -12], [6, -5], [80, -5]].map(([x, y]) => ['jama', elipsa(x, y, 1.5, .8), { brzeg: null, kryc: .6 }]), ['jama', elipsa(40, -1.5, 2.6, 1.2)], ['jama', elipsa(-43.5, -3, 3.4, 1.6), { kryc: .7 }],
    ['wlos', pas([[-30, -92], [-36, -56], [-43, -4]], [2.4, 3.6, 4.6])], ...[[-74, -16, -58], [98, -16, -70], [66, -12, -52]].map(([x, y, g]) => ['wlos', pas([[x + 14, g], [x + 6, y - 16], [x, y]], [.8, 1.6, 2])]),
  ],
  ...nad,
});
export default skora();
