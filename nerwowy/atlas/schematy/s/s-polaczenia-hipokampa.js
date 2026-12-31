// Połączenia hipokampa – w środku hipokamp; sklepienie do przodu, spoidło na drugą stronę, obręcz z góry, włókna z zakrętu hipokampa z dołu (t. IV, s. 374–375)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-polaczenia-hipokampa', tytul: 'Połączenia hipokampa', la: 'hippocampus', temat: ['hipokamp'],
  plansza: 'limbiczny', kadr: [-46, 58], przez: { 'hipokamp>jadra-przednie-wzgorza': [[26, -34, -6], [19, -42, 6], [9, -42, 17], [3, -30, 22], [2, -14, 23], [2, -5, 18.5]], 'hipokamp>przegroda-kresomozgowia': [[26, -34, -6], [19, -42, 6], [9, -42, 17], [3, -30, 22], [2, -14, 23], [2, -5, 18.5], [2, 0, 15.6], [2.2, 4, 8]] },
  uklad: `
    | zakret-obreczy = zakręt obręczy |
    | |
    przegroda-kresomozgowia = przegroda kresomózgowia | | podkladka = podkładka
    | |
    jadra-przednie-wzgorza = jądra przednie wzgórza | |
    | |
    ciala-suteczkowate = ciała suteczkowate | hipokamp = hipokamp | spoidlo-sklepienia = spoidło sklepienia
    | |
    | |
    | zakret-hipokampa = zakręt hipokampa |
  `,
  polaczenia: `
    zakret-obreczy -> hipokamp : obrecz [x3 1]
    zakret-obreczy -> podkladka : obrecz
    zakret-hipokampa -> hipokamp : wlokna-przeszywajace [x3 1]
    hipokamp -> ciala-suteczkowate : sklepienie [x3 1]
    hipokamp - jadra-przednie-wzgorza : sklepienie [x3]
    hipokamp <-> przegroda-kresomozgowia : sklepienie [x2]
    hipokamp - spoidlo-sklepienia [x3]
  `,
  grupy: {
    'koryto-hipokampa': ['wlokna-przeszywajace'], 'pole-srodwechowe': ['zakret-hipokampa'], 'strzepek-hipokampa': ['sklepienie'], 'zakret-przykrancowy': ['przegroda-kresomozgowia'],
    'podwzgorze': ['ciala-suteczkowate'], 'prazek-podluzny-przysrodkowy': ['przegroda-kresomozgowia'], 'prazek-podluzny-boczny': ['przegroda-kresomozgowia'], 'cialo-migdalowate': ['hipokamp'],
  },
  karty: {
    'sklepienie': { opis: 'Wiąże z hipokampem przegrodę, podwzgórze i przednie jądra wzgórza.', zrodlo: 't. IV, s. 375' },
    'spoidlo-sklepienia': { opis: 'Prawy i lewy hipokamp porozumiewają się przez włókna spoidłowe.', zrodlo: 't. IV, s. 375' },
    'obrecz': { opis: 'Źródłem jest przede wszystkim zakręt obręczy; sporo włókien dociera aż do podkładki i hipokampa.', zrodlo: 't. IV, s. 375' },
    'zakret-hipokampa': { opis: 'Wiele włókien dochodzi stąd do kory hipokampa: jedne przez koryto, inne jako włókna przeszywające do warstwy drobinowej.', zrodlo: 't. IV, s. 375' },
    'przegroda-kresomozgowia': { opis: 'Przegroda wysyła aksony do kory hipokampa. Prążkom podłużnym przypisuje się rolę łącznika między zakrętem przykrańcowym a hipokampem.', zrodlo: 't. IV, s. 370, 374' },
  },
});
