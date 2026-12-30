// Śródmózgowie na wysokości wzgórków dolnych. Własny rysunek; porównane z ryc. 158 i 159 (t. IV, s. 242).
import { symetria, elipsa, pas, podklad } from '../rdzen/klocki.js';
export default podklad({
  id: 'pien-7-wzgorki-dolne', orient: ['jadro-wzgorka-dolnego', 'wodociag-mozgu', 'jadro-nerwu-bloczkowego', 'skrzyzowanie-konarow-gornych-mozdzku', 'istota-czarna', 'odnogi-mozgu', 'wstega-boczna'], nazwa: 'Śródmózgowie', poziom: 'na wysokości wzgórków dolnych', la: 'mesencephalon', str: '238–251',
  obrys: symetria([[0, -93], [14, -101], [38, -106], [60, -97], [75, -75], [85, -46], [96, -16], [116, 4], [138, 24], [150, 53], [145, 84], [125, 108], [99, 117], [79, 111], [63, 93], [47, 72], [29, 56], [12, 47], [0, 45]]),
  bryla: 'mi', bryla_o: { wl: { linie: [[[4, -98], [44, -98], [72, -66], [84, -20], [70, 24], [44, 60]], [[4, -80], [24, -74], [34, -44], [28, -10]], [[90, 0], [110, 40], [90, 90]]] } },
  pola: [
    ['pokrywa-srodmozgowia', 0, [[0, -92], [38, -105], [74, -75], [82, -50], [60, -46], [24, -56], [0, -72]], { srodek: 1, w: [58, -88] }],
    ['nakrywka-srodmozgowia', 0, [[0, -14], [22, -40], [60, -46], [84, -48], [114, 4], [104, 40], [82, 64], [58, 72], [47, 71], [29, 55], [0, 44]], { srodek: 1, w: [92, 14] }],
    ['jadro-wzgorka-dolnego', 'sz', elipsa(40, -70, 24, 19, -14), { n: 'jądro wzgórka dolnego', w: [46, -72], miekko: 2, neurony: .7, neuron: .6 }],
    ['istota-szara-srodkowa-srodmozgowia', 'sz', [[0, -79], [12, -75], [20, -58], [21, -37], [13, -21], [0, -14]], { srodek: 1, n: 'istota szara środkowa', w: [15, -46], miekko: 1.8 }],
    ['wodociag-mozgu', 'jama', [[0, -66], [4.5, -57], [6, -46], [3, -34], [0, -26]], { srodek: 1, n: 'wodociąg mózgu', w: [0, -48] }],
    ['twor-siatkowaty', 'ts', [[26, -44], [44, -43], [60, -32], [66, -8], [60, 12], [48, 14], [36, 2], [22, -4], [23, -22]], { w: [50, -20], miekko: 3, brzeg: null, kryc: .8 }],
    ['istota-czarna', 'sz', [[40, 60], [58, 71], [84, 65], [105, 43], [116, 20], [126, 26], [120, 54], [100, 79], [74, 92], [54, 84]], { n: 'istota czarna', w: [111, 46], kol: '#A5877A', wl: 'promien', sila: 1.6 }],
    ['warstwa-siatkowata-istoty-czarnej', 0, [[50, 80], [74, 92], [100, 79], [120, 54], [125, 32], [114, 48], [96, 68], [72, 80]], { w: [96, 74] }], ['warstwa-zbita-istoty-czarnej', 'ci', [[44, 66], [60, 76], [84, 70], [104, 50], [117, 24], [123, 30], [114, 52], [94, 74], [70, 85], [52, 78]], { w: [80, 74], neurony: 2, neuron: .7, neuron_barwa: '#2A1B18' }],
    ['odnogi-mozgu', 'pk', [[124, 14], [140, 29], [148, 54], [143, 82], [123, 106], [99, 115], [81, 109], [68, 95], [86, 91], [110, 76], [126, 50]], { n: 'odnoga mózgu', w: [126, 88], peczki: 1.5 }],
    ['skrzyzowanie-konarow-gornych-mozdzku', 'wl', [[0, 4], [22, 2], [40, 12], [46, 26], [38, 38], [18, 40], [0, 36]], { srodek: 1, n: 'skrzyżowanie konarów górnych móżdżku', w: [24, 20], kol: '#FBF2E7', miekko: 2.4, wl: 0 }],
    ['wstega-boczna', 'pk', [[62, -58], [71, -46], [78, -24], [74, -14], [68, -24], [62, -40]], { n: 'wstęga boczna', w: [71, -36], ak: 'cz' }], ['wstega-przysrodkowa', 'pk', [[46, 42], [58, 31], [71, 14], [79, -4], [87, -2], [83, 18], [69, 38], [55, 50]], { n: 'wstęga przyśrodkowa', w: [73, 24], ak: 'cz' }],
    ['wstega-rdzeniowa', 'pk', [[80, -22], [89, -14], [90, -5], [80, -6]], { w: [85, -13], ak: 'cz' }], ['wstega-trojdzielna', 0, elipsa(68, 4, 5, 6), { w: [68, 4], ak: 'cz' }],
    ['peczek-podluzny-przysrodkowy', 'pk', [[3, -9], [10, -13], [19, -17], [21, -8], [11, 0], [3, 2]], { n: 'pęczek podłużny przyśrodkowy', w: [14, -7] }], ['jadro-nerwu-bloczkowego', 'ru', elipsa(8.5, -20, 5.5, 5), { n: 'jądro n. bloczkowego', w: [9, -20], neurony: 3, neuron: .75 }],
    ['wlokna-korzeniowe-nerwu-bloczkowego', 0, pas([[12, -22], [25, -44], [17, -74], [2, -92]], 5), { w: [24, -54], ak: 'ru' }], ['jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego', 'cz', elipsa(22, -56, 2.6, 7), { w: [22, -58] }], ['pasmo-srodmozgowiowe-nerwu-trojdzielnego', 0, elipsa(25, -40, 2.6, 6), { w: [25, -40] }],
    ['jadro-grzbietowe-szwu', 'sz2', [[0, -14], [5, -13], [5, -4], [0, -1]], { srodek: 1, w: [0, -8] }], ['jadro-posrodkowe-szwu', 'sz2', [[0, 0], [5, 1], [5, 7], [0, 9]], { srodek: 1, w: [0, 5] }],
    ['droga-srodkowa-nakrywki', 0, elipsa(38, -14, 7, 6), { w: [38, -14] }], ['droga-czerwienno-rdzeniowa', 0, elipsa(58, 24, 3.6, 5), { w: [58, 23], ak: 'ru' }], ['jadro-miedzykonarowe', 'sz', [[0, 37], [10, 38], [13, 43], [0, 45]], { srodek: 1, w: [0, 41] }], ['pole-nakrywkowe-brzuszne', 'sz2', [[14, 41], [26, 43], [40, 56], [38, 62], [28, 55], [14, 47]], { w: [28, 49] }],
    ['spoidlo-wzgorkow-dolnych', 0, pas([[-28, -88], [0, -86], [28, -88]], 8), { jeden: 1, srodek: 1, w: [0, -86] }], ['dol-miedzykonarowy', 0, elipsa(0, 60, 9, 10), { srodek: 1, w: [0, 60] }],
  ],
  wierzch: [
    ['pasma', [[-34, -90], [0, -85], [34, -90]], { szer: [10, 6, 10], ile: 9, sila: .55, jeden: 1 }], ['pasma', [[16, -90], [44, -94], [66, -74], [72, -50]], { szer: 5, ile: 6, sila: .45 }], ['pasma', [[62, -48], [44, -48], [26, -60], [18, -80]], { szer: 5, ile: 6, sila: .4 }],
    // krzyżujące się włókna konarów górnych
    ['pasma', [[-44, 34], [-20, 26], [0, 18], [20, 10], [42, 4]], { szer: [18, 20, 16, 20, 16], ile: 18, sila: .55, cien: '#A78571' }], ['pasma', [[-40, 26], [-14, 34], [4, 30], [24, 20], [44, 18]], { szer: [10, 12, 8, 12, 10], ile: 10, sila: .45, cien: '#A78571' }],
    ['pasma', [[12, -24], [26, -44], [18, -74], [2, -92]], { szer: 3, ile: 4, sila: .6 }],
    ...[[[123, 34], [148, 42]], [[119, 52], [148, 64]], [[108, 70], [138, 88]], [[94, 82], [116, 106]], [[80, 90], [92, 112]]].map(P => ['pasma', P, { szer: 2.4, ile: 3, sila: .55, kol: '#C3A493', cien: '#C3A493' }]),
  ],
});
