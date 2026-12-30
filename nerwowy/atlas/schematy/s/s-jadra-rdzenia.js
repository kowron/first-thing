// Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy (t. IV, s. 76–81, 95, 117–119, 121)
import { przekroj } from '../rdzen/klocki.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import piersiowy from '../plytki/rdzen-piersiowy.js';
import krzyzowy from '../plytki/rdzen-krzyzowy.js';

export default przekroj({
  id: 's-jadra-rdzenia', tytul: 'Jądra rdzenia', la: 'substantia grisea', temat: ['istota-szara'],
  bez: { 'grupa-przysrodkowa-jader-ruchowych': 'obrys całej grupy zasłaniał jądra', 'grupa-boczna-jader-ruchowych': 'obrys całej grupy zasłaniał jądra' },
  grupy: {
    'grupa-przysrodkowa-jader-ruchowych': ['jadro-przednio-przysrodkowe-rdzenia-kregowego', 'jadro-tylno-przysrodkowe-rdzenia-kregowego'],
    'grupa-boczna-jader-ruchowych': ['jadro-przednio-boczne-rdzenia-kregowego', 'jadro-tylno-boczne-rdzenia-kregowego', 'jadro-zatylno-boczne'],
  },
  siatka: 2,
  obok: [{ p: szyjny, napis: 'część szyjna' }, { p: piersiowy, napis: 'część piersiowa' }, { p: krzyzowy, napis: 'część krzyżowa' }],
});
