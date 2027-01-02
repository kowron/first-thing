// Przekrój czołowy przez część środkową komór bocznych i komorę trzecią, w powiększeniu (obie strony).
// Kolejność tworów dna (od boku: trzon jądra ogoniastego, prążek krańcowy z żyłą, blaszka przytwierdzona, splot, sklepienie) i ściany
// porównane z opisem w podręczniku (t. IV, s. 334); strop komory trzeciej według s. 338. Ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const L = (p) => p.map(([x, y]) => [-x, y]);                              // odbicie na lewą stronę
// kształt: wielokąt [[x,y]…] · { E: [x,y,a,b,k] } · { S: [punkty, szerokości] }
const K = (k, lewy) => (k.E ? elipsa(lewy ? -k.E[0] : k.E[0], k.E[1], k.E[2], k.E[3], (lewy ? -1 : 1) * (k.E[4] || 0)) : k.S ? pas(lewy ? L(k.S[0]) : k.S[0], k.S[1]) : lewy ? L(k).reverse() : k);
const oba = ([cel, tk, k, o = {}]) => [[cel, tk, K(k), o], [null, tk, K(k, 1), { ...o, w: undefined }]];
const P = [
  ['cialo-modzelowate', 'bi', [[0, -96], [60, -98], [118, -90], [120, -74], [90, -70], [50, -72], [0, -68], [-50, -72], [-90, -70], [-120, -74], [-118, -90], [-60, -98]], { wl: 0, w: [44, -84] }],
  ...oba(['czesc-srodkowa-komory-bocznej', 'jama', [[4, -70], [40, -73], [78, -71], [100, -58], [82, -38], [52, -28], [26, -28], [8, -40], [3, -54]], { w: [44, -56] }]),
  ...oba(['trzon-jadra-ogoniastego', 'sz', [[72, -40], [82, -56], [98, -60], [106, -46], [104, -26], [90, -14], [74, -20]], { w: [92, -38] }]),
  ...oba(['wzgorze', 'sz', [[9, -18], [26, -24], [52, -28], [70, -26], [82, -14], [88, 10], [80, 34], [56, 50], [30, 56], [12, 46], [8, 20]], { w: [40, 14] }]),
  ...oba(['blaszka-przytwierdzona', 'pk', { S: [[[42, -27], [54, -29], [66, -27]], [4.4, 5, 4.4]] }, { w: [54, -29] }]),
  ...oba(['prazek-krancowy', 'bi', { E: [72, -28, 4.4, 4] }, { w: [72, -29] }]),
  ...oba(['zyla-wzgorzowo-prazkowiowa', 'zyl', { E: [69, -21, 5, 4.6] }, { w: [69, -21] }]),
  ...oba(['splot-naczyniowkowy-komory-bocznej', 'splot', [[22, -31], [30, -40], [40, -42], [46, -36], [42, -28], [32, -26], [24, -26]], { w: [36, -35] }]),
  ...oba(['trzon-sklepienia', 'bi', [[1, -40], [10, -44], [20, -38], [24, -30], [18, -25], [6, -24], [1, -26]], { w: [10, -34] }]),
  ['przegroda-przezroczysta', 'bi', pas([[0, -70], [0, -56], [0, -40]], [4.4, 3.6, 4.4]), { w: [0, -58] }],
  ['komora-trzecia', 'jama', [[-6, -14], [6, -14], [7, 6], [5, 30], [9, 46], [0, 62], [-9, 46], [-5, 30], [-7, 6]], { w: [0, 24] }],
  ...oba(['tkanka-naczyniowkowa-komory-trzeciej', 'miekka', { S: [[[0, -18], [12, -21], [24, -24], [36, -27]], [6.4, 5, 3.4, 2.4]] }, { w: [14, -21], cienkie: 1 }]),
  ...oba(['zyla-wewnetrzna-mozgu', 'zyl', { E: [7, -19, 4.6, 4.2] }, { w: [7, -19] }]),
  ...oba(['splot-naczyniowkowy-komory-trzeciej', 'splot', { E: [4.4, -9, 3.2, 5.6] }, { w: [4.4, -8] }]),
  ...oba(['tasma-wzgorza', 'bi', { E: [10, -13, 3, 3] }, { w: [11, -12] }]),
  ...oba([0, 'pk', [[14, 62], [30, 56], [56, 50], [80, 34], [88, 10], [82, -14], [90, -14], [104, -26], [116, -6], [112, 30], [86, 60], [40, 70], [14, 70]], {}]),
].map(q => { const o = { ...(q[3] || {}) }; if (o.w === undefined) delete o.w; return [q[0] || 0, q[1], q[2], o]; });

export default podklad({
  id: 'komory-strop', nazwa: 'Komory boczne i komora trzecia', poziom: 'przekrój czołowy, w powiększeniu', la: null, str: '334–338', bezOdbicia: 1,
  pole: [-124, -102, 124, 74], malarz: { okno: 4, naczynka: 0.3 },
  pola: P,
});
