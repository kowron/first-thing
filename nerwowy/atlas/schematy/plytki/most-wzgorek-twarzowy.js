// Most na wysokości wzgórka twarzowego. Własny rysunek; do porównania ryc. 109 (t. IV, s. 160).
import { symetria, elipsa } from '../rdzen/klocki.js';
export default {
  nazwa: 'Most', poziom: 'na wysokości wzgórka twarzowego', la: 'pons', str: '159–170',
  obrys: symetria([[0, -66], [16, -76], [48, -80], [66, -64], [84, -92], [140, -96], [152, -60], [150, -6], [166, 22], [148, 62], [104, 100], [58, 120], [22, 118], [0, 104]]),
  pola: [
    { cel: 'komora-czwarta', n: 'komora czwarta', b: 'pl', srodek: 1, k: [[0, -70], [22, -84], [54, -86], [76, -98], [40, -112], [0, -106]] },
    { cel: 'jadro-nerwu-odwodzacego', n: 'jądro n. odwodzącego', b: 'ru', k: elipsa(17, -54, 9, 7) },
    { cel: 'jadro-nerwu-twarzowego', n: 'jądro n. twarzowego', b: 'ru', k: elipsa(58, -18, 11, 9) },
    { cel: 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', n: 'jądro pasma rdzeniowego n. V', b: 'cz', k: elipsa(76, -40, 10, 14, 20) },
    { cel: 'wstega-przysrodkowa', n: 'wstęga przyśrodkowa', b: 'cz', k: [[4, 6], [30, 2], [64, 12], [74, 22], [40, 26], [6, 22]] },
    { cel: 'jadra-mostu', n: 'jądra mostu', b: 'sz2', k: [[8, 36], [40, 34], [80, 42], [96, 58], [74, 88], [34, 102], [8, 92]] },
    { cel: 'konar-srodkowy-mozdzku', n: 'konar środkowy móżdżku', b: 'wl', k: [[108, -84], [138, -84], [140, -20], [128, 10], [112, -20]] },
  ],
  drogi: { 'peczki-podluzne-mostu': { n: 'pęczki podłużne', kilka: [[34, 56, 15, 11], [64, 58, 13, 11], [48, 76, 13, 9], [84, 68, 8, 8], [22, 76, 8, 8]].map(e => elipsa(...e)), os: [50, 64], w: [64, 60] } },
};
