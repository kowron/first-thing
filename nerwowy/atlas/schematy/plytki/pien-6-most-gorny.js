// Górny brzeg mostu, tuż pod śródmózgowiem. Własny rysunek; część grzbietowa porównana z ryc. 114 (t. IV, s. 167), brzuszna jak na ryc. 112 (s. 164).
import { symetria, elipsa, pas, podklad, gniazda } from '../rdzen/klocki.js';
export default podklad({
  id: 'pien-6-most-gorny', orient: ['komora-czwarta', 'konar-gorny-mozdzku', 'jadro-miejsca-sinawego', 'wstega-przysrodkowa', 'wstega-boczna', 'peczki-podluzne-mostu'], nazwa: 'Most', poziom: 'górny brzeg mostu', la: 'pons', str: '165–168, 187',
  obrys: symetria([[0, -76], [16, -80], [40, -78], [66, -67], [86, -47], [96, -21], [101, 2], [120, 18], [128, 46], [118, 78], [92, 102], [54, 115], [22, 113], [7, 106], [0, 104]]),
  bryla: 'mi', bryla_o: { wl: { linie: [[[0, -72], [44, -72], [78, -46], [90, -10], [84, 8]], [[0, 40], [60, 38], [110, 30]], [[0, 100], [60, 104], [110, 74]], [[0, 70], [50, 72], [100, 56]]] } },
  pola: [
    ['czesc-grzbietowa-mostu', 0, [[0, -76], [40, -78], [86, -47], [100, 2], [84, 18], [40, 30], [0, 28]], { srodek: 1, w: [88, -30] }], ['czesc-brzuszna-mostu', 0, [[0, 30], [40, 32], [86, 18], [118, 16], [128, 46], [118, 78], [54, 115], [0, 104]], { srodek: 1, w: [108, 40] }],
    ['zaslona-rdzeniowa-gorna', 'bi', [[0, -75], [16, -78], [32, -74], [28, -66], [14, -70], [0, -71]], { srodek: 1, w: [12, -74], wl: 0 }],
    ['komora-czwarta', 'jama', [[0, -69], [14, -68], [27, -63], [15, -57], [6, -51], [0, -46]], { srodek: 1, n: 'komora czwarta', w: [0, -61] }],
    ['istota-szara-srodkowa-mostu', 'sz2', [[0, -45], [8, -50], [17, -56], [29, -61], [40, -56], [38, -44], [24, -36], [10, -32], [0, -30]], { srodek: 1, w: [26, -50] }],
    ['twor-siatkowaty', 'ts', [[10, -22], [24, -28], [44, -28], [48, -12], [36, 2], [20, 12], [8, 10]], { w: [40, -18], miekko: 3, brzeg: null, kryc: .8 }],
    ['konar-gorny-mozdzku', 'pk', [[50, -62], [64, -51], [73, -32], [71, -8], [57, 9], [40, 13], [30, 8], [46, -1], [55, -17], [54, -38], [46, -52]], { n: 'konar górny móżdżku', w: [66, -18] }],
    ['jadro-miejsca-sinawego', 'sinawe', elipsa(35, -48, 5.5, 7, 20), { n: 'jądro miejsca sinawego', w: [35, -48], neurony: 2, neuron_barwa: '#3D3A55', miekko: 1.6 }], ['jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego', 'cz', elipsa(43, -52, 2.2, 6, -30), { w: [43, -52] }], ['pasmo-srodmozgowiowe-nerwu-trojdzielnego', 0, elipsa(47, -48, 2.4, 6, -30), { w: [47, -48] }],
    ['jadro-grzbietowe-nakrywki', 'sz', elipsa(17, -46, 5.5, 4.5), { w: [17, -46] }], ['jadro-brzuszne-nakrywki', 'sz', elipsa(18, -30, 6, 4.5), { w: [18, -30] }], ['jadra-szwu', 0, [[0, -46], [7, -44], [8, 2], [0, 8]], { srodek: 1, w: [4, -24] }],
    ['jadro-grzbietowe-szwu', 'sz', [[0, -44], [6, -42], [6, -31], [0, -27]], { srodek: 1, w: [0, -37], neurony: 2, neuron: .6 }], ['jadro-posrodkowe-szwu', 'sz', [[0, -18], [6, -15], [7, -3], [0, 5]], { srodek: 1, w: [0, -7], neurony: 1.5, neuron: .6 }],
    ['peczek-podluzny-przysrodkowy', 'pk', [[3, -26], [10, -27], [17, -24], [12, -19], [3, -19]], { n: 'pęczek podłużny przyśrodkowy', w: [10, -23] }], ['droga-srodkowa-nakrywki', 0, elipsa(30, -14, 7, 6), { w: [30, -14] }],
    ['wstega-boczna', 'pk', [[77, -44], [85, -35], [90, -16], [88, -2], [81, -4], [81, -22]], { n: 'wstęga boczna', w: [85, -22], ak: 'cz' }], ['wstega-przysrodkowa', 'pk', [[8, 18], [34, 19], [60, 16], [80, 9], [84, 16], [64, 27], [36, 30], [10, 28]], { n: 'wstęga przyśrodkowa', w: [46, 23], ak: 'cz' }],
    ['wstega-rdzeniowa', 'pk', [[84, 2], [94, 0], [95, 11], [86, 15]], { w: [90, 7], ak: 'cz' }], ['wstega-trojdzielna', 0, elipsa(66, 10.5, 6.5, 3.8), { w: [66, 10.5], ak: 'cz' }],
    ['jadra-mostu', 'sz', [[4, 34], [40, 38], [88, 26], [116, 34], [120, 58], [104, 82], [58, 104], [22, 104], [6, 98]], { w: [84, 80], kryc: .55, miekko: 6, brzeg: null }], ['wlokna-poprzeczne-mostu', 0, [[0, 96], [40, 104], [90, 88], [110, 78], [92, 100], [54, 113], [22, 111], [0, 103]], { srodek: 1, w: [66, 106] }],
    ['peczki-podluzne-mostu', 'pk', [...gniazda(30, 56, 15, 11, 17, 3.6), ...gniazda(66, 58, 17, 13, 19, 3.6), ...gniazda(44, 80, 17, 8, 13, 3.2)], { n: 'pęczki podłużne mostu', w: [62, 60], ak: 'ru' }],
  ],
  wierzch: [
    ...[[38, 44, 36], [46, 52, 48], [66, 72, 62], [90, 92, 74], [98, 104, 84]].map(([a, b, c]) => ['pasma', [[-108, c], [-60, b], [0, a], [60, b], [108, c]], { szer: 7, ile: 9, sila: .5, jeden: 1 }]), ['pasma', [[0, -36], [0, 30]], { szer: 3, ile: 4, sila: .6, jeden: 1 }], ['pasma', [[-46, 10], [-20, 2], [0, 6], [20, 10], [46, 4]], { szer: 8, ile: 8, sila: .4, jeden: 1 }],
  ],
});
