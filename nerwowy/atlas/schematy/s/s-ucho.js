// Unerwienie ucha – czyj jest który kawałek (t. V, s. 28, 205, 217, 222–223, 229)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import malzowina from '../plytki/malzowina-rzezba.js';
import blona from '../plytki/blona-nerwy.js';
import sciana from '../plytki/sciana-bebenkowa-splot.js';

const nerw = (cel, p, s, w) => [cel, 'nerw', pas(p, s), { w, miekko: .4 }], pole = (cel, k, w) => [cel, 'cz', k, { w }];

export default narzad({
  id: 's-ucho', tytul: 'Unerwienie ucha', la: null, temat: ['nerw-bebenkowy'],
  obok: [
    { p: { ...malzowina, pole: [-70, -92, 78, 106] }, napis: 'małżowina – pola skórne', pola: [
      pole('nerwy-uszne-przednie', [[-40, -34], [-24, -62], [-12, -54], [-18, -26], [-16, 4], [-17, 28], [-32, 33], [-42, 18]], [-30, -36]),
      pole('nerw-potyliczny-mniejszy', [[-8, -83], [34, -79], [55, -52], [42, -40], [22, -56], [-10, -60]], [22, -72]),
      pole('nerw-uszny-wielki', [[57, -34], [59, 2], [46, 34], [14, 68], [-6, 90], [-22, 82], [-28, 58], [-6, 44], [24, 28], [36, 2], [40, -34]], [24, 52]),
      pole('galaz-uszna-nerwu-blednego', [[-19, -2], [16, -5], [23, 6], [19, 21], [6, 28], [-18, 22]], [8, 6]),
      nerw('nerwy-uszne-przednie', [[-68, -20], [-54, -24], [-38, -20]], [5, 4, 2.4], [-58, -23]),
      nerw('nerw-uszny-wielki', [[8, 106], [4, 94], [2, 78]], [7, 5.6, 3.4], [5, 98]),
      nerw('nerw-potyliczny-mniejszy', [[72, -88], [58, -76], [42, -68]], [5, 4, 2.4], [64, -81]),
      nerw('nerw-uszny-tylny', [[76, 34], [68, 14], [60, -8]], [5, 3.6, 2.2], [70, 19]),
      nerw('galaz-uszna-nerwu-blednego', [[-4, 16], [8, 10], [14, 2]], [2.6, 2, 1.4], [6, 11]),
    ] },
    { p: blona, napis: 'błona bębenkowa', pola: [
      pole('galaz-blony-bebenkowej', [[1, -36], [-22, -30], [-34, -6], [-34, 14], [-18, 34], [0, 30], [-2, 0]], [-22, -6]),
      pole('galaz-uszna-nerwu-blednego', [[2, 2], [36, 0], [32, 28], [16, 40], [-4, 42], [0, 22]], [20, 24]),
      pole('nerw-przewodu-sluchowego-zewnetrznego', pas([[-42, 16], [-47, -10], [-34, -38], [-8, -50], [22, -46]], 11), [-38, -36]),
    ] },
    { p: sciana, napis: 'za błoną: wzgórek i splot' },
  ],
  siatka: 2,
  karty: {
    'nerw-potyliczny-mniejszy': { opis: 'Górna część małżowiny, głównie od strony głowy.', zrodlo: 't. V, s. 28, 398' },
    'nerw-uszny-wielki': { opis: 'Płatek i dolna część małżowiny, także od strony głowy.', zrodlo: 't. V, s. 28, 398' },
  },
});
