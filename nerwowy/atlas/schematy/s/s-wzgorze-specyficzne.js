// Po lewej jądra specyficzne (każde ze swoim polem kory), po prawej niespecyficzne (szeroko na całą korę) (t. IV, s. 282–284)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorze-specyficzne', tytul: 'Specyficzne i niespecyficzne', la: 'thalamus', temat: ['jadra-specyficzne-wzgorza'],
  tabela: 1,
  ukladSzeroki: `
    kora-czuciowa = kora czuciowa | jadro-brzuszne-tylne = brzuszne tylne | |
    kora-ruchowa = kora ruchowa | jadro-brzuszne-posrednie = brzuszne pośrednie | jadra-srodblaszkowe = jądra śródblaszkowe |
    kora-sluchowa = kora słuchowa | jadro-ciala-kolankowatego-przysrodkowego = ciało kolankowate przyśrodkowe | |
    kora-wzrokowa = kora wzrokowa | jadra-ciala-kolankowatego-bocznego = ciało kolankowate boczne | jadra-posrodkowe-wzgorza = jądra pośrodkowe | kora-mozgu = kora mózgu
    | | jadro-srodkowo-posrodkowe = środkowo-pośrodkowe |
    plat-ciemieniowy = płat ciemieniowy, potyliczny, skroniowy | jadra-poduszki = jądra poduszki | jadro-siatkowate-wzgorza = siatkowate |
    plat-czolowy = płat czołowy | jadro-przysrodkowe-wzgorza = przyśrodkowe | |
  `,
  uklad: `
    kora-czuciowa = kora czuciowa | jadro-brzuszne-tylne = brzuszne tylne
    kora-ruchowa = kora ruchowa | jadro-brzuszne-posrednie = brzuszne pośrednie
    kora-sluchowa = kora słuchowa | jadro-ciala-kolankowatego-przysrodkowego = ciało kolankowate przyśrodkowe
    kora-wzrokowa = kora wzrokowa | jadra-ciala-kolankowatego-bocznego = ciało kolankowate boczne
    plat-ciemieniowy = płat ciemieniowy, potyliczny, skroniowy | jadra-poduszki = jądra poduszki
    plat-czolowy = płat czołowy | jadro-przysrodkowe-wzgorza = przyśrodkowe
    kora-mozgu = kora mózgu | jadra-srodblaszkowe = jądra śródblaszkowe
    | jadra-posrodkowe-wzgorza = jądra pośrodkowe
    | jadro-srodkowo-posrodkowe = środkowo-pośrodkowe
    | jadro-siatkowate-wzgorza = siatkowate
  `,
  ramki: {
    'jadra-przekaznikowe-wzgorza': ['jadro-brzuszne-tylne', 'jadro-brzuszne-posrednie', 'jadro-ciala-kolankowatego-przysrodkowego', 'jadra-ciala-kolankowatego-bocznego'],
    'jadra-kojarzeniowe-wzgorza': ['jadra-poduszki', 'jadro-przysrodkowe-wzgorza'],
    'jadra-specyficzne-wzgorza': ['jadra-przekaznikowe-wzgorza', 'jadra-kojarzeniowe-wzgorza'],
    'jadra-niespecyficzne-wzgorza': ['jadra-srodblaszkowe', 'jadra-posrodkowe-wzgorza', 'jadro-srodkowo-posrodkowe', 'jadro-siatkowate-wzgorza'],
  },
  polaczenia: `
    jadro-brzuszne-tylne -> kora-czuciowa [czucie]
    jadro-brzuszne-posrednie -> kora-ruchowa [ruch]
    jadro-ciala-kolankowatego-przysrodkowego -> kora-sluchowa [czucie]
    jadra-ciala-kolankowatego-bocznego -> kora-wzrokowa [czucie]
    jadra-poduszki -> plat-ciemieniowy
    jadro-przysrodkowe-wzgorza -> plat-czolowy
    jadra-srodblaszkowe -> kora-mozgu
    jadra-posrodkowe-wzgorza -> kora-mozgu
  `,
  grupy: { 'jadra-boczne-wzgorza': ['jadro-brzuszne-tylne', 'jadro-brzuszne-posrednie'], 'jadra-przednie-wzgorza': ['jadra-przekaznikowe-wzgorza'] },
  karty: {
    'jadra-specyficzne-wzgorza': { opis: 'Mają połączenia ze ściśle określonymi okolicami kory, przede wszystkim kory nowej. Podział dotyczy wzgórza, nie podwzgórza.', zrodlo: 't. IV, s. 284' },
    'jadra-niespecyficzne-wzgorza': { opis: 'Działają szeroko; niemal wszystkie wysyłają włókna do kory – oprócz środkowo-pośrodkowego i siatkowatego. Granica z układem specyficznym nie jest ostra.', zrodlo: 't. IV, s. 284' },
    'jadra-przekaznikowe-wzgorza': { opis: 'Jądra włączone w układy dróg, np. czuciowych: przekazują impulsy do określonego pola kory.', zrodlo: 't. IV, s. 284' },
    'jadra-kojarzeniowe-wzgorza': { opis: 'Ich aksony kończą się w polach kojarzeniowych kory.', zrodlo: 't. IV, s. 284' },
    'jadro-srodkowo-posrodkowe': { opis: 'Niespecyficzne, ale nie wysyła aksonów do kory.', zrodlo: 't. IV, s. 284' },
    'jadro-siatkowate-wzgorza': { opis: 'Niespecyficzne; nie wysyła aksonów do kory.', zrodlo: 't. IV, s. 282, 284' },
  },
});
