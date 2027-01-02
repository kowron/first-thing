// Czucie przepony, opłucnej, osierdzia i otrzewnej: przepona od góry (mostek na dole, strona prawa po lewej). Nerw przeponowy w środku,
// nerwy międzyżebrowe na obwodzie (t. V, s. 32–34, 94, 235). Przebieg nitek i pola orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import przepona from '../plytki/przepona-gora.js';

const nitka = (pkt, gr = 2.2) => pas(pkt, pkt.map(() => gr));
const nerw = (cel, linie, w, gr) => [cel, 'nerw', linie.map(p => nitka(p, gr)), { w, cienkie: 1 }];
const P = [-24, -20], Lw = [46, -6];                         // miejsca wejścia nerwów przeponowych: prawego i lewego

export default narzad({
  id: 's-przepona-oplucna-otrzewna', tytul: 'Czucie przepony i błon', la: 'diaphragma', temat: ['nerw-przeponowy'],
  podklad: przepona,
  pola: [
    ['galezie-oplucnowe-nerwow-miedzyzebrowych', 'n3', [[[-86, -44], [-97, -6], [-94, 34], [-80, 62]], [[76, -44], [93, -10], [95, 30], [86, 62]]].map(p => pas(p, p.map(() => 10))), { w: [-92, 34] }],
    ['galezie-otrzewnowe', 'n2', [[[-72, 70], [-50, 64], [-30, 50], [-14, 40]], [[78, 72], [58, 66], [32, 50], [14, 40]]].map(p => pas(p, p.map(() => 7))), { w: [-52, 62] }],
    [0, 'laczna', [[-14, -14], [6, -22], [32, -14], [46, 8], [42, 30], [22, 38], [-2, 30], [-16, 10]], { brzeg: ['#8a6b50', 1.2, .8] }],
    ['galezie-oplucnowe', 'ws', [elipsa(-58, -30, 17, 13), elipsa(58, -32, 15, 12)], { w: [-60, -32] }],
    nerw('galezie-przeponowo-brzuszne', [[P, [-44, -8]], [Lw, [62, -2]]], [-42, -9], 3.4),
    nerw('galaz-przednia-przeponowo-brzuszna', [[[-44, -8], [-52, 14], [-48, 44]], [[62, -2], [68, 20], [62, 46]]], [-50, 24], 2.4),
    nerw('galaz-boczna-przeponowo-brzuszna', [[[-44, -8], [-66, -2], [-84, 12]], [[62, -2], [76, -6], [86, 8]]], [-74, 3], 2.4),
    nerw('galaz-tylna-przeponowo-brzuszna', [[[-44, -8], [-48, -28], [-38, -46]], [[62, -2], [56, -24], [40, -40]]], [-45, -40], 2.4),
    nerw('galezie-osierdziowe-nerwu-przeponowego', [[P, [-12, -8], [-4, 8]], [Lw, [36, 6], [28, 18]]], [-6, 3], 1.8),
    nerw('galezie-srodpiersiowe', [[P, [-18, -36], [-8, -42]]], [-12, -41], 1.8),
    nerw('nerwy-miedzyzebrowe', [[[-103, -20], [-86, -14], [-76, -6]], [[-102, 18], [-86, 24], [-74, 32]], [[-90, 62], [-76, 52], [-66, 50]], [[104, -16], [88, -20], [78, -16]], [[104, 22], [90, 24], [78, 34]], [[94, 60], [80, 52], [72, 52]]], [-84, 26], 3),
    nerw('nerw-podzebrowy', [[[-78, -62], [-70, -50], [-60, -46]]], [-72, -53], 3),
    nerw('nerw-bledny', [[[10, -52], [6, -36], [8, -24]]], [7, -44], 3.4),
    nerw('galezie-osierdziowe-nerwu-blednego', [[[8, -30], [16, -18], [18, -4]]], [17, -12], 1.8),
    nerw('splot-przeponowy', [[[-30, -18], [-22, -10], [-16, -20], [-26, -26], [-32, -12]], [[40, -4], [48, 2], [54, -10], [44, -12]]], [-31, -13], 1.4),
    nerw('nerw-przeponowy', [[[-30, -44], P], [[52, -34], Lw]], [-28, -34], 4.6),
  ],
});
