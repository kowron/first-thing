// Po lewej jądra specyficzne (każde ze swoim polem kory), po prawej niespecyficzne (szeroko na całą korę) (t. IV, s. 282–284)
import { polaczenia } from '../rdzen/klocki.js';
import WZGORZE from '../plytki/wzgorze-jadra.js';
const WZG = WZGORZE();

export default polaczenia({
  id: 's-wzgorze-specyficzne', tytul: 'Specyficzne i niespecyficzne', la: 'thalamus', temat: ['jadra-specyficzne-wzgorza'],
  plansza: { na: 'powierzchnia', margines: 46, bezOsi: 1, spis: [4, 40], spisSzer: 1, wstawki: [{ p: WZG, u: -158, v: 6, sk: .6, lupa: [18, -12, 17], owal: [-8, -2, 68, 100], wask: { u: 0, v: 150, sk: .62 }, miejsca: { 'jadro-brzuszne-tylne': [42, 16, [13, 15]], 'jadro-brzuszne-posrednie': [44, -28, [11, 15]], 'jadro-ciala-kolankowatego-przysrodkowego': [0, 101, [9, 8]], 'jadra-ciala-kolankowatego-bocznego': [34, 90, [9, 8]], 'jadra-poduszki': [-12, 72, [20, 13]], 'jadro-przysrodkowe-wzgorza': [-32, -8, [13, 26]], 'jadra-srodblaszkowe': [-6, -14, [4, 9]], 'jadra-posrodkowe-wzgorza': [-54, -8, [4, 16]], 'jadro-srodkowo-posrodkowe': [-3, 30, [8, 8]], 'jadro-siatkowate-wzgorza': [64, -12, [3, 22]] } }] }, klamra: ['jadra-przekaznikowe-wzgorza', 'jadra-kojarzeniowe-wzgorza', 'jadra-specyficzne-wzgorza', 'jadra-niespecyficzne-wzgorza'],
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
    'jadra-specyficzne-wzgorza': { opis: 'Każde z nich łączy się z konkretnym polem, głównie w korze nowej. Podział dotyczy wzgórza, nie podwzgórza.', zrodlo: 't. IV, s. 284' },
    'jadra-niespecyficzne-wzgorza': { opis: 'Działają szeroko; niemal wszystkie wysyłają włókna do kory – oprócz środkowo-pośrodkowego i siatkowatego. Granica z układem specyficznym nie jest ostra.', zrodlo: 't. IV, s. 284' },
    'jadra-przekaznikowe-wzgorza': { opis: 'Jądra włączone w układy dróg, np. czuciowych: przekazują impulsy do określonego pola kory.', zrodlo: 't. IV, s. 284' },
    'jadra-kojarzeniowe-wzgorza': { opis: 'Neuryty wysyłają do kory kojarzeniowej.', zrodlo: 't. IV, s. 284' },
    'jadro-srodkowo-posrodkowe': { opis: 'Niespecyficzne, ale nie wysyła aksonów do kory.', zrodlo: 't. IV, s. 284' },
    'jadro-siatkowate-wzgorza': { opis: 'Niespecyficzne; nie wysyła aksonów do kory.', zrodlo: 't. IV, s. 282, 284' },
  },
});
