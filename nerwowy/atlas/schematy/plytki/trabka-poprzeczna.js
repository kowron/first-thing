// Część chrzęstna trąbki słuchowej w przekroju poprzecznym, w spoczynku i przy łykaniu (z boku od trąbki po prawej). Własny rysunek; kształt chrząstki,
// szczelina i działanie mięśni porównane z opisem w podręczniku (t. V, s. 429–432); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const gron = (x, y) => [[0, 0], [4, 3], [-4, 3], [1, 6]].map(([dx, dy]) => elipsa(x + dx, y + dy, 2.7, 2.4));
export function stan(id, lyk) {
  // blaszka boczna i błoniasta odchodzą w bok i w dół, gdy kurczy się napinacz; dno unosi dźwigacz
  const BOK = lyk ? [[-12, -40], [4, -42], [18, -32], [24, -18]] : [[-12, -40], [2, -42], [11, -35], [13, -24]], K = BOK.at(-1);
  const BLON = lyk ? [K, [32, 2], [28, 26], [10, 38], [-14, 42]] : [K, [11, -6], [8, 16], [2, 38], [-14, 44]];
  const SW = lyk ? [[-5, -31], [6, -29], [18, -10], [22, 6], [17, 24], [3, 31], [-9, 26], [-11, 0], [-10, -20]] : [[-6, -29], [-3, -22], [-4.4, 0], [-4, 20], [-6, 34], [-9, 30], [-8.6, 0], [-10, -24]];
  const DZW = lyk ? elipsa(0, 59, 27, 19, -8) : elipsa(-2, 66, 30, 12, -8);
  return podklad({
    id, nazwa: 'Trąbka słuchowa w poprzek', poziom: lyk ? 'przy łykaniu' : 'w spoczynku', la: 'tuba auditiva', str: '429–432', bezOdbicia: 1, pole: [-52, -58, 62, 92], malarz: { okno: 4, naczynka: 0 },
    pola: [
      [0, 'laczna', [[-42, -50], [8, -56], [48, -42], [56, 6], [50, 62], [20, 86], [-26, 84], [-46, 40]], { kol: '#E6CBBB', miekko: 1.5 }],
      ['miesien-napinacz-podniebienia-miekkiego', 'miesien', pas(lyk ? [[18, -50], [34, -20], [44, 16], [42, 52], [32, 80]] : [[16, -50], [24, -24], [27, 10], [29, 46], [28, 80]], [6, lyk ? 17 : 11, lyk ? 17 : 13, 9, 5]), { wl: 'wzdluz', w: lyk ? [44, 18] : [27, 12] }],
      ['miesien-dzwigacz-podniebienia-miekkiego', 'miesienp', DZW, { w: [6, lyk ? 62 : 67] }],
      ['miesien-trabkowo-gardlowy', 'miesien', pas([[-24, 36], [-30, 58], [-36, 84]], [5, 8, 4]), { wl: 'wzdluz', w: [-31, 60] }],
      [0, 'sluz', [...BOK.slice(0, -1), ...BLON.slice(0, -1), [-20, 36], [-22, 0], [-18, -30]], { kol: '#D9807C' }],
      ...[[-16, -12], [-16, 10], [-15, 28]].flatMap(([x, y]) => gron(x, y)).map(k => [0, 'gruczol', k, { brzeg: null }]),
      ...(lyk ? [[22, -6], [23, 14]] : [[5, -4], [3, 14]]).flatMap(([x, y]) => gron(x, y)).map(k => [0, 'gruczol', k, { brzeg: null }]),
      ['blaszka-bloniasta-trabki-sluchowej', 'powiez', pas(BLON, 3.4), { w: BLON[2] }],
      ['blaszka-przysrodkowa-chrzastki-trabki-sluchowej', 'chrzastka', pas([[-16, 46], [-24, 20], [-26, -6], [-22, -28], [-12, -40]], [5, 10, 13, 13, 11]), { w: [-25, 4] }],
      ['blaszka-boczna-chrzastki-trabki-sluchowej', 'chrzastka', pas(BOK, [11, 9, 7, 4.6]), { w: BOK[2] }],
      [0, 'swiatlo', SW, { gladkosc: .7, brzeg: ['#9B4A50', 1, .5] }],
      ['przewod-bezpieczenstwa', 'swiatlo', elipsa(-4, -29, 4.6, 4.2), { w: [-4, -29], brzeg: ['#9B4A50', 1, .5] }],
      ['szpara-pomocnicza', 0, lyk ? elipsa(5, 8, 13, 18) : elipsa(-6.4, 10, 4, 20), { w: lyk ? [6, 10] : [-6, 12] }],
      ['nerw-miesnia-napinacza-podniebienia-miekkiego', 'nerw', pas([[58, -38], [46, -30], [34, -18]], [2.6, 2, 1.4]), { w: [52, -34], cienkie: 1 }],
    ],
    drogi: {},
  });
}
export default stan('trabka-poprzeczna');
