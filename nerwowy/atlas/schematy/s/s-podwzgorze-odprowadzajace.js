// Dokąd wysyła podwzgórze: z podwzgórza (po lewej) drogą (w środku) do celu (po prawej) (t. IV, s. 293–294)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-podwzgorze-odprowadzajace', tytul: 'Dokąd wysyła podwzgórze', la: 'hypothalamus', temat: ['podwzgorze'],
  plansza: 'pien-bok', klamra: ['podwzgorze'],
  tabela: 1,
  uklad: `
    ciala-suteczkowate = ciała suteczkowate | peczek-suteczkowo-wzgorzowy = pęczek suteczkowo-wzgórzowy | jadra-przednie-wzgorza = jądra przednie wzgórza
    | peczek-suteczkowo-nakrywkowy = pęczek suteczkowo-nakrywkowy | twor-siatkowaty = twór siatkowaty
    | drogi-podwzgorzowo-siatkowe = drogi podwzgórzowo-siatkowe | jadra-nerwow-czaszkowych = jądra nerwów czaszkowych
    | peczek-podluzny-grzbietowy = pęczek podłużny grzbietowy |
    | peczek-przysrodkowy-przodomozgowia = pęczek przyśrodkowy przodomózgowia | nakrywka-srodmozgowia = nakrywka śródmózgowia
    | polaczenia-podwzgorzowo-rdzeniowe = połączenia podwzgórzowo-rdzeniowe | rdzen-kregowy = rdzeń kręgowy
    | drogi-podwzgorzowo-wzgorzowe = drogi podwzgórzowo-wzgórzowe | wzgorze = wzgórze
    | | cialo-migdalowate = ciało migdałowate
    jadro-nadwzrokowe = jądro nadwzrokowe | droga-nadwzrokowo-przysadkowa = nadwzrokowo-przysadkowa | przysadka = płat tylny przysadki
    jadro-przykomorowe = jądro przykomorowe | droga-przykomorowo-przysadkowa = przykomorowo-przysadkowa |
    jadro-lejka = jądro lejka | droga-guzowo-przysadkowa = guzowo-przysadkowa | lejek = lejek (układ wrotny)
  `,
  ramki: { 'podwzgorze': ['ciala-suteczkowate', 'jadro-nadwzrokowe', 'jadro-przykomorowe', 'jadro-lejka'] },
  polaczenia: `
    ciala-suteczkowate -> peczek-suteczkowo-wzgorzowy [x3]
    peczek-suteczkowo-wzgorzowy -> jadra-przednie-wzgorza [x3]
    ciala-suteczkowate -> peczek-suteczkowo-nakrywkowy
    peczek-suteczkowo-nakrywkowy -> twor-siatkowaty
    podwzgorze -> drogi-podwzgorzowo-siatkowe
    drogi-podwzgorzowo-siatkowe -> twor-siatkowaty
    drogi-podwzgorzowo-siatkowe -> jadra-nerwow-czaszkowych
    podwzgorze -> peczek-podluzny-grzbietowy
    peczek-podluzny-grzbietowy -> jadra-nerwow-czaszkowych
    podwzgorze -> peczek-przysrodkowy-przodomozgowia
    peczek-przysrodkowy-przodomozgowia -> nakrywka-srodmozgowia
    podwzgorze -> polaczenia-podwzgorzowo-rdzeniowe [przer]
    polaczenia-podwzgorzowo-rdzeniowe -> rdzen-kregowy [przer]
    podwzgorze -> drogi-podwzgorzowo-wzgorzowe
    drogi-podwzgorzowo-wzgorzowe -> wzgorze
    podwzgorze -> cialo-migdalowate
    jadro-nadwzrokowe -> droga-nadwzrokowo-przysadkowa [x3]
    droga-nadwzrokowo-przysadkowa -> przysadka [x3]
    jadro-przykomorowe -> droga-przykomorowo-przysadkowa [x3]
    droga-przykomorowo-przysadkowa -> przysadka [x3]
    jadro-lejka -> droga-guzowo-przysadkowa
    droga-guzowo-przysadkowa -> lejek
  `,
  grupy: {
    'peczek-suteczkowy-glowny': ['peczek-suteczkowo-wzgorzowy', 'peczek-suteczkowo-nakrywkowy'], 'konar-ciala-suteczkowatego': ['nakrywka-srodmozgowia'],
    'drogi-siatkowo-rdzeniowe': ['rdzen-kregowy'], 'zakret-przykrancowy': ['cialo-migdalowate'],
  },
  karty: {
    'ciala-suteczkowate': { opis: 'Pęczek suteczkowy główny rozdziela się na suteczkowo-wzgórzowy (do jąder przednich wzgórza) i suteczkowo-nakrywkowy (głównie do tworu siatkowatego).', zrodlo: 't. IV, s. 293–294' },
    'drogi-podwzgorzowo-siatkowe': { opis: 'Razem z drogami siatkowo-rdzeniowymi pozwalają podwzgórzu wpływać na neurony współczulne i ruchowe rdzenia.', zrodlo: 't. IV, s. 293' },
    'polaczenia-podwzgorzowo-rdzeniowe': { opis: 'Przypuszcza się, że istnieją też połączenia prosto do rdzenia, bez tworu siatkowatego.', zrodlo: 't. IV, s. 293' },
    'cialo-migdalowate': { opis: 'Włókna wstępujące wracają z podwzgórza głównie do ciała migdałowatego, także do przegrody i części kory limbicznej.', zrodlo: 't. IV, s. 294' },
    'lejek': { opis: 'Włókna guzowo-lejkowe oddają hormony do naczyń włosowatych lejka; układ wrotny niesie je do płata przedniego.', zrodlo: 't. IV, s. 293–294' },
  },
});
