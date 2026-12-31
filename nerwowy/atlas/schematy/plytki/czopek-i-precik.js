// Czopek i pręcik w powiększeniu, każdy ze swoją drogą dalej: człon zewnętrzny (stos krążków), człon wewnętrzny, jądro, zakończenie,
// komórka dwubiegunowa i zwojowa; pręciki zbiegają się po kilka na jedną komórkę, czopek w dołku łączy się pojedynczo.
// Budowa porównana z opisem w podręczniku (t. V, s. 530–534); proporcje poglądowe, ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const kol = { rz: '#C88FA2', cz: '#A86E94' };
const krazki = (cel, x, y0, y1, w) => Array.from({ length: Math.floor((y1 - y0) / 3.6) }, (_, i) => { const y = y0 + 2 + i * 3.6, s = w(y); return [0, 'm-nablonek', pas([[x - s, y], [x + s, y]], [1.4, 1.4]), { kol: '#7D4E6E', cienkie: 1 }]; });
const precik = x => [
  ['czlon-zewnetrzny-fotoreceptora', 'sluz', [[x - 6, -96], [x + 6, -96], [x + 6, -44], [x - 6, -44]], { w: [x, -72], brzeg: ['#8C5F6C', .8, .6] }],
  ...krazki(0, x, -95, -46, () => 5),
  [0, 'wlokno', pas([[x, -45], [x, -38]], [1.8, 1.8])],
  ['czlon-wewnetrzny-fotoreceptora', 'gruczol', [[x - 5.6, -38], [x + 5.6, -38], [x + 7, -16], [x + 4, -4], [x - 4, -4], [x - 7, -16]], { w: [x, -20], brzeg: ['#8C5F6C', .8, .6] }],
  [0, 'wlokno', pas([[x, -5], [x, 16]], [1.8, 1.8])],
  [0, 'm-komorka', elipsa(x, 22, 6, 8), { kol: '#B98AAE', jadro: '#5D3F63', peczki: .5 }],
  [0, 'wlokno', pas([[x, 29], [x + 1, 46]], [1.8, 1.8])],
  [0, 'gruczol', elipsa(x + 1, 50, 5, 5.4), { brzeg: ['#8C5F6C', .8, .6] }],
];

export default podklad({
  id: 'czopek-i-precik', nazwa: 'Czopek i pręcik', poziom: 'pod mikroskopem', la: 'cellulae opticae', str: 't. V, s. 530–534', bezOdbicia: 1,
  pole: [-90, -108, 80, 128], malarz: { okno: 3, naczynka: 0 },
  pola: [
    [0, 'plyn', [[-88, -106], [78, -106], [78, 126], [-88, 126]], { kol: '#F2E5E3' }],
    ...precik(-62), ...precik(-42), ...precik(-22),
    ['preciki', 0, [[-72, -96], [-52, -96], [-52, -4], [-72, -4]], { w: [-62, -52] }],
    [0, 'wlokno', pas([[-61, 55], [-44, 66], [-40, 74]], [1.6, 1.8, 2])], [0, 'wlokno', pas([[-41, 55], [-40, 74]], [1.8, 2])], [0, 'wlokno', pas([[-21, 55], [-38, 66], [-40, 74]], [1.6, 1.8, 2])],
    ['komorki-dwubiegunowe-siatkowki', 'm-komorka', elipsa(-40, 80, 7, 9), { w: [-40, 80], kol: '#C99BB0', jadro: '#6E4A78' }],
    [0, 'wlokno', pas([[-40, 88], [-36, 98], [-24, 104]], [2, 2, 2])],
    // czopek
    [0, 'sluz', [[26, -72], [34, -72], [38, -44], [22, -44]], { brzeg: ['#7D4E5C', .8, .6] }],
    ...krazki(0, 30, -71, -46, y => 3 + 4 * (y + 72) / 28),
    ['czopki', 0, [[22, -70], [38, -70], [40, -4], [20, -4]], { w: [30, -54] }],
    [0, 'wlokno', pas([[30, -45], [30, -40]], [2.4, 2.4])],
    ['czlon-wewnetrzny-fotoreceptora', 'gruczol', [[22, -40], [38, -40], [43, -22], [37, -4], [23, -4], [17, -22]], { w: [30, -22], brzeg: ['#7D4E5C', .8, .6] }],
    [0, 'm-komorka', elipsa(30, 8, 8, 10), { kol: '#A86E94', jadro: '#4E3058', peczki: .6 }],
    [0, 'wlokno', pas([[30, 17], [30, 44]], [2.4, 2.4])],
    [0, 'gruczol', [[22, 44], [38, 44], [44, 55], [16, 55]], { brzeg: ['#7D4E5C', .8, .6] }],
    [0, 'wlokno', pas([[30, 55], [30, 74]], [2.4, 2.4])],
    [0, 'm-komorka', elipsa(30, 80, 7, 9), { kol: '#C99BB0', jadro: '#6E4A78' }],
    [0, 'wlokno', pas([[30, 88], [30, 104]], [2.4, 2.4])],
    ['komorki-wzrokowo-zwojowe', 'm-komorka', [[20, 108], [26, 101], [36, 101], [42, 108], [36, 118], [26, 118]], { w: [31, 109], kol: '#CDA0A8', jadro: '#6E4A78' }],
    [0, 'm-komorka', [[-34, 104], [-28, 98], [-18, 98], [-12, 104], [-18, 114], [-28, 114]], { kol: '#CDA0A8', jadro: '#6E4A78' }],
    [0, 'wlokno', pas([[36, 116], [44, 122], [74, 122]], [2.4, 2, 1.8])], [0, 'wlokno', pas([[-16, 112], [-6, 122], [30, 123]], [2, 1.8, 1.6])],
  ],
});
