// Lewa kość skroniowa z naszej postaci (BodyParts3D, CC BY 4.0) z trzech stron; otwory i wyniosłości, których siatka nie ma, domalowane, a pod powierzchnią prześwituje odlew błędnika.
// Które części błędnika zaznaczają się na której powierzchni – sprawdzone z opisem (t. V, s. 439–441, 446–448); dokładne miejsca i wielkość odlewu z wiedzy ogólnej.
import { elipsa, pas } from '../rdzen/klocki.js';
import { r1 } from '../rdzen/komorki.js';
const CB = { kol: '#B7A0CE', kryc: .62, miekko: 1.1, brzeg: null, obwod: ['#6E5A8E', 1.6, .6], relief: .3 };
/** odlew błędnika kostnego: środek przedsionka, k – wielkość, z – zwrot (1: ślimak w prawo) */
export function odlew(x, y, k, z = 1, obr = 0) {
  const c = Math.cos(obr), s = Math.sin(obr), P = L => L.map(([a, b]) => [r1(x + z * k * (a * c - b * s)), r1(y + k * (a * s + b * c))]), petla = (a, b, ra, rb, od, dd) => Array.from({ length: 17 }, (_, i) => { const u = (od + (dd - od) * i / 16) / 57.3; return [a + ra * Math.cos(u), b + rb * Math.sin(u)]; });
  const SL = Array.from({ length: 46 }, (_, i) => { const u = i / 45 * 5.1 * 3.14, r = 8.2 - i / 45 * 6.4; return [11 + r * Math.cos(2.7 + u), 2 + r * .92 * Math.sin(2.7 + u)]; });
  return [['slimak', 'szkliste', pas(P(SL), [3.4 * k, 1.2 * k]), { ...CB, w: P([[11, 2]])[0] }], ['kanal-polkolisty-przedni', 'szkliste', pas(P(petla(-5, -7, 6.4, 7, 70, -230)), 2 * k), { ...CB, w: P([[-5, -14]])[0] }], [0, 'szkliste', pas(P(petla(-11, 1, 6.6, 6.2, -20, -320)), 2 * k), CB], ['kanal-polkolisty-boczny', 'szkliste', pas(P(petla(-8, -1, 6, 3.4, -20, 230)), 2 * k), { ...CB, w: P([[-8, 2.4]])[0] }], ['blednik-kostny', 'szkliste', elipsa(...P([[0, 0]])[0], 4.6 * k, 5 * k), { ...CB, w: P([[0, 0]])[0] }]];
}
export const podpisz = (W, o) => ({ ...W, zdjecie: { ...W.zdjecie, z: W.id }, str: 't. V, s. 439–448', ...o });
export const OTW = { kol: '#4A322C', brzeg: ['#7D6244', .9, .6], miekko: .5 };
