// Jądra uzdeczki – prążek rdzenny wzgórza wchodzi, pęczek tyłozgięty wychodzi; obok spoidła nadwzgórza (t. IV, s. 247, 285–286, 384)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-nadwzgorze-polaczenia', tytul: 'Jądra uzdeczki', la: 'nuclei habenulae', temat: ['nadwzgorze'],
  plansza: 'pien-bok', kadr: [-28, 28, -24, 50], obrys: ['jadra-uzdeczki'],
  uklad: `
    istota-dziurkowana-przednia = istota dziurkowana przednia | zakret-przykrancowy = zakręt przykrańcowy | cialo-migdalowate = ciało migdałowate
    podwzgorze = podwzgórze i pole przedwzrokowe | | galka-blada = gałka blada
    | |
    | prazek-rdzenny-wzgorza = prążek rdzenny wzgórza |
    | |
    | jadro-uzdeczki-przysrodkowe = jądro przyśrodkowe |
    | jadro-uzdeczki-boczne = jądro boczne |
    | |
    spoidlo-uzdeczek = spoidło uzdeczek | jadro-miedzykonarowe = jądro międzykonarowe | spoidlo-tylne = spoidło tylne
    | | jadro-spoidla-tylnego = jądro spoidła tylnego
  `,
  ramki: { 'jadra-uzdeczki': ['jadro-uzdeczki-przysrodkowe', 'jadro-uzdeczki-boczne'] },
  polaczenia: `
    istota-dziurkowana-przednia -> prazek-rdzenny-wzgorza
    zakret-przykrancowy -> prazek-rdzenny-wzgorza
    cialo-migdalowate -> prazek-rdzenny-wzgorza
    podwzgorze -> prazek-rdzenny-wzgorza
    prazek-rdzenny-wzgorza -> jadra-uzdeczki [x4]
    galka-blada -> jadra-uzdeczki : wlokna-z-galki-bladej-do-jader-uzdeczki
    jadra-uzdeczki - spoidlo-uzdeczek [x1]
    jadra-uzdeczki -> jadro-miedzykonarowe : peczek-tylozgiety [x3 1]
    jadra-uzdeczki -> spoidlo-tylne [x1]
    jadro-spoidla-tylnego -> spoidlo-tylne [x1]
  `,
  grupy: {
    'pole-przedwzrokowe': ['podwzgorze'], 'nadwzgorze': ['jadra-uzdeczki', 'spoidlo-uzdeczek', 'spoidlo-tylne'], 'wzgorki-gorne': ['peczek-tylozgiety'], 'twor-siatkowaty': ['peczek-tylozgiety'], 'istota-szara-wzgorka-gornego': ['spoidlo-tylne'],
    'okolica-przedpokrywowa': ['spoidlo-tylne'], 'jadro-czerwienne': ['peczek-tylozgiety'],
  },
  karty: {
    'jadra-uzdeczki': { opis: 'W trójkącie uzdeczki. Uważane za ośrodek autonomiczny; ma powiązania z podwzgórzem i układem limbicznym.', zrodlo: 't. IV, s. 285–286' },
    'peczek-tylozgiety': { opis: 'Mija jądro czerwienne od strony przyśrodkowej. Głównym celem jest jądro międzykonarowe; pojedyncze włókna docierają też do tworu siatkowatego i wzgórków górnych.', zrodlo: 't. IV, s. 286' },
    'prazek-rdzenny-wzgorza': { opis: 'Główna droga doprowadzająca do jąder uzdeczki.', zrodlo: 't. IV, s. 286' },
    'spoidlo-uzdeczek': { opis: 'Włókna z jądra przyśrodkowego uzdeczki, ale większość z prążków rdzennych wzgórza.', zrodlo: 't. IV, s. 286' },
    'jadro-spoidla-tylnego': { opis: 'Komórki rozrzucone między włóknami spoidła tylnego.', zrodlo: 't. IV, s. 286' },
    'spoidlo-tylne': { opis: 'Włókna m.in. z jądra spoidła tylnego, jąder przedpokrywowych, wzgórka górnego, jąder uzdeczki i tylnej części wzgórza.', zrodlo: 't. IV, s. 286' },
  },
});
