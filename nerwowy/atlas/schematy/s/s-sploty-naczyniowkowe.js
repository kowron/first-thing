// Sploty naczyniówkowe: w których komorach, z czego zbudowane i czym unaczynione (t. IV, s. 271, 335). Przebieg orientacyjny.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import mozg from '../plytki/mozgowie-posrodkowe.js';
import splot from '../plytki/splot-z-bliska.js';

export default przekroj({
  id: 's-sploty-naczyniowkowe', tytul: 'Sploty naczyniówkowe', la: 'plexus choroidei', temat: ['sploty-naczyniowkowe'],
  siatka: 2,
  obok: [
    { p: mozg, skala: 1.3, napis: 'przekrój pośrodkowy', pola: [
      ['splot-naczyniowkowy-komory-bocznej', 'splot', pas([[9, -20], [24, -30], [44, -27], [51, -12], [44, 4], [30, 14], [17, 21]], [3, 4, 4.4, 4.4, 4, 3.6, 3]), { w: [50, -14], cienkie: 1, n: 'splot naczyniówkowy|komory bocznej' }],
      ['splot-naczyniowkowy-komory-trzeciej', 'splot', pas([[6, -15], [14, -18], [25, -16], [34, -12]], [2.6, 3.4, 3.4, 2.4]), { w: [18, -17], cienkie: 1, n: 'splot naczyniówkowy|komory trzeciej' }],
      ['splot-naczyniowkowy-komory-czwartej', 'splot', pas([[52, 33], [59, 36], [64, 43]], [3, 4.4, 3]), { w: [60, 37], cienkie: 1, n: 'splot naczyniówkowy|komory czwartej' }],
      ['tetnica-naczyniowkowa-przednia', 'tet', pas([[2, 16], [8, 24], [17, 21]], [2.6, 2.2, 1.8]), { w: [8, 23], cienkie: 1 }],
      ['galezie-naczyniowkowe-tylne', 'tet', pas([[36, 16], [46, 10], [50, -2], [44, -10], [33, -12]], [2.6, 2.2, 1.8, 1.6, 1.4]), { w: [48, 6], cienkie: 1 }],
      [0, 'tet', pas([[60, 72], [68, 58], [65, 46]], [2.4, 2, 1.6]), { cienkie: 1 }],
    ] },
    { p: splot, skala: 1.3, napis: 'kosmki w powiększeniu', pola: [['blaszka-naczyniowkowo-nablonkowa', 0, elipsa(-27, -17, 6, 6), { w: [-27, -17], n: 'blaszka|naczyniówkowo-nabłonkowa' }]] },
  ],
});
