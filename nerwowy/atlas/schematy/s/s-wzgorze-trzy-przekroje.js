// Wzgórze w trzech przekrojach czołowych – przód, środek, tył (t. IV, s. 275–280)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import miedzymozgowieGuz from '../plytki/miedzymozgowie-guz.js';
import miedzymozgowieWzgorze from '../plytki/miedzymozgowie-wzgorze.js';
import miedzymozgowieTyl from '../plytki/miedzymozgowie-tyl.js';

export default przekroj({
  id: 's-wzgorze-trzy-przekroje', tytul: 'Wzgórze w trzech przekrojach', la: null, temat: ['jadro-przysrodkowe-wzgorza'],
  siatka: 2,
  obok: [{ p: miedzymozgowieGuz, napis: 'przekrój czołowy przez guz popielaty', pola: [['jadro-przednio-brzuszne', 0, elipsa(14, -42, 7, 5), { w: [14, -42] }]] }, { p: miedzymozgowieWzgorze, napis: 'przekrój czołowy przez środek wzgórza', pola: [['jadro-siatkowate-wzgorza', 0, elipsa(57, -34, 3.5, 17), { w: [57, -34] }]] }, { p: miedzymozgowieTyl, napis: 'przekrój czołowy przez tylną część wzgórza', pola: [['jadro-poduszki-przysrodkowe', 0, elipsa(24, -42, 9, 10), { w: [24, -42] }], ['jadro-poduszki-boczne', 0, elipsa(48, -44, 8, 10), { w: [48, -44] }]] }],
});
