// Tętniczka wchodząca w korę w powiększeniu: pajęczynówka, jama podpajęczynówkowa z beleczkami, opona miękka, błona graniczna gleju,
// przestrzeń okołonaczyniowa dokoła naczynia, kończąca się przed naczyniami włosowatymi.
// Układ warstw porównany z opisem w podręczniku (t. IV, s. 447, 461); szerokości przesadzone dla czytelności, ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

export default podklad({
  id: 'przestrzen-okolonaczyniowa', nazwa: 'Naczynie wchodzące w korę', poziom: 'powierzchnia kory w powiększeniu', la: 'spatium perivasculare', str: '447, 461', bezOdbicia: 1,
  pole: [-72, -62, 72, 72], malarz: { okno: 3, naczynka: 0 },
  pola: [
    ['jama-podpajeczynowkowa', 'plyn', [[-70, -46], [70, -46], [70, -16], [-70, -16]], { w: [-44, -30] }],
    ['pajeczynowka', 'opona', pas([[-70, -51], [-30, -49], [10, -52], [42, -49], [70, -51]], [10, 9, 10, 9, 10]), { w: [44, -50] }],
    ...[[-56, -44, -50, -18], [-30, -45, -38, -18], [-18, -46, -16, -18], [30, -44, 24, -18], [46, -46, 54, -18]].map(([x, y, u, v], i) => [i === 4 ? 'beleczki-pajeczynowki' : 0, 'opona', pas([[x, y], [(x + u) / 2 + 4, (y + v) / 2], [u, v]], [3, 1.8, 3]), { w: [52, -32] }]),
    ['kora-mozgu', 'sz', [[-70, -4], [-20, -4], [-14, 4], [-12, 30], [-10, 40], [10, 40], [12, 30], [14, 4], [20, -4], [70, -4], [70, 70], [-70, 70]], { w: [-44, 36] }],
    ['blona-graniczna-gleju', 'ws', pas([[-70, -6], [-36, -6], [-17, -4], [-14, 6], [-12.5, 28], [-9, 42], [0, 47], [9, 42], [12.5, 28], [14, 6], [17, -4], [36, -6], [70, -6]], [4, 4, 4, 3.4, 3, 2.6, 2.4, 2.6, 3, 3.4, 4, 4, 4]), { w: [-34, -6] }],
    ['przestrzenie-okolonaczyniowe', 'plyn', [[-16, -12], [16, -12], [12.6, 6], [11, 28], [7, 40], [-7, 40], [-11, 28], [-12.6, 6]], { w: [9, 14] }],
    ['opona-miekka', 'opona', pas([[-70, -12], [-40, -13], [-16, -12]], [7, 7, 6]), { w: [-48, -12] }],
    [0, 'opona', pas([[16, -12], [40, -13], [70, -12]], [6, 7, 7])],
    [0, 'opona', pas([[-15, -12], [-9, -4], [-8, 10], [-7, 26], [-5, 36]], [4, 3, 2.4, 2, 1.4])], [0, 'opona', pas([[15, -12], [9, -4], [8, 10], [7, 26], [5, 36]], [4, 3, 2.4, 2, 1.4])],
    [0, 'tet', pas([[-36, -28], [-12, -30], [0, -24], [0, -8], [0, 14], [0, 32], [0, 42]], [13, 12, 12, 10, 9, 8, 6])],
    [0, 'jama', pas([[-30, -28], [-12, -29], [-1, -23], [0, -6], [0, 16], [0, 36]], [4.4, 4.4, 4.4, 3.4, 3, 2])],
    ...[[[0, 40], [-7, 50], [-20, 54], [-28, 66]], [[0, 40], [4, 54], [-2, 68]], [[0, 40], [10, 50], [24, 54], [34, 64]], [[-20, 54], [-34, 50], [-48, 56]], [[24, 54], [40, 46], [52, 50]]].map(k => [0, 'tet', pas(k, k.map((_, i) => 2.6 - i * .4)), { cienkie: 1 }]),
  ],
});
