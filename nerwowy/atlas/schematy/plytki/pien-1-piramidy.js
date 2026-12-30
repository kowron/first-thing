// Rdzeń przedłużony na wysokości skrzyżowania piramid. Własny rysunek; porównane z ryc. 100 i 101 (t. IV, s. 148–149).
import { symetria, elipsa, pas, podklad } from '../rdzen/klocki.js';
export default podklad({
  id: 'pien-1-piramidy', orient: ['jadro-smukle', 'jadro-klinowate', 'skrzyzowanie-piramid', 'rog-przedni-rdzenia-kregowego', 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego'], nazwa: 'Rdzeń przedłużony', poziom: 'skrzyżowanie piramid', la: 'medulla oblongata', str: '146–149',
  obrys: symetria([[0, -84], [5, -90], [22, -92], [44, -86], [64, -74], [84, -52], [97, -22], [99, 10], [91, 42], [73, 68], [48, 84], [24, 89], [9, 85], [4, 75], [3, 60], [0, 50]]),
  bryla: 'bi', bryla_o: { wl: 'promien' },
  pola: [
    ['sznur-boczny', 0, [[88, -22], [97, -20], [98, 10], [90, 42], [72, 68], [62, 46], [66, 14], [72, -8]], { n: 'sznur boczny', w: [84, 26] }], ['sznur-przedni', 0, [[5, 62], [18, 52], [40, 54], [60, 50], [70, 68], [48, 83], [24, 88], [9, 84]], { w: [44, 72] }],
    ['peczek-smukly', 'pk', [[1.5, -84], [7, -89], [23, -91], [31, -82], [24, -54], [12, -32], [1.5, -32]], { n: 'pęczek smukły', w: [24, -78], ak: 'cz' }], ['peczek-klinowaty', 'pk', [[33, -89], [46, -84], [60, -75], [52, -54], [36, -36], [18, -32], [28, -56]], { n: 'pęczek klinowaty', w: [48, -72], ak: 'cz' }],
    ['istota-szara-srodkowa-rdzenia-przedluzonego', 'sz', [[0, -30], [14, -32], [34, -33], [54, -34], [60, -22], [44, -13], [24, -6], [14, 4], [0, 7]], { srodek: 1, n: 'istota szara środkowa', w: [26, -20] }],
    ['jadro-smukle', 'sz', [[12, -72], [19, -74], [20, -54], [14, -34], [6, -31], [8, -50]], { n: 'jądro smukłe', w: [14, -58], neurony: 1.4, neuron: .6 }], ['jadro-klinowate', 'sz', [[37, -64], [44, -62], [38, -46], [28, -32], [19, -32], [28, -48]], { n: 'jądro klinowate', w: [36, -52], neurony: 1.4, neuron: .6 }],
    ['pasmo-rdzeniowe-nerwu-trojdzielnego', 'pk', [[63, -73], [82, -53], [94, -28], [87, -24], [77, -46], [60, -63]], { n: 'pasmo rdzeniowe n. trójdzielnego', w: [84, -44], ak: 'cz' }], ['jadro-pasma-rdzeniowego-nerwu-trojdzielnego', 'sg', elipsa(67, -42, 17, 14, 48), { n: 'jądro pasma rdzeniowego n. trójdzielnego', w: [68, -42], neurony: 1, neuron: .5, brzeg: ['#8E6355', .6, .3] }],
    ['kanal-srodkowy-rdzenia-przedluzonego', 'jama', elipsa(0, -8, 2.2, 3.6), { srodek: 1, n: 'kanał środkowy', w: [0, -8] }], ['twor-siatkowaty', 'ts', [[46, -14], [62, -18], [74, -6], [70, 10], [56, 12], [42, 8], [34, 2]], { n: 'twór siatkowaty', w: [58, -4], miekko: 3, brzeg: null, kryc: .85 }],
    ['rog-przedni-rdzenia-kregowego', 'sz', [[30, 18], [46, 11], [60, 18], [63, 32], [53, 47], [38, 50], [27, 40]], { n: 'róg przedni', w: [46, 32], neurony: 1.6, neuron: .9 }], ['jadro-nadrdzeniowe', 'ru', elipsa(40, 38, 7, 7), { w: [40, 38], neurony: 2.6, neuron: .8 }], ['jadro-dwuznaczne', 'ru', elipsa(55, 24, 5, 5.5), { w: [55, 24], neurony: 2.6, neuron: .8 }],
    ['skrzyzowanie-piramid', 0, [[0, 8], [16, 6], [30, 4], [24, 22], [14, 40], [6, 52], [0, 48]], { srodek: 1, n: 'skrzyżowanie piramid', w: [8, 24], ak: 'ru' }], ['droga-korowo-rdzeniowa-boczna', 0, [[62, -14], [78, -16], [86, 0], [78, 14], [64, 8]], { w: [76, -4], ak: 'ru' }], ['piramida-rdzenia-przedluzonego', 0, [[5, 54], [14, 44], [26, 48], [30, 62], [24, 78], [10, 82], [5, 72]], { n: 'piramida', w: [16, 62], ak: 'ru' }], ['droga-korowo-rdzeniowa-przednia', 0, [[4.5, 64], [11, 64], [13, 78], [7, 82]], { w: [9, 74], ak: 'ru' }],
    ['droga-oliwkowo-rdzeniowa', 0, elipsa(68, 64, 5, 7, 40), { w: [68, 64], ak: 'ru' }], ['bruzda-posrodkowa-tylna-rdzenia-przedluzonego', 0, elipsa(0, -87, 3, 4), { srodek: 1, w: [0, -86] }], ['szczelina-posrodkowa-przednia-rdzenia-przedluzonego', 0, pas([[0, 54], [0, 86]], 6), { srodek: 1, w: [0, 72] }], ['odcinek-podoliwkowy-rdzenia-przedluzonego', 0, elipsa(94, 20, 4, 9), { w: [95, 18] }],
  ],
  wierzch: [
    // grube pęczki piramid przechodzą na drugą stronę i odcinają róg przedni
    ...[[18, 66, 10, 0], [12, 58, 2, 5], [22, 74, -6, 9]].map(([a, b, c, d]) => ['pasma', [[-a, b], [-6, 38 + d], [10, 20 + d], [34, 4 + c], [66, -8 + c]], { szer: [12, 9, 9, 10, 14], ile: 14, sila: .72, cien: '#9A7562', grub: .7 }]),
    ['pasma', [[26, -34], [40, -10], [34, 8]], { szer: 10, ile: 9, sila: .35 }], ['pasma', [[42, -16], [58, -6], [72, 4]], { szer: [12, 16, 10], ile: 12, sila: .45, kol: '#BE9E91', cien: '#F3E8DD' }], ['pasma', [[60, 40], [72, 50], [84, 56]], { szer: [10, 9, 8], ile: 9, sila: .4 }],
    ['pasma', [[0, -84], [0, -32]], { szer: 1.2, ile: 2, sila: .7, kol: '#B58D7C', jeden: 1, cale: 1 }], ['pasma', [[32, -88], [28, -60], [16, -34]], { szer: 1.8, ile: 3, sila: .55, kol: '#BC9886' }],
  ],
});
