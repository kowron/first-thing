// Rdzeń kręgowy, część piersiowa: wąskie rogi i wyraźny róg boczny. Własny rysunek; porównane z ryc. 58 (t. IV, s. 73).
import { rdzen } from './_rdzen.js';
export default rdzen({
  id: 'rdzen-piersiowy', orient: ['rog-tylny-rdzenia-kregowego', 'rog-boczny-rdzenia-kregowego', 'rog-przedni-rdzenia-kregowego', 'sznur-boczny'], nazwa: 'Rdzeń, część piersiowa', poziom: 'segment Th6', la: 'pars thoracica', str: '73, 106', siatka: .5, bez: ['jadro-krzyzowe-przywspolczulne', 'jadro-srodkowe-rogu-przedniego', 'jadro-zatylno-boczne', 'jadro-czesci-rdzeniowej-nerwu-dodatkowego'],
  obrys: [[0, -62], [4, -66], [16, -69], [32, -67], [43, -61], [49, -56], [63, -42], [74, -20], [77, 3], [73, 27], [61, 48], [44, 61], [28, 68], [14, 70], [7, 67], [3.6, 60], [2.8, 48], [2.8, 32], [2.4, 20], [0, 16]],
  szara: [[0, -5], [7, -6], [12, -11], [15, -21], [18, -33], [22, -45], [27, -53], [32, -57], [36, -53], [34, -44], [30, -33], [26, -22], [24, -13], [29, -7], [39, -3], [30, 4], [30, 13], [32, 22], [31, 31], [27, 37], [23, 38], [20, 37], [17, 37], [13, 33], [11, 26], [9, 17], [7, 10], [0, 7]],
});
