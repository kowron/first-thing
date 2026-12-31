// Drogi domóżdżkowe: skąd ruszają i gdzie się kończą; stare (siedem) i nowe (dwie) (t. IV, s. 220–221, ryc. 145)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-domozdzkowe', tytul: 'Co wchodzi do móżdżku', la: null, temat: ['drogi-doprowadzajace-mozdzku'],
  plansza: { na: 'mozdzek', margines: 215, dno: -68 }, kadr: [-76, 9], strona: { mozdzek: 1, 'polkule-mozdzku': 1 }, legenda: ['drogi-doprowadzajace-mozdzku-filogenetycznie-stare', 'drogi-doprowadzajace-mozdzku-filogenetycznie-nowe'], gdzie: { 'twor-siatkowaty': [5, -42, -44, [1.7, 2, 6], -10], 'jadra-mostu': [6.6, -27.5, -29, [4.4, 5, 5]] },
  tabela: 1,
  uklad: `
    jadra-przedsionkowe = jądra przedsionkowe | droga-przedsionkowo-mozdzkowa = przedsionkowo-móżdżkowa | plat-grudkowo-klaczkowy = płat grudkowo-kłaczkowy
    rdzen-kregowy = rdzeń kręgowy | drogi-rdzeniowo-mozdzkowe = rdzeniowo-móżdżkowe | plat-przedni-mozdzku = płat przedni
    jadro-klinowate-dodatkowe = jądro klinowate dodatkowe | droga-klinowo-mozdzkowa = klinowo-móżdżkowa | plat-tylny-mozdzku = płat tylny
    jadra-czuciowe-nerwu-trojdzielnego = jądra n. V i pasma samotnego | droga-jadrowo-mozdzkowa = jądrowo-móżdżkowa | kora-mozdzku = kora móżdżku
    twor-siatkowaty = twór siatkowaty | droga-siatkowo-mozdzkowa = siatkowo-móżdżkowa |
    blaszka-pokrywy = blaszka pokrywy | droga-pokrywowo-mozdzkowa = pokrywowo-móżdżkowa | robak-mozdzku = robak
    jadro-dodatkowe-przysrodkowe-oliwki = jądra dodatkowe oliwki | droga-oliwkowo-mozdzkowa-dodatkowa = oliwkowo-móżdżkowa dodatkowa |
    | |
    jadra-mostu = jądra mostu | droga-mostowo-mozdzkowa = mostowo-móżdżkowa | mozdzek = kora poza płatem grudkowo-kłaczkowym
    jadro-oliwki = jądro oliwki | droga-oliwkowo-mozdzkowa = oliwkowo-móżdżkowa | polkule-mozdzku = kora półkul
  `,
  ramki: {
    'drogi-doprowadzajace-mozdzku-filogenetycznie-stare': ['droga-przedsionkowo-mozdzkowa', 'drogi-rdzeniowo-mozdzkowe', 'droga-klinowo-mozdzkowa', 'droga-jadrowo-mozdzkowa', 'droga-siatkowo-mozdzkowa', 'droga-pokrywowo-mozdzkowa', 'droga-oliwkowo-mozdzkowa-dodatkowa'],
    'drogi-doprowadzajace-mozdzku-filogenetycznie-nowe': ['droga-mostowo-mozdzkowa', 'droga-oliwkowo-mozdzkowa'],
  },
  polaczenia: `
    jadra-przedsionkowe -> droga-przedsionkowo-mozdzkowa [z2]
    rdzen-kregowy -> drogi-rdzeniowo-mozdzkowe [z2 x3]
    jadro-klinowate-dodatkowe -> droga-klinowo-mozdzkowa [z2]
    jadra-czuciowe-nerwu-trojdzielnego -> droga-jadrowo-mozdzkowa [z2]
    twor-siatkowaty -> droga-siatkowo-mozdzkowa [z2]
    blaszka-pokrywy -> droga-pokrywowo-mozdzkowa [z2]
    jadro-dodatkowe-przysrodkowe-oliwki -> droga-oliwkowo-mozdzkowa-dodatkowa [z2]
    droga-przedsionkowo-mozdzkowa -> plat-grudkowo-klaczkowy [z2 x3]
    drogi-rdzeniowo-mozdzkowe -> plat-przedni-mozdzku [z2 x3]
    drogi-rdzeniowo-mozdzkowe -> plat-tylny-mozdzku [z2 x1]
    droga-klinowo-mozdzkowa -> plat-przedni-mozdzku [z2]
    droga-klinowo-mozdzkowa -> plat-tylny-mozdzku [z2]
    droga-jadrowo-mozdzkowa -> kora-mozdzku [z2]
    droga-siatkowo-mozdzkowa -> kora-mozdzku [z2]
    droga-pokrywowo-mozdzkowa -> robak-mozdzku [z2]
    droga-oliwkowo-mozdzkowa-dodatkowa -> robak-mozdzku [z2]
    jadra-mostu -> droga-mostowo-mozdzkowa [z4 x4]
    droga-mostowo-mozdzkowa -> mozdzek [z4 x4]
    jadro-oliwki -> droga-oliwkowo-mozdzkowa [z4 x3]
    droga-oliwkowo-mozdzkowa -> polkule-mozdzku [z4 x3]
  `,
  grupy: {
    'droga-rdzeniowo-mozdzkowa-tylna': ['drogi-rdzeniowo-mozdzkowe'], 'droga-rdzeniowo-mozdzkowa-przednia': ['drogi-rdzeniowo-mozdzkowe'],
    'jadro-pasma-samotnego': ['jadra-czuciowe-nerwu-trojdzielnego'], 'jadro-boczne-rdzenia-przedluzonego': ['twor-siatkowaty'], 'jadro-dodatkowe-grzbietowe-oliwki': ['jadro-dodatkowe-przysrodkowe-oliwki'],
    'zwoj-przedsionkowy': ['jadra-przedsionkowe'], 'jadro-wierzchu': ['plat-grudkowo-klaczkowy'], 'grudka': ['plat-grudkowo-klaczkowy'],
    'mozdzek-nowy': ['polkule-mozdzku'], 'mozdzek-dawny': ['plat-grudkowo-klaczkowy'], 'mozdzek-stary': ['plat-przedni-mozdzku'],
  },
  karty: {
    'droga-przedsionkowo-mozdzkowa': { opis: 'Z jąder przedsionkowych i zwoju przedsionka, przez ciało przypowrózkowe; kończy się w jądrze wierzchu i płacie grudkowo-kłaczkowym, część włókien w płacie przednim lub tylnym.', zrodlo: 't. IV, s. 220' },
    'drogi-rdzeniowo-mozdzkowe': { opis: 'Tylna i przednia: impulsy głównie z narządów ruchu. Tylna przez konar dolny, przednia owija się wokół konaru górnego.', zrodlo: 't. IV, s. 220' },
    'droga-klinowo-mozdzkowa': { opis: 'Impulsy z kończyny górnej i szyi – jak gdyby przedłużenie pęczka klinowatego.', zrodlo: 't. IV, s. 221' },
    'droga-jadrowo-mozdzkowa': { opis: 'Źródło: jądra n. V oraz jądro pasma samotnego.', zrodlo: 't. IV, s. 221' },
    'droga-siatkowo-mozdzkowa': { opis: 'Głównie z jądra bocznego rdzenia przedłużonego i komórek w pobliżu szwu.', zrodlo: 't. IV, s. 221' },
    'mozdzek': { opis: 'Włókna mostowo-móżdżkowe kończą się prawdopodobnie w całej korze z wyjątkiem płata grudkowo-kłaczkowego – w móżdżku starym i nowym.', zrodlo: 't. IV, s. 221' },
    'droga-mostowo-mozdzkowa': { opis: 'Drugi neuron drogi od kory mózgu do móżdżku; w większości przechodzi na stronę przeciwległą i wnika konarem środkowym.', zrodlo: 't. IV, s. 221' },
    'droga-oliwkowo-mozdzkowa': { opis: 'Z przeciwległego jądra oliwki, konarem dolnym; włókna kończą się głównie w korze półkul.', zrodlo: 't. IV, s. 221' },
  },
});
