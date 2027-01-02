// Połączenia ciała migdałowatego – w środku ciało migdałowate; węch i pień tylko do niego, reszta w obie strony (t. IV, s. 387–388)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-polaczenia-ciala-migdalowatego', tytul: 'Ciało migdałowate', la: 'corpus amygdaloideum', temat: ['cialo-migdalowate'],
  plansza: 'limbiczny', gdzie: { 'plat-czolowy': [5, 44, 34, [3, 5, 5]], 'plat-skroniowy': [30, 6, -36, [5, 6, 3.4]], podwzgorze: [3, -7, -4.4, [2, 3.4, 3.4]] },
  uklad: `
    opuszka-wechowa = opuszka węchowa | | plat-czolowy = płat czołowy
    | |
    podwzgorze = podwzgórze | | plat-skroniowy = płat skroniowy
    | |
    | |
    | cialo-migdalowate = ciało migdałowate |
    | |
    pole-przedwzrokowe = pole przedwzrokowe | | zakret-hipokampa = zakręt hipokampa
    | |
    jadro-pasma-samotnego = jądro pasma samotnego | jadro-przysrodkowe-wzgorza = jądro przyśrodkowe wzgórza | jadro-miejsca-sinawego = jądro miejsca sinawego
  `,
  polaczenia: `
    cialo-migdalowate <-> podwzgorze : prazek-krancowy [x3 1]
    cialo-migdalowate <-> podwzgorze : droga-migdalowata-brzuszna [x3 1]
    cialo-migdalowate <-> pole-przedwzrokowe
    opuszka-wechowa -> cialo-migdalowate [x3 czucie]
    cialo-migdalowate <-> plat-czolowy
    cialo-migdalowate <-> plat-skroniowy
    cialo-migdalowate <-> zakret-hipokampa
    cialo-migdalowate <-> jadro-przysrodkowe-wzgorza
    jadro-pasma-samotnego -> cialo-migdalowate
    jadro-miejsca-sinawego -> cialo-migdalowate
  `,
  grupy: {
    'jadro-korowe-ciala-migdalowatego': ['cialo-migdalowate'], 'jadro-prazka-krancowego': ['prazek-krancowy'], 'jadro-grzbietowe-szwu': ['jadro-miejsca-sinawego'], 'twor-siatkowaty': ['jadro-miejsca-sinawego'],
    'poduszka-wzgorza': ['jadro-przysrodkowe-wzgorza'], 'jadro-soczewkowate': ['droga-migdalowata-brzuszna'], 'jadro-ogoniaste': ['prazek-krancowy'],
  },
  karty: {
    'cialo-migdalowate': { opis: 'Część korowo-przyśrodkowa (starsza) i podstawno-boczna (większa). Połączenia najczęściej w obie strony, niemal ze wszystkimi ośrodkami układu limbicznego.', zrodlo: 't. IV, s. 386–387' },
    'opuszka-wechowa': { opis: 'Włókna dochodzą do jądra korowego ciała migdałowatego.', zrodlo: 't. IV, s. 387' },
    'droga-migdalowata-brzuszna': { opis: 'Biegnie pod jądrem soczewkowatym.', zrodlo: 't. IV, s. 387' },
    'jadro-przysrodkowe-wzgorza': { opis: 'Dołączają się tu sygnały z poduszki (jej jądra przyśrodkowego) oraz z jąder w istocie szarej środkowej.', zrodlo: 't. IV, s. 387' },
    'jadro-miejsca-sinawego': { opis: 'Tak samo swoje aksony wysyła do ciała migdałowatego jądro grzbietowe szwu i inne ośrodki tworu siatkowatego.', zrodlo: 't. IV, s. 387–388' },
  },
});
