// Język – które pole komu podlega: czucie, smak, ruch (t. V, s. 202, 210, 217, 226, 241)
import { narzad, elipsa } from '../rdzen/klocki.js';
import podklad from '../plytki/jezyk.js';

export default narzad({
  rodzina: 'mapa-skory', id: 's-jezyk', tytul: 'Język – czucie, smak i ruch', la: 'lingua', temat: ['narzad-smaku'], podklad,
  pola: [
    ['nerw-jezykowy', 'n1', [[0, -12], [-18, -20], [-36, -30], [-64, -34], [-66, 40], [-30, 90], [0, 92]], { n: 'n. językowy – czucie z przodu', gladkosc: .5, w: [-34, 24] }],
    ['struna-bebenkowa', 'n8', [[0, -12], [18, -20], [36, -30], [64, -34], [66, 40], [30, 90], [0, 92]], { n: 'struna bębenkowa – smak z przodu', gladkosc: .5, w: [34, 24] }],
    ['galezie-jezykowe-nerwu-jezykowo-gardlowego', 'n3', [[0, -13], [18, -21], [36, -31], [50, -34], [40, -52], [24, -54], [0, -48], [-24, -54], [-40, -52], [-50, -34], [-36, -31], [-18, -21]], { n: 'n. językowo-gardłowy – czucie i smak z tyłu', gladkosc: .5, w: [-22, -40] }],
    ['nerw-krtaniowy-gorny', 'n5', [[0, -49], [22, -55], [38, -53], [34, -66], [-34, -66], [-38, -53], [-22, -55]], { n: 'n. krtaniowy górny – przy nagłośni', gladkosc: .5, w: [16, -56] }],
    ['galezie-jezykowe-nerwu-podjezykowego', 'ru', elipsa(0, 34, 9, 22), { n: 'n. podjęzykowy – ruch, wszystkie mięśnie', w: [0, 50] }],
  ],
  bez: { 'brodawki-nitkowate': 'są na całym grzbiecie języka, więc zasłaniałyby pola' },
  karty: {
    'nerw-jezykowy': { opis: 'Dotyk, ból i ciepło z przednich dwóch trzecich języka.' },
    'struna-bebenkowa': { opis: 'Smak z tych samych przednich dwóch trzecich. Jej włókna dołączają do nerwu językowego.' },
    'galezie-jezykowe-nerwu-jezykowo-gardlowego': { opis: 'Tylna jedna trzecia razem z brodawkami okolonymi: jeden nerw niesie stąd i czucie, i smak.' },
  },
});
