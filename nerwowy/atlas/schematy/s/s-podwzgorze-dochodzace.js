// Co dochodzi do podwzgórza: skąd (po lewej) – jaką drogą (w środku) – dokąd w podwzgórzu (po prawej) (t. IV, s. 292–293)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-podwzgorze-dochodzace', tytul: 'Co dochodzi do podwzgórza', la: 'hypothalamus', temat: ['podwzgorze'],
  plansza: 'pien-bok', klamra: ['podwzgorze'], przez: { 'jadro-pasma-samotnego>peczek-podluzny-grzbietowy': [[3, -44, -40], [2.6, -41, -22], [1.8, -36, -7], [1.6, -30, .6]] }, gdzie: { siatkowka: [2, 33, -26, 0], 'droga-siatkowkowo-podwzgorzowa': [3, 14, -18], 'twor-siatkowaty': [5, -33, -12, [2, 2.2, 5], -20], 'nakrywka-srodmozgowia': [5, -27, -9, [2.2, 2.2, 2.6]] },
  tabela: 1,
  uklad: `
    hipokamp = hipokamp | sklepienie = sklepienie | ciala-suteczkowate = ciała suteczkowate
    nakrywka-srodmozgowia = nakrywka śródmózgowia | konar-ciala-suteczkowatego = konar ciała suteczkowatego |
    przegroda-kresomozgowia = przegroda i węchomózgowie | peczek-przysrodkowy-przodomozgowia = pęczek przyśrodkowy przodomózgowia | pole-boczne-podwzgorza = pole boczne
    twor-siatkowaty = twór siatkowaty | peczek-podluzny-grzbietowy = pęczek podłużny grzbietowy |
    jadro-pasma-samotnego = jądro pasma samotnego [czucie] | |
    wzgorze = wzgórze | |
    cialo-migdalowate = ciało migdałowate | prazek-krancowy = prążek krańcowy | pole-przedwzrokowe = pole przedwzrokowe
    siatkowka = siatkówka [czucie] | droga-siatkowkowo-podwzgorzowa = droga siatkówkowo-podwzgórzowa | jadro-skrzyzowania = jądro skrzyżowania
  `,
  ramki: { 'podwzgorze': ['ciala-suteczkowate', 'pole-boczne-podwzgorza', 'pole-przedwzrokowe', 'jadro-skrzyzowania'] },
  polaczenia: `
    hipokamp -> sklepienie [x3]
    sklepienie -> ciala-suteczkowate [x3]
    nakrywka-srodmozgowia -> konar-ciala-suteczkowatego
    konar-ciala-suteczkowatego -> ciala-suteczkowate
    nakrywka-srodmozgowia -> peczek-przysrodkowy-przodomozgowia
    przegroda-kresomozgowia -> peczek-przysrodkowy-przodomozgowia
    peczek-przysrodkowy-przodomozgowia -> pole-boczne-podwzgorza [x3]
    twor-siatkowaty -> peczek-podluzny-grzbietowy
    jadro-pasma-samotnego -> peczek-podluzny-grzbietowy [czucie]
    peczek-podluzny-grzbietowy -> podwzgorze
    cialo-migdalowate -> prazek-krancowy
    prazek-krancowy -> pole-przedwzrokowe
    siatkowka -> droga-siatkowkowo-podwzgorzowa [czucie]
    droga-siatkowkowo-podwzgorzowa -> jadro-skrzyzowania [czucie]
    wzgorze -> podwzgorze
  `,
  grupy: {
    'wechomozgowie': ['przegroda-kresomozgowia'], 'czesc-ukryta-slupa-sklepienia': ['sklepienie'], 'spoidlo-przednie': ['sklepienie'],
    'droga-migdalowata-brzuszna': ['prazek-krancowy'], 'peczek-suteczkowo-wzgorzowy': ['wzgorze'],
  },
  karty: {
    'sklepienie': { opis: 'Zaczyna się w hipokampie. Mniejsza część biegnie przed spoidłem przednim (m.in. do okolicy przedwzrokowej), główna – za nim, do ciała suteczkowatego.', zrodlo: 't. IV, s. 292' },
    'prazek-krancowy': { opis: 'Niesie m.in. włókna z ciała migdałowatego do pola przedwzrokowego i podwzgórza; część tych włókien biegnie osobno, pod ciałem prążkowanym.', zrodlo: 't. IV, s. 292' },
    'peczek-przysrodkowy-przodomozgowia': { opis: 'Biegnie w bocznej części podwzgórza; włókna zstępujące z układu limbicznego mieszają się w nim z wstępującymi z pnia.', zrodlo: 't. IV, s. 292–293' },
    'wzgorze': { opis: 'Włókna wzgórzowo-podwzgórzowe biegną w strefie przykomorowej i w pęczku suteczkowo-wzgórzowym.', zrodlo: 't. IV, s. 292' },
    'twor-siatkowaty': { opis: 'Znaczna część włókien wstępujących pochodzi z tworu siatkowatego.', zrodlo: 't. IV, s. 292' },
    'jadro-pasma-samotnego': { opis: 'Informacje smakowe i z narządów wewnętrznych.', zrodlo: 't. IV, s. 292' },
  },
});
