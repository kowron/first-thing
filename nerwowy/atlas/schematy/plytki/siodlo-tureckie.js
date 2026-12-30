// Siodło tureckie i zatoki jamiste w przekroju czołowym: przysadka, tętnica szyjna wewnętrzna, nerwy w ścianie bocznej i w świetle zatoki, skrzyżowanie wzrokowe. Pokazana prawa połowa (cały, symetryczny przekrój przypominał twarz). Własny rysunek; położenie nerwów i zatok porównane z ryc. 88 i opisem (t. V, s. 175–178, 185, 190), reszta z wiedzy ogólnej.
import { elipsa, pas, podklad, symetria } from '../rdzen/klocki.js';
const N = (id, x, y, r, a = {}) => [id, 'nerwp', elipsa(x, y, r * 1.15, r), { w: [x, y], peczki: .36, wys: 1, ...a }];
export default podklad({
  id: 'siodlo-tureckie', nazwa: 'Siodło tureckie', poziom: 'przekrój czołowy przez zatoki jamiste', la: 'sella turcica', str: '264–265, 455; t. V, s. 175–190, 271', pole: [-40, -96, 128, 104], malarz: { okno: 6 },
  tlo: [
    ['pl', [[0, -110], [140, -110], [140, 110], [0, 110]], { srodek: 1, gladkosc: 0 }], ['kora', [[112, -110], [100, -70], [101, -36], [108, 0], [108, 36], [100, 62], [112, 84], [150, 90], [150, -110]], {}], ['bi', [[126, -110], [118, -60], [122, 0], [122, 50], [150, 70], [150, -110]], { miekko: 2 }],
    ['kosc', [[0, 34], [24, 32], [36, 36], [44, 50], [70, 54], [100, 66], [116, 90], [140, 100], [140, 120], [0, 120]], { srodek: 1, wl: 0 }], ['gabczasta', [[70, 66], [96, 76], [110, 96], [110, 120], [66, 120], [62, 84]], { peczki: .9 }],
  ],
  pola: [
    ['zatoka-klinowa', 'swiatlo', [[0, 46], [20, 44], [36, 52], [52, 66], [54, 88], [46, 118], [0, 118]], { srodek: 1, w: [20, 76] }],
    ['podwzgorze', 'sz', [[0, -100], [26, -100], [30, -78], [22, -64], [8, -58], [0, -56]], { srodek: 1, w: [18, -84] }], ['komora-trzecia', 'jama', [[0, -100], [4, -92], [4, -76], [0, -64]], { srodek: 1, w: [0, -82] }], ['guz-popielaty', 0, [[0, -70], [20, -68], [12, -57], [0, -55]], { srodek: 1, w: [10, -62] }], ['skrzyzowanie-wzrokowe', 'pk', [[0, -47], [20, -50], [34, -46], [36, -39], [22, -36], [0, -37]], { srodek: 1, w: [18, -43] }],
    ['przepona-siodla', 'opona', pas([[3, -15], [22, -16], [40, -20], [66, -24]], 3.6), { w: [24, -16] }], ['przysadka', 'gruczol', [[0, -12], [20, -13], [32, -4], [34, 14], [26, 29], [0, 31]], { srodek: 1, w: [18, 10], kol: '#C88F7B', peczki: .45 }], ['plat-przedni-przysadki', 0, [[11, -11], [30, -5], [34, 14], [24, 29], [10, 28]], { w: [24, 8] }], ['plat-tylny-przysadki', 0, elipsa(0, 8, 10, 12), { srodek: 1, w: [0, 12] }], ['lejek', 'sz', pas([[0, -56], [0, -30], [0, -10]], [9, 5, 7]), { srodek: 1, w: [0, -28], kol: '#CBA896' }],
    ['zatoka-jamista', 'krewz', [[38, -18], [64, -22], [84, -14], [94, 8], [90, 36], [74, 50], [48, 46], [38, 28], [36, 4]], { w: [48, 40], brzeg: ['#8E6355', .8, .5] }], ['sciana-boczna-zatoki-jamistej', 'opona', pas([[64, -24], [86, -16], [97, 8], [93, 38], [76, 53]], 5.5), { w: [96, 22] }], ['sciana-gorna-zatoki-jamistej', 0, pas([[38, -20], [68, -24]], 5), { w: [52, -22] }], ['sciana-przysrodkowa-zatoki-jamistej', 'opona', pas([[37, -16], [35, 6], [37, 30]], 2.4), { w: [36, 6] }], ['zatoki-miedzyjamiste', 'krewz', pas([[0, 34], [20, 33], [38, 32]], 4), { srodek: 1, jeden: 1, w: [10, 34] }],
    ['tetnica-szyjna-wewnetrzna', 'scianat', [elipsa(56, 18, 12.5, 12.5), elipsa(46, -34, 9, 9)], { w: [56, 18] }], [0, 'krew', [elipsa(56, 18, 9.4, 9.4), elipsa(46, -34, 6.6, 6.6)]],
    N('nerw-okoruchowy', 80, -10, 4.6, { ak: 'ru' }), N('nerw-bloczkowy', 88, 2, 3, { ak: 'ru' }), N('nerw-oczny', 89, 15, 5, { ak: 'cz' }), N('nerw-szczekowy', 84, 34, 6, { ak: 'cz' }), N('nerw-odwodzacy', 73, 20, 3.4, { ak: 'ru' }), ['splot-jamisty', 0, elipsa(56, 18, 15, 15), { w: [47, 9], ak: 'ws' }],
  ],
  wierzch: [['pasma', [[42, 0], [60, -6], [80, 6]], { szer: [10, 16, 8], ile: 5, sila: .5, kol: '#C9B3AC' }], ['pasma', [[44, 38], [66, 40], [84, 28]], { szer: [6, 12, 6], ile: 4, sila: .5, kol: '#C9B3AC' }]],
});
