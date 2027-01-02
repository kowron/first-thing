// Jądro brzuszne tylne: twarz przyśrodkowo, noga bocznie (t. IV, s. 278–279, 411)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorze-czucie', rodzina: 'droga', tytul: 'Czucie we wzgórzu', la: null, temat: ['jadro-brzuszne-tylne'],
  plansza: 'polkula-wzgorze', obrys: ['jadro-brzuszne-tylno-przysrodkowe'], gdzie: { 'jadro-pasma-samotnego': [3.6, -30, -17], 'odnoga-tylna-torebki-wewnetrznej': [24, -22, 20], '~p': [2, -22, 1.6], '~b': [31, -22, 3], 'wstega-trojdzielna': [7.4, -30, -17], 'wstega-przysrodkowa': [11, -30, -17], 'wstega-rdzeniowa': [14.6, -30, -16] },
  uklad: `
    | kora-czuciowa |
    | odnoga-tylna-torebki-wewnetrznej |
    ~p = przyśrodkowo – twarz i smak | | ~b = bocznie – od ręki po nogę
    jadro-lukowate-dodatkowe = część smakowa: jądro łukowate dodatkowe | | jadro-brzuszne-tylno-boczne
    wstega-trojdzielna | wstega-rdzeniowa | wstega-przysrodkowa
    jadro-pasma-samotnego = smak: jądro pasma samotnego | |
  `,
  polaczenia: `
    wstega-trojdzielna -> jadro-brzuszne-tylno-przysrodkowe [czucie x3]
    jadro-pasma-samotnego -> jadro-lukowate-dodatkowe [z4 x2]
    wstega-rdzeniowa -> jadro-brzuszne-tylno-boczne [czucie x3]
    wstega-przysrodkowa -> jadro-brzuszne-tylno-boczne [czucie x3]
    jadro-brzuszne-tylno-przysrodkowe -> odnoga-tylna-torebki-wewnetrznej [czucie x3]
    jadro-brzuszne-tylno-boczne -> odnoga-tylna-torebki-wewnetrznej [czucie x3]
    odnoga-tylna-torebki-wewnetrznej -> kora-czuciowa [czucie x4]
  `,
  ramki: { 'jadro-brzuszne-tylno-przysrodkowe': ['jadro-lukowate-dodatkowe'] },
});
