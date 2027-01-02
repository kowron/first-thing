// Most na wysokości nerwu trójdzielnego. Własny rysunek; porównane z ryc. 112 i 113 (t. IV, s. 164).
import { symetria, elipsa, pas, podklad, gniazda } from '../rdzen/klocki.js';
export default podklad({
  id: 'pien-5-most-srodkowy', orient: ['komora-czwarta', 'jadro-ruchowe-nerwu-trojdzielnego', 'jadro-czuciowe-glowne-nerwu-trojdzielnego', 'wstega-przysrodkowa', 'peczki-podluzne-mostu', 'konar-gorny-mozdzku'], nazwa: 'Most', poziom: 'na wysokości nerwu trójdzielnego', la: 'pons', str: '162–165, 184–186',
  obrys: symetria([[0, -112], [18, -115], [38, -113], [55, -103], [68, -83], [76, -58], [86, -42], [110, -31], [140, -21], [150, 3], [147, 40], [128, 76], [98, 102], [62, 117], [30, 117], [10, 109], [0, 105]]),
  tlo: [['nerw', pas([[128, 30], [152, 40], [184, 46]], [17, 20, 21], { prosty: 1 })]],
  bryla: 'mi', bryla_o: { wl: { linie: [[[48, -104], [66, -78], [72, -46]], [[80, -36], [120, 10], [100, 70]], [[0, -40], [50, -40], [84, -20]], [[0, 40], [60, 40], [120, 20]], [[0, 100], [60, 106], [116, 70]], [[0, 70], [60, 74], [120, 50]]] } },
  pola: [
    ['czesc-grzbietowa-mostu', 0, [[0, -42], [40, -52], [76, -58], [100, -34], [90, 0], [60, 24], [0, 26]], { srodek: 1, w: [40, -22] }], ['czesc-brzuszna-mostu', 0, [[0, 28], [60, 26], [96, 0], [140, -21], [150, 3], [147, 40], [98, 102], [30, 117], [0, 105]], { srodek: 1, w: [96, 74] }],
    ['zaslona-rdzeniowa-gorna', 'bi', [[0, -112], [20, -114], [38, -112], [42, -105], [22, -108], [0, -107]], { srodek: 1, w: [16, -111], wl: 0 }],
    ['komora-czwarta', 'jama', [[0, -106], [22, -107], [40, -103], [49, -86], [49, -64], [39, -54], [21, -52], [8, -48], [0, -43]], { srodek: 1, n: 'komora czwarta', w: [0, -80] }],
    ['istota-szara-srodkowa-mostu', 'sz2', [[0, -42], [9, -47], [23, -51], [40, -53], [50, -49], [46, -40], [26, -37], [9, -33], [0, -29]], { srodek: 1, w: [28, -44] }],
    ['twor-siatkowaty', 'ts', [[10, -26], [30, -35], [46, -35], [48, -18], [40, -2], [22, 3], [8, 0]], { w: [38, -24], miekko: 3, brzeg: null, kryc: .8 }],
    ['konar-gorny-mozdzku', 'pk', [[50, -103], [62, -91], [71, -68], [75, -48], [65, -40], [55, -50], [53, -70], [52, -87]], { n: 'konar górny móżdżku', w: [63, -72] }], ['droga-rdzeniowo-mozdzkowa-przednia', 0, pas([[58, -102], [71, -78], [79, -54]], 5), { w: [72, -76], ak: 'cz' }],
    ['konar-srodkowy-mozdzku', 'wl', [[92, -34], [112, -29], [140, -19], [149, 3], [146, 38], [128, 66], [110, 56], [100, 20], [92, -6]], { n: 'konar środkowy móżdżku', w: [132, 4], wl: { linie: [[[92, -30], [122, 0], [124, 50]], [[120, -24], [142, 6], [134, 50]]] }, miekko: 3 }],
    ['jadro-ruchowe-nerwu-trojdzielnego', 'ru', elipsa(56, -24, 7.5, 9.5, -15), { n: 'jądro ruchowe n. trójdzielnego', w: [56, -24], neurony: 2.6, neuron: .9 }], ['jadro-czuciowe-glowne-nerwu-trojdzielnego', 'cz', elipsa(76, -26, 7, 11, -20), { n: 'jądro czuciowe główne n. V', w: [77, -26], neurony: 1.6, neuron: .55 }], ['jadro-przedsionkowe-gorne', 'cz', elipsa(62, -43, 6, 5), { w: [62, -43] }],
    ['wlokna-korzeniowe-nerwu-trojdzielnego', 0, pas([[64, -30], [80, -4], [104, 18], [142, 36]], [6, 10, 13, 17]), { w: [106, 18], ak: 'cz' }], ['nerw-trojdzielny', 0, pas([[142, 36], [162, 43], [184, 46]], 21), { w: [168, 44], ak: 'cz' }],
    ['pasmo-srodmozgowiowe-nerwu-trojdzielnego', 0, elipsa(49, -44, 2.6, 6, -20), { w: [49, -45] }], ['peczek-podluzny-przysrodkowy', 'pk', [[3, -30], [12, -33], [17, -27], [9, -20], [3, -20]], { n: 'pęczek podłużny przyśrodkowy', w: [9, -27] }], ['droga-srodkowa-nakrywki', 0, elipsa(29, -8, 8, 6), { w: [29, -8] }],
    ['wstega-przysrodkowa', 'pk', [[6, 13], [26, 8], [47, 8], [56, 14], [46, 21], [24, 23], [6, 21]], { n: 'wstęga przyśrodkowa', w: [32, 15], ak: 'cz' }], ['wstega-boczna', 'pk', [[74, 8], [82, -2], [92, 2], [90, 12], [80, 18]], { n: 'wstęga boczna', w: [84, 8], ak: 'cz' }], ['jadra-wstegi-bocznej', 'sz', elipsa(80, -8, 4.5, 4), { w: [80, -8] }], ['wstega-rdzeniowa', 'pk', elipsa(67.5, 10, 4.4, 4.4), { w: [67.5, 10], ak: 'cz' }], ['wstega-trojdzielna', 0, elipsa(57.5, 5.5, 5, 3.8), { w: [57.5, 5.5], ak: 'cz' }],
    ['szew-mostu', 0, [[0, -30], [3, -28], [3, 26], [0, 28]], { srodek: 1, w: [0, -8] }],
    ['jadra-mostu', 'sz', [[4, 34], [40, 34], [88, 24], [108, 40], [112, 62], [96, 84], [58, 104], [26, 106], [6, 98]], { w: [88, 48], kryc: .55, miekko: 6, brzeg: null }], ['wlokna-poprzeczne-mostu', 0, [[0, 92], [50, 104], [100, 86], [126, 72], [98, 101], [62, 115], [30, 115], [0, 103]], { srodek: 1, w: [80, 104] }],
    ['peczki-podluzne-mostu', 'pk', [...gniazda(34, 52, 17, 11, 17, 3.6), ...gniazda(68, 56, 15, 13, 17, 3.6), ...gniazda(46, 78, 20, 9, 15, 3.2)], { n: 'pęczki podłużne mostu', w: [38, 54], ak: 'ru' }],
  ],
  wierzch: [
    ['pasma', [[64, -32], [78, -6], [102, 17], [138, 34]], { szer: [7, 11, 13, 16], ile: 14, sila: .75 }],
    ...[[30, 32, 8], [40, 42, 26], [64, 68, 42], [88, 94, 62], [98, 108, 76]].map(([a, b, c]) => ['pasma', [[-124, c], [-66, b], [0, a], [66, b], [124, c]], { szer: 7, ile: 9, sila: .5, jeden: 1 }]), ['pasma', [[0, -36], [0, 28]], { szer: 3, ile: 4, sila: .6, jeden: 1 }], ['pasma', [[-54, -8], [-24, 0], [0, 4], [24, 0], [54, -8]], { szer: 9, ile: 8, sila: .35, jeden: 1 }],
  ],
});
