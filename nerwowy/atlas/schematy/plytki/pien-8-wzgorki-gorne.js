// Śródmózgowie na wysokości wzgórków górnych. Własny rysunek; porównane z ryc. 161 i 162 (t. IV, s. 246).
import { symetria, elipsa, pas, podklad } from '../rdzen/klocki.js';
const CZARNA = [[30, 68], [48, 84], [72, 91], [98, 81], [120, 57], [135, 26], [132, 8], [122, 11], [114, 32], [98, 51], [76, 65], [54, 68], [40, 60]];
export default podklad({
  id: 'pien-8-wzgorki-gorne', orient: ['istota-szara-wzgorka-gornego', 'wodociag-mozgu', 'jadro-czerwienne', 'istota-czarna', 'odnogi-mozgu', 'wstega-przysrodkowa'], nazwa: 'Śródmózgowie', poziom: 'na wysokości wzgórków górnych', la: 'mesencephalon', str: '240–248',
  obrys: symetria([[0, -87], [14, -95], [36, -103], [58, -101], [78, -89], [96, -67], [112, -45], [132, -25], [152, 0], [164, 28], [162, 60], [146, 90], [118, 110], [88, 118], [66, 112], [53, 96], [40, 78], [24, 63], [10, 55], [0, 53]]),
  tlo: [['nerw', pas([[20, 60], [22, 84], [14, 112]], [9, 11, 11], { prosty: 1 })]],
  bryla: 'mi', bryla_o: { wl: { linie: [[[4, -92], [50, -92], [90, -58], [104, -20], [96, 20], [70, 60]], [[4, -76], [34, -72], [48, -44], [44, -10], [30, 14], [10, 40]], [[70, -40], [80, 0], [70, 40]]] } },
  pola: [
    ['pokrywa-srodmozgowia', 0, [[0, -86], [36, -102], [78, -88], [112, -44], [96, -40], [66, -52], [34, -58], [0, -66]], { srodek: 1, w: [64, -92] }],
    ['nakrywka-srodmozgowia', 0, [[0, -10], [34, -36], [70, -50], [110, -44], [134, -18], [130, 8], [114, 32], [98, 50], [76, 64], [40, 60], [24, 61], [0, 52]], { srodek: 1, w: [62, -20] }],
    ['istota-szara-wzgorka-gornego', 'sz2', [[8, -82], [36, -94], [60, -90], [78, -74], [90, -54], [74, -54], [52, -64], [28, -70], [8, -73]], { n: 'wzgórek górny', w: [52, -78], miekko: 2, brzeg: null }],
    ['istota-szara-srodkowa-srodmozgowia', 'sz', [[0, -70], [17, -67], [29, -52], [32, -31], [25, -12], [12, 2], [0, 7]], { srodek: 1, n: 'istota szara środkowa', w: [24, -38], miekko: 1.8 }],
    ['wodociag-mozgu', 'jama', [[0, -52], [5, -44], [8, -34], [4, -24], [0, -13]], { srodek: 1, n: 'wodociąg mózgu', w: [0, -36] }],
    ['twor-siatkowaty', 'ts', [[35, -34], [52, -46], [74, -44], [85, -28], [78, -8], [62, 6], [42, 6], [28, 4], [31, -14]], { w: [62, -30], miekko: 3, brzeg: null, kryc: .8 }],
    ['istota-czarna', 'sz', CZARNA, { n: 'istota czarna', w: [118, 40], kol: '#A5877A', wl: 'promien', sila: 1.6 }],
    ['warstwa-siatkowata-istoty-czarnej', 0, [[34, 74], [48, 84], [72, 91], [98, 81], [120, 57], [135, 26], [131, 16], [118, 44], [98, 69], [74, 81], [50, 77]], { w: [104, 73] }],
    ['warstwa-zbita-istoty-czarnej', 'ci', [[34, 66], [50, 73], [74, 72], [97, 58], [115, 36], [125, 13], [131, 15], [122, 40], [104, 62], [78, 78], [52, 79], [38, 73]], { w: [88, 68], neurony: 2, neuron: .7, neuron_barwa: '#2A1B18' }],
    ['odnogi-mozgu', 'pk', [[137, 4], [154, 9], [163, 31], [160, 62], [144, 90], [116, 108], [88, 116], [68, 110], [56, 95], [50, 86], [72, 94], [100, 86], [124, 62], [139, 30]], { n: 'odnoga mózgu', w: [136, 78], peczki: 1.5 }],
    ['jadro-czerwienne', 'rubin', elipsa(42, 33, 25, 23.5), { n: 'jądro czerwienne', w: [44, 34], neurony: .8 }],
    ['wstega-przysrodkowa', 'pk', [[70, 10], [76, 26], [75, 46], [66, 60], [78, 54], [90, 36], [98, 10], [100, -14], [94, -22], [88, -8], [80, 4]], { n: 'wstęga przyśrodkowa', w: [89, 14], ak: 'cz' }],
    ['wstega-trojdzielna', 0, elipsa(79, -2, 7, 10, 20), { w: [80, 0], ak: 'cz' }], ['wstega-rdzeniowa', 'pk', [[93, -26], [101, -18], [108, -30], [102, -43], [94, -40]], { w: [101, -31], ak: 'cz' }],
    ['ramie-wzgorka-dolnego', 'pk', [[100, -52], [110, -42], [122, -30], [116, -23], [106, -33], [98, -46]], { w: [111, -37] }],
    ['peczek-podluzny-przysrodkowy', 'pk', [[4, 12], [13, 5], [21, -8], [27, -12], [25, 0], [15, 14], [5, 22]], { n: 'pęczek podłużny przyśrodkowy', w: [17, 5] }],
    ['jadra-nerwu-okoruchowego', 0, [[0, -14], [10, -20], [20, -18], [18, -5], [8, 8], [0, 12]], { srodek: 1, w: [15, -12], ak: 'ru' }],
    ['jadro-glowne-nerwu-okoruchowego', 'ru', [[2, -2], [9, -11], [18, -16], [17, -6], [9, 5], [2, 10]], { n: 'jądro n. okoruchowego', w: [12, -6], neurony: 2.4, neuron: .75 }], ['jadro-dodatkowe-nerwu-okoruchowego', 'pw', elipsa(5.5, -13, 3, 6, 24), { w: [6, -14] }], ['jadro-srodkowe-nerwu-okoruchowego', 'ru', [[0, -4], [2.4, 0], [0, 9]], { srodek: 1, w: [0, 3] }],
    ['jadro-darkszewicza', 0, elipsa(16, -29, 4, 4.5), { w: [16, -29] }], ['jadro-srodmiazszowe', 0, elipsa(24, -15, 3.5, 5), { w: [24, -16] }], ['jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego', 'cz', elipsa(28, -50, 2.4, 8, -20), { w: [28, -52] }],
    ['droga-srodkowa-nakrywki', 0, elipsa(50, -3, 9, 6), { w: [52, -3] }], ['peczek-tylozgiety', 'pk', pas([[24, 12], [18, 32], [14, 50]], 5), { w: [18, 32] }], ['pole-nakrywkowe-brzuszne', 'sz2', [[8, 46], [20, 48], [32, 60], [28, 68], [16, 59], [4, 54]], { w: [20, 57] }],
    ['skrzyzowanie-grzbietowe-nakrywki', 0, [[0, 18], [8, 19], [9, 29], [0, 30]], { srodek: 1, w: [4, 24] }], ['skrzyzowanie-brzuszne-nakrywki', 0, [[0, 32], [10, 33], [11, 43], [0, 45]], { srodek: 1, w: [4, 39] }],
    ['wlokna-korzeniowe-nerwu-okoruchowego', 0, pas([[10, 10], [24, 26], [28, 44], [20, 60]], 11), { w: [26, 38], ak: 'ru' }], ['nerw-okoruchowy', 0, pas([[20, 64], [22, 84], [14, 110]], 12), { w: [20, 92], ak: 'ru' }],
    ['dol-miedzykonarowy', 0, elipsa(0, 66, 9, 9), { srodek: 1, w: [0, 66] }],
  ],
  wierzch: [
    ['pasma', [[2, -86], [40, -88], [74, -68], [92, -46]], { szer: [5, 9, 8], ile: 10, sila: .5 }], ['pasma', [[2, -76], [34, -76], [60, -62], [80, -44]], { szer: [3, 5, 6], ile: 6, sila: .5 }],
    ['pasma', [[-32, -78], [0, -79], [32, -78]], { szer: 6, ile: 7, sila: .5, jeden: 1 }],
    // torebka jądra czerwiennego i włókna, które przez nie przechodzą
    ['pasma', [[18, 26], [28, 11], [46, 8], [62, 16], [68, 34], [60, 50]], { szer: 5, ile: 7, sila: .5 }], ['pasma', [[14, 22], [30, 30], [54, 34], [70, 30]], { szer: [6, 22, 26, 18], ile: 14, sila: .26 }],
    ['pasma', [[8, 8], [24, 26], [27, 46], [18, 62]], { szer: [5, 16, 14, 6], ile: 9, sila: .55 }], ['pasma', [[-12, 20], [0, 24], [12, 30], [22, 42]], { szer: [5, 4, 5, 8], ile: 6, sila: .5 }], ['pasma', [[-14, 44], [0, 38], [14, 33]], { szer: 5, ile: 6, sila: .5 }],
    // przegródki dzielące odnogę na pęczki
    ...[[[133, 20], [161, 22]], [[132, 36], [163, 42]], [[126, 52], [160, 62]], [[116, 66], [150, 82]], [[104, 78], [132, 100]], [[90, 86], [108, 111]], [[74, 90], [84, 115]]].map(P => ['pasma', P, { szer: 2.4, ile: 3, sila: .55, kol: '#C3A493', cien: '#C3A493' }]),
  ],
});
