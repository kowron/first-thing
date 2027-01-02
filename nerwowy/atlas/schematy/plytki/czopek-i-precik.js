// Czopek i pręcik w powiększeniu, każdy ze swoją drogą dalej: człon zewnętrzny (stos krążków), człon wewnętrzny, jądro, zakończenie,
// komórka dwubiegunowa i zwojowa; pręciki zbiegają się po kilka na jedną komórkę, czopek w dołku łączy się pojedynczo.
// Budowa porównana z opisem w podręczniku (t. V, s. 530–534); obraz własny: malarz/pojecia.py, proporcje poglądowe.
import { podklad, elipsa } from '../rdzen/klocki.js';
import W from './wolumen/fotoreceptory.js';

export default podklad({ ...W, nazwa: 'Czopek i pręcik', poziom: 'pod mikroskopem', la: 'cellulae opticae', str: 't. V, s. 530–534', pola: [
  ...[-62, -42, -22].flatMap(x => [
    ['czlon-zewnetrzny-fotoreceptora', 0, [[x - 6, -96], [x + 6, -96], [x + 6, -44], [x - 6, -44]], { w: [x, -78] }],
    ['czlon-wewnetrzny-fotoreceptora', 0, [[x - 6, -39], [x + 6, -39], [x + 6.4, -3], [x - 6.4, -3]], { w: [x, -20] }],
  ]),
  ['preciki', 0, [[-69, -98], [-15, -98], [-15, -2], [-69, -2]], { w: [-42, -52] }],
  ['komorki-dwubiegunowe-siatkowki', 0, elipsa(-40, 80, 7, 9), { w: [-40, 80] }],
  ['czopki', 0, [[27, -75], [33, -75], [38, -45], [43, -22], [37, -4], [23, -4], [17, -22], [22, -45]], { w: [30, -56] }],
  ['czlon-wewnetrzny-fotoreceptora', 0, [[23, -40], [37, -40], [43, -22], [37, -4], [23, -4], [17, -22]], { w: [30, -22] }],
  ['komorki-wzrokowo-zwojowe', 0, elipsa(31, 109, 10.6, 9), { w: [31, 109] }],
] });
