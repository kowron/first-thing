// Mózgowie przecięte pośrodku. Zdjęcie i pola: wolumen mózgowia (malarz/posrodkowy.py); drzewo życia domalowane.
import { podklad, drzewkoZycia, elipsa } from '../rdzen/klocki.js';
import W from './wolumen/mozgowie-posrodkowe.js';
const OBR = [[52, 24], [51, 9], [60, -3], [74, -11], [89, -2], [98, 6], [101, 21], [95, 30], [97, 45], [89, 56], [74, 53], [62, 45], [58, 36]], PNIE = [[[62, 27], [56, 18], [56, 10]], [[64, 26], [66, 12], [70, -2]], [[66, 26], [76, 12], [84, 2]], [[66, 27], [82, 18], [95, 14]], [[67, 29], [84, 28], [92, 27]], [[66, 31], [82, 38], [91, 44]], [[64, 32], [74, 42], [82, 50]], [[62, 32], [66, 40], [69, 47]]];
export default podklad({
  ...W, id: 'mozgowie-posrodkowe-drzewo', zdjecie: { ...W.zdjecie, z: W.id }, nazwa: 'Mózgowie', poziom: 'przekrój pośrodkowy', la: 'encephalon', str: '29–33, 295–300',
  pola: [...W.pola.filter(q => !['kora-mozdzku', 'jadro-prazka-krancowego', 'cialo-migdalowate', 'pole-przedwzrokowe', 'robak-mozdzku'].includes(q.cel)), ['robak-mozdzku', 0, OBR, { w: [84, 20] }],
    ['przysadka', 'gruczol', elipsa(4, 27, 5, 3.4), { w: [4, 27], peczki: .3, kol: '#C68A78' }], ['komora-czwarta', 0, [[49, 14], [56, 28], [60, 36], [58, 46], [54, 36]], { w: [55, 31] }], ['wodociag-mozgu', 0, elipsa(40, 6, 4, 2.4, 50), { w: [42, 5] }]],
  wierzch: [['mozdzek', OBR, { galezie: drzewkoZycia(PNIE, OBR, { gr: 1.7, co: 4.6, dl: 12, odstep: 3.4 }), kora: 1.9 }]],
});
