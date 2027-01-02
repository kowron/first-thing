// Piramida kości skroniowej od tyłu: otwór słuchowy wewnętrzny, dół podłukowy, szczelina wodociągu. Źródło i zasady: _piramida.js.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import W from './wolumen/piramida-tyl.js';
import { OTW, odlew, podpisz } from './_piramida.js';
export default podklad(podpisz(W, { id: 'piramida-od-tylu', nazwa: 'Piramida', poziom: 'od tyłu', la: 'pars petrosa', pola: [
  ...odlew(14, 32, 1.9), [0, 'szkliste', pas([[10, 38], [6, 46], [-4, 50]], [2.4, 2, 2.4]), { kol: '#B7A0CE', kryc: .5 }], ['worek-srodchlonki', 'opona', [[-30, 44], [-12, 45], [-3, 50], [-8, 60], [-26, 64], [-36, 56]], { w: [-22, 54], kol: '#C8B6D6', kryc: .55, miekko: 1.2 }], ['wodociag-przedsionka', 0, pas([[10, 38], [6, 46], [-4, 50]], 5), { w: [5, 46] }],
  [0, 'kosc', elipsa(51, 34, 10.5, 12), { kol: '#D9C6A2', brzeg: null, miekko: 3 }], ['otwor-sluchowy-wewnetrzny', 'jama', elipsa(50, 34, 7, 8.4), { ...OTW, w: [51, 35] }], ['dol-podlukowy', 'jama', elipsa(31, 17, 4.6, 2.2, 14), { ...OTW, kol: '#7D6048', miekko: 1, w: [31, 17] }], ['otwor-zewnetrzny-wodociagu-przedsionka', 'jama', [[-8, 47], [0, 47.5], [4, 51], [-1, 53], [-8, 51]], { ...OTW, w: [-3, 50] }],
] }));
