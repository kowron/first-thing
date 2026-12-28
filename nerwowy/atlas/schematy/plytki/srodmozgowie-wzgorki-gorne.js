// Śródmózgowie na wysokości wzgórków górnych. Własny rysunek; do porównania ryc. 161 (t. IV, s. 246).
import { symetria, elipsa } from '../rdzen/klocki.js';
export default {
  nazwa: 'Śródmózgowie', poziom: 'na wysokości wzgórków górnych', la: 'mesencephalon', str: '239–248',
  obrys: symetria([[0, -84], [18, -96], [52, -100], [86, -84], [112, -52], [140, -22], [160, 14], [160, 56], [138, 92], [104, 112], [70, 112], [42, 92], [22, 66], [0, 56]]),
  pola: [
    { cel: 'wzgorki-gorne', n: 'wzgórek górny', b: 'sz', k: [[14, -74], [40, -84], [74, -70], [92, -46], [74, -40], [44, -58], [18, -62]] },
    { cel: 'istota-szara-srodkowa-srodmozgowia', n: 'istota szara środkowa', b: 'sz2', srodek: 1, k: [[0, -76], [22, -66], [30, -44], [18, -22], [0, -12]] },
    { cel: 'wodociag-mozgu', n: 'wodociąg mózgu', b: 'pl', srodek: 1, k: [[0, -58], [7, -46], [0, -32]] },
    { cel: 'jadro-glowne-nerwu-okoruchowego', n: 'jądro n. okoruchowego', b: 'ru', k: elipsa(9, -14, 6, 10, -28) },
    { cel: 'jadro-czerwienne', n: 'jądro czerwienne', b: 'rubin', k: elipsa(42, 26, 25, 25) },
    { cel: 'wstega-przysrodkowa', n: 'wstęga przyśrodkowa', b: 'cz', k: [[72, 8], [90, -20], [98, -44], [106, -40], [104, -10], [84, 24], [72, 26]] },
    { cel: 'istota-czarna', n: 'istota czarna', b: 'ci', k: [[38, 66], [66, 62], [98, 36], [122, 2], [132, 12], [122, 46], [92, 78], [58, 88], [40, 82]] },
    { cel: 'odnogi-mozgu', n: 'odnoga mózgu', b: 'odn', w: [124, 68], k: [[134, 8], [154, 20], [152, 54], [132, 84], [102, 102], [72, 102], [50, 86], [64, 90], [96, 82], [126, 50]] },
  ],
  drogi: { 'odnogi-mozgu': { n: 'odnoga mózgu', k: [[132, 34], [146, 50], [130, 78], [104, 94], [80, 96], [92, 82], [118, 60]], os: [106, 74], w: [124, 68] } },
};
