// Przysadka w siodle tureckim – kto leży dookoła (t. IV, s. 265, 405, 457; t. V, s. 174–176, 179, 185; t. V (dawne wydanie), s. 60–62)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/siodlo-tureckie.js';

export default przekroj({
  id: 's-przysadka-sasiedztwo', tytul: 'Przysadka i sąsiedzi', la: 'hypophysis', temat: ['przysadka'],
  podklad,
  dodaj: [['pasmo-wzrokowe', 34, -42]],
});
