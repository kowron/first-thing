// Dwie cienkie nici: z oliwki w dół i z rdzenia do oliwki (t. IV, s. 110)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-oliwkowo-rdzeniowa', rodzina: 'droga', tytul: 'Droga oliwkowo-rdzeniowa', la: 'tractus olivospinalis', temat: ['droga-oliwkowo-rdzeniowa'],
  uklad: `
    | jadro-oliwki |
    droga-oliwkowo-rdzeniowa | | droga-rdzeniowo-oliwkowa
    ~d = do komórek rdzenia | | ~g = z rdzenia
  `,
  polaczenia: `
    jadro-oliwki -> droga-oliwkowo-rdzeniowa [ruch x2]
    droga-oliwkowo-rdzeniowa -> ~d [ruch x2]
    ~g -> droga-rdzeniowo-oliwkowa [czucie x2]
    droga-rdzeniowo-oliwkowa -> jadro-oliwki [czucie x2]
  `,
  ramki: { 'sznur-boczny': ['droga-oliwkowo-rdzeniowa', 'droga-rdzeniowo-oliwkowa'] },
});
