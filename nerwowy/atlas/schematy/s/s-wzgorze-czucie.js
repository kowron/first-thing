// Jądro brzuszne tylne: twarz przyśrodkowo, noga bocznie (t. IV, s. 326–327)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorze-czucie', rodzina: 'droga', tytul: 'Czucie we wzgórzu', la: null, temat: ['jadro-brzuszne-tylne'],
  plansza: 'polkula-wzgorze', obrys: ['jadro-brzuszne-tylno-przysrodkowe'], gdzie: { 'odnoga-tylna-torebki-wewnetrznej': [24, -22, 20], '~p': [2, -22, 1.6], '~b': [31, -22, 3], 'wstega-trojdzielna': [7.4, -30, -17], 'wstega-przysrodkowa': [11, -30, -17], 'wstega-rdzeniowa': [14.6, -30, -16] },
  uklad: `
    | kora-czuciowa |
    | odnoga-tylna-torebki-wewnetrznej |
    ~p = przyśrodkowo – twarz | | ~b = bocznie – noga
    jadro-lukowate-dodatkowe | | jadro-brzuszne-tylno-boczne
    wstega-trojdzielna | wstega-rdzeniowa | wstega-przysrodkowa
  `,
  polaczenia: `
    wstega-trojdzielna -> jadro-lukowate-dodatkowe [czucie x3]
    wstega-rdzeniowa -> jadro-brzuszne-tylno-boczne [czucie x3]
    wstega-przysrodkowa -> jadro-brzuszne-tylno-boczne [czucie x3]
    jadro-lukowate-dodatkowe -> odnoga-tylna-torebki-wewnetrznej [czucie x3]
    jadro-brzuszne-tylno-boczne -> odnoga-tylna-torebki-wewnetrznej [czucie x3]
    odnoga-tylna-torebki-wewnetrznej -> kora-czuciowa [czucie x4]
  `,
  ramki: { 'jadro-brzuszne-tylno-przysrodkowe': ['jadro-lukowate-dodatkowe'] },
});
