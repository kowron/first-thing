// Pochewki nerwów węchowych w powiększeniu: jama podpajęczynówkowa schodzi wzdłuż włókien przez blaszkę sitową do błony śluzowej nosa.
// Przebieg porównany z opisem w podręczniku (t. IV, s. 447, 467); kształt z wiedzy ogólnej, ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

const X = [-30, 0, 30];
export default podklad({
  id: 'pochewka-nerwu', nazwa: 'Pochewki nerwów węchowych', poziom: 'blaszka sitowa w przekroju', la: 'lamina cribrosa', str: '447, 467', bezOdbicia: 1,
  pole: [-56, -54, 56, 56], malarz: { okno: 3, naczynka: 0.4 },
  pola: [
    [0, 'sz', [[-54, -52], [54, -52], [54, -34], [-54, -34]]],
    [0, 'opona', pas([[-54, -32], [0, -33], [54, -32]], [4, 4, 4])],
    ['jama-podpajeczynowkowa', 'plyn', [[-54, -30], [54, -30], [54, -14], [-54, -14]], { w: [-44, -22] }],
    [0, 'sluz', [[-54, 22], [-20, 18], [14, 23], [54, 20], [54, 54], [-54, 54]]],
    [0, 'kosc', [[-54, -14], [54, -14], [54, 6], [-54, 6]]],
    ...X.flatMap(x => [
      [0, 'plyn', pas([[x, -20], [x, -8], [x, 8], [x + 2, 20]], [15, 12, 11, 8])],
      [0, 'opona', pas([[x - 8, -16], [x - 6, -6], [x - 5.4, 8], [x - 2, 22]], [2.2, 2, 2, 1.4])],
      [0, 'opona', pas([[x + 8, -16], [x + 6, -6], [x + 5.8, 8], [x + 6, 22]], [2.2, 2, 2, 1.4])],
      [x === 0 ? 'nerwy-wechowe' : 0, 'nerw', pas([[x, -42], [x, -20], [x, -4], [x + 1, 14], [x + 3, 28], [x, 42]], [3.6, 4.4, 4.8, 4.6, 3.6, 1.6]), { w: [2, 30], wl: 'wzdluz' }],
      [0, 'nerw', pas([[x + 3, 24], [x + 11, 32], [x + 12, 42]], [2, 1.6, 1])],
      [0, 'nerw', pas([[x + 2, 20], [x - 8, 30], [x - 10, 44]], [2, 1.5, 1])],
    ]),
  ],
});
