// Dwie cienkie nici: z oliwki w dół i z rdzenia do oliwki (t. IV, s. 104, 112). Strony, po której biegnie droga oliwkowo-rdzeniowa, książka nie podaje; rdzeniowo-oliwkowa przeważnie skrzyżowana
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-oliwkowo-rdzeniowa', rodzina: 'droga', tytul: 'Droga oliwkowo-rdzeniowa', la: 'tractus olivospinalis', temat: ['droga-oliwkowo-rdzeniowa'],
  plansza: 'pien', kadr: [-90, -36], klamra: ['sznur-boczny'], gdzie: { '~d': [4.6, -47, -86], '~g': [-4.6, -47, -86] }, tory: { 'droga-rdzeniowo-oliwkowa': [[-4.8, -47, -80], [-5.6, -44, -68], [-3, -41, -61], [2, -39.5, -56]] },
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
