// Spojówka – trzy części i worek między nimi (t. V, s. 558–563, 566)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import powieka from '../plytki/powieka.js';
import mikro from '../plytki/spojowka-mikro.js';

const POW = [pas([[63, -79], [48, -70], [38, -56], [30, -40], [24, -22], [20, -8]], 4.6), pas([[58, 68], [42, 55], [32, 39], [24, 23], [19, 10]], 4.6)];
const SKLG = pas([[61, -78], [67, -79], [71, -74], [68, -67]], 5.4), SKLD = pas([[56, 67], [63, 69], [67, 64], [62, 60]], 5.4);
const GAL = [pas([[68, -67], [62, -59], [54, -49]], 4.2), pas([[62, 60], [58, 55], [54, 47]], 4.2)];

export default narzad({
  id: 's-spojowka', tytul: 'Spojówka', la: 'conjunctiva', temat: ['spojowka'],
  obok: [{
    p: { ...powieka, pole: [-30, -122, 112, 96] }, napis: 'worek narysowany szerzej niż w oku', pola: [
      ['worek-spojowkowy', 'ciecz', pas([[62, -72], [46, -57], [33, -37], [25, -16], [22, 0], [25, 17], [33, 36], [46, 54], [60, 63]], [5, 7, 7, 6, 3, 6, 7, 7, 5]), { w: [28, -26], kol: '#D5E5E8', brzeg: null }],
      ['spojowka-powiek', 'sluz', POW, { kol: '#C9505E', w: [34, -48] }],
      ['sklepienie-spojowki-gorne', 'sluz', SKLG, { kol: '#E27F86', w: [70, -76] }], ['sklepienie-spojowki-dolne', 'sluz', SKLD, { kol: '#E27F86', w: [66, 67] }],
      ['spojowka-galki-ocznej', 'sluz', GAL, { kol: '#F1AFAC', w: [61, -58] }],
      ['rabek-spojowki', 'sluz', [elipsa(54, -48, 3.6, 3.6), elipsa(54, 46, 3.6, 3.6)], { kol: '#F6CBC3', w: [54, -48] }],
      ['gruczol-lzowy', 'gruczol', [elipsa(84, -96, 9, 6), elipsa(94, -92, 7, 5.5), elipsa(78, -101, 6, 4.5), elipsa(95, -101, 6, 4.5)], { w: [92, -97] }],
      ['przewodziki-odprowadzajace-gruczolu-lzowego', 'przewod', [pas([[80, -94], [72, -87], [66, -80]], 1.8), pas([[90, -88], [80, -80], [70, -76]], 1.8)], { w: [77, -85] }],
      ['gruczoly-lzowe-dodatkowe', 'gruczol', [elipsa(58, -86, 3.6, 3), elipsa(52, -81, 3, 2.6), elipsa(36, -63, 3.2, 2.8), elipsa(58, 76, 3.4, 2.8)], { w: [55, -84] }],
    ],
  }, { p: mikro, napis: 'w powiększeniu', skala: .85 }],
  grupy: { 'sklepienie-spojowki': ['sklepienie-spojowki-gorne', 'sklepienie-spojowki-dolne'], spojowka: ['spojowka-powiek', 'sklepienie-spojowki-gorne', 'sklepienie-spojowki-dolne', 'spojowka-galki-ocznej'] },
});
