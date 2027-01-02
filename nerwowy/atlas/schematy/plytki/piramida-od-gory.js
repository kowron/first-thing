// Piramida kości skroniowej od góry i przodu: wyniosłość łukowata i pokrywka jamy bębenkowej. Źródło i zasady: _piramida.js.
import { elipsa, podklad } from '../rdzen/klocki.js';
import W from './wolumen/piramida-gora.js';
import { odlew, podpisz } from './_piramida.js';
export default podklad(podpisz(W, { id: 'piramida-od-gory', nazwa: 'Piramida', poziom: 'od góry, przód u góry', la: 'pars petrosa', pola: [
  [0, 'kosc', elipsa(-13, 29, 17, 9, 32), { kol: '#F3E7CC', brzeg: null, miekko: 5, wys: 2.4 }], ...odlew(-20, 28, 1.7, -1, -.5), ['wynioslosc-lukowata', 0, elipsa(-13, 29, 17, 9, 32), { w: [-6, 32] }], ['pokrywka-jamy-bebenkowej', 0, [[-6, 8], [10, -4], [26, 2], [24, 20], [10, 24], [-2, 18]], { w: [13, 9] }],
] }));
