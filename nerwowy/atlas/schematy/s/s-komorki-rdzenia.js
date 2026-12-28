// Trzy rodzaje komórek rdzenia (i spoidłowe jako odmiana sznurowych): dokąd idzie akson (t. IV, s. 75–76, 90)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-komorki-rdzenia', tytul: 'Komórki rdzenia', la: 'neurocyti medullae spinalis', temat: ['komorki-nerwowe-rdzenia-kregowego'],
  tabela: 1,
  uklad: `
    komorki-korzeniowe = komórka korzeniowa [komw] | | korzen-brzuszny = korzeń brzuszny, poza rdzeń [ruch]
    komorki-sznurowe = komórka sznurowa [komw] | | peczki-wlasne = pęczki własne (w górę i w dół rdzenia)
    | | drogi-rdzeniowo-mozgowe = drogi rdzeniowo-mózgowe
    komorki-spoidlowe = komórka spoidłowa [komw] | spoidlo-biale = spoidło białe, na drugą stronę |
    komorki-wewnetrzne = komórka wewnętrzna [komk] | |
  `,
  ramki: { 'komorki-nerwowe-rdzenia-kregowego': ['komorki-korzeniowe', 'komorki-sznurowe', 'komorki-spoidlowe', 'komorki-wewnetrzne'] },
  polaczenia: `
    komorki-korzeniowe -> korzen-brzuszny [x3 ruch]
    komorki-sznurowe -> peczki-wlasne
    komorki-sznurowe -> drogi-rdzeniowo-mozgowe [x3]
    komorki-spoidlowe -> spoidlo-biale
    spoidlo-biale -> drogi-rdzeniowo-mozgowe
  `,
  grupy: {
    'rog-przedni-rdzenia-kregowego': ['komorki-korzeniowe'], 'jadra-ruchowe': ['komorki-korzeniowe'], 'rog-tylny-rdzenia-kregowego': ['komorki-sznurowe'],
    'istota-szara-posrednia': ['komorki-korzeniowe'], 'istota-posrednia-boczna': ['komorki-korzeniowe'], 'jadro-posrednio-boczne': ['komorki-korzeniowe'],
  },
  karty: {
    'komorki-korzeniowe': { opis: 'Długi akson wychodzi z rdzenia przez korzeń brzuszny. Część komórek korzeniowych to komórki autonomiczne w istocie pośredniej bocznej.', zrodlo: 't. IV, s. 75' },
    'komorki-sznurowe': { opis: 'Akson idzie do istoty białej, zwykle dzieląc się w literę Y. Krótkie tworzą układ własny, długie – drogi do mózgowia.', zrodlo: 't. IV, s. 76' },
    'komorki-spoidlowe': { opis: 'Komórki sznurowe, których akson idzie do istoty białej po przeciwnej stronie.', zrodlo: 't. IV, s. 75–76' },
    'komorki-wewnetrzne': { opis: 'Akson rozgałęzia się w istocie szarej, najczęściej niedaleko ciała komórki – nie wychodzi do istoty białej.', zrodlo: 't. IV, s. 76' },
    'peczki-wlasne': { opis: 'Włókna własne rdzenia skupione tuż wokół istoty szarej, we wszystkich sznurach.', zrodlo: 't. IV, s. 90' },
  },
});
