// Rąbek rogówki pod mikroskopem: nabłonek grubieje, podstawa faluje, blaszka graniczna przednia nagle się kończy, a od strony twardówki dochodzą pętle naczyń. Rogówka po lewej, twardówka ze spojówką po prawej.
// Własny rysunek; sprawdzone z opisem (t. V, s. 509–512, 564); układ kąta u dołu pominięty.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, miara, nablonek, r1, rozsiej, rzad } from '../rdzen/komorki.js';
const l = losuj(33), Z = [[-6, 40], [40, 38], [88, 41], [122, 50], [148, 58], [172, 52], [206, 41], [270, 32]], os = miara(Z), KON = 118;
const DOL = os.L.filter((_, i) => i % 2 === 0).map(([x, y]) => [x, r1(y + Math.exp(-(((x - 143) / 24) ** 2)) * (2.4 * Math.sin(x * .72) + 2.2))]);
const GORA = [[-6, 27.5], [40, 25.5], [88, 27.5], [122, 32], [146, 37], [172, 36], [206, 29], [270, 21]];
const N = nablonek(DOL, GORA, [[4.4, 2.9, [.42, .85, 1.35]], [2.6, 3.6, [.5, .95, .8]], [2.4, 4.0, [.5, 1, .7]], [2, 5, [.5, 1.1, .55]], [1.5, 6.4, [.5, 1.2, .4]], [1, 8, 0]], { los: l });
const WN = [[-6, 158], [44, 161], [88, 172], [124, 190], [146, 210]], T = rzad(WN, { szer: 8, wys: 2.2, jadro: [.5, 1.6, .6], los: l, od: -4.4 }), wn = miara(WN), D = (P, od) => miara(P).L.map((_, i, L) => miara(P).f(i / (L.length - 1) * miara(P).dl, od));
const ROG = [[-10, 42], [88, 43], [122, 52], [160, 80], [176, 112], [170, 150], [160, 224], [146, 210], [124, 190], [88, 172], [44, 161], [-10, 158]], SZ = rozsiej([[-4, 48], [100, 50], [126, 66], [130, 150], [110, 176], [60, 160], [-4, 154]], 10, l);
const TW = [[126, 52], [150, 60], [172, 55], [206, 44], [290, 32], [290, 250], [146, 250], [146, 200], [156, 150], [164, 112], [152, 82]], SP = [[132, 50], [148, 57], [172, 51], [206, 40], [272, 31], [272, 48], [214, 58], [178, 68], [150, 68]];
const PETLE = [[118, 56], [126, 61], [135, 64]].map(([x, y], i) => pas([[196, 53 + i * 5], [168, 61 + i * 4], [x + 6, y + 5], [x, y + 1], [x + 3, y - 2], [x + 14, y + 2 + i], [166, 57 + i * 3]], [1.7, 1.5, 1.2, 1.1, 1.1, 1.1, 1.3]));
export default podklad({
  id: 'rogowka-rabek', nazwa: 'Rąbek rogówki', poziom: 'przekrój pod mikroskopem', la: 'limbus corneae', str: 't. V, s. 509–512, 562–564', bezOdbicia: 1, pole: [0, 14, 262, 200], malarz: { okno: 4, naczynka: 0 },
  pola: [
    ['ciecz-wodnista', 'ciecz', [[-10, 160], [44, 164], [88, 176], [124, 194], [146, 214], [-10, 220]], { brzeg: null, w: [24, 184] }],
    ['rogowka', 'm-wlokniste', ROG, { w: [40, 118], kol: '#E7CBC6', wl: { linie: [Z.slice(0, 5), WN.slice(0, 4)] }, sila: .75, miekko: .6, brzeg: null }],
    ['twardowka', 'twardowka', TW, { w: [226, 130], wl: { linie: [[[118, 60], [172, 80], [270, 66]], [[130, 200], [180, 150], [270, 130]]] }, kol: '#EADCD2', miekko: 7, brzeg: null }], [0, 'm-jadro', rozsiej(TW, 13, l).map(([x, y]) => elipsa(x, y, 2.4, .5, -14 + l() * 14)), { kryc: .7 }],
    [0, 'szkliste', SZ.map(([x, y]) => { const k = x / 160 * 24, c = Math.cos(k / 57.3), s = Math.sin(k / 57.3) * (y - 40) / 120, d = 5 + l() * 8; return pas([[r1(x - d * c), r1(y - d * s)], [x, y], [r1(x + d * c), r1(y + d * s)]], [.15, .8, .15]); }), { kol: '#F7EDE8', kryc: .7, brzeg: ['#C39A9A', .25, .3], miekko: .2 }], [0, 'm-jadro', SZ.filter((_, i) => i % 2).map(([x, y]) => elipsa(x, y, 2.4, .5, x / 160 * 20))],
    ['spojowka-galki-ocznej', 'm-wlokniste', SP, { w: [232, 44], kol: '#EBC5BE', wl: { linie: [[[140, 56], [206, 48], [270, 40]]] }, brzeg: null, miekko: 1.6 }], [0, 'm-jadro', rozsiej(SP, 6.4, l).map(([x, y]) => elipsa(x, y, 1.1, .55, l() * 60 - 30)), { kryc: .8 }],
    ['blaszka-graniczna-przednia-rogowki', 'szkliste', pas([[-6, 41.4], [40, 39.4], [88, 42.4], [KON, 50.2]], [2.6, 2.6, 2.6, 1.2]), { w: [70, 41.4], kol: '#F7E4D3', brzeg: ['#A97A7E', .35, .5], cienkie: 1 }],
    [0, 'm-splotowate', N.obrys, { kol: '#D79FAC', gladkosc: 0, brzeg: null }], ['nablonek-przedni-rogowki', 'm-cialo', N.ciala.filter(k => k[0][0] < 128), { w: [24, 34], kol: '#E3B4BC', cienkie: 1 }], ['rabek-spojowki', 'm-cialo', N.ciala.filter(k => k[0][0] >= 128 && k[0][0] < 164), { w: [152, 45], kol: '#D9A3B0' }], [0, 'm-cialo', N.ciala.filter(k => k[0][0] >= 164), { kol: '#E6BBC0' }], [0, 'm-jadro', N.jadra],
    ['tetnice-spojowkowe-przednie', 'tet', [pas([[272, 41], [236, 47], [196, 53]], [2.2, 2, 1.7]), pas([[236, 47], [220, 56], [196, 58]], [1.5, 1.4, 1.4]), pas([[272, 62], [240, 72], [214, 66], [196, 63]], [2, 1.8, 1.5, 1.3])], { w: [246, 45], kol: '#B8514A', cienkie: 1 }],
    ['przybrzezny-pierscien-naczyniowy', 'tet', PETLE, { w: [140, 61], kol: '#C95A4C', cienkie: 1 }], [0, 'zyl', [pas([[272, 50], [236, 58], [206, 66], [184, 70]], [2.4, 2.2, 1.8, 1.2]), pas([[184, 70], [160, 70], [146, 72]], [1.2, 1.1, .8])], {}],
    ['blaszka-graniczna-tylna-rogowki', 'szkliste', pas(D(WN.slice(0, 4), -1.6), [2.2]), { w: [60, 165.5], kol: '#F7E4D0', brzeg: ['#A97A7E', .35, .5], cienkie: 1 }], ['nablonek-tylny-rogowki', 'm-cialo', T.ciala, { w: [44, 165], kol: '#DDAAB6', cienkie: 1 }], [0, 'm-jadro', T.jadra],
    ['rabek-rogowki', 0, [[122, 30], [166, 32], [168, 60], [160, 110], [150, 160], [138, 198], [112, 186], [128, 150], [134, 110], [124, 60]], { w: [142, 118] }], ['bruzda-twardowki', 0, elipsa(150, 42, 13, 7), { w: [150, 38] }],
    ['nerwy-rzeskowe-dlugie', 'nerw', [pas([[272, 118], [216, 112], [168, 104], [120, 92], [84, 80]], [2.8, 2.6, 2.2, 1.7, 1.2]), pas([[140, 97], [112, 78], [96, 62], [90, 46]], [1.4, 1.2, 1, .7]), pas([[84, 80], [58, 66], [50, 46]], [1.2, 1, .6]), pas([[84, 80], [40, 82], [14, 74]], [1.1, .9, .6])], { w: [216, 112], kol: '#EFDCA6', brzeg: ['#8D7340', .35, .45], cienkie: 1 }],
  ],
});
