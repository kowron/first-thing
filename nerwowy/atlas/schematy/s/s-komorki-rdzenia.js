// Trzy rodzaje komórek rdzenia (i spoidłowe jako odmiana sznurowych): dokąd idzie akson (t. IV, s. 75–76, 90)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';

export default polaczenia({
  id: 's-komorki-rdzenia', tytul: 'Komórki rdzenia', la: 'neurocyti medullae spinalis', temat: ['komorki-nerwowe-rdzenia-kregowego'],
  plansza: { plytka: SZYJNY, margines: 260 }, klamra: ['komorki-nerwowe-rdzenia-kregowego'], przez: { 'komorki-spoidlowe>drogi-rdzeniowo-mozgowe#2': [[4, 17], [-24, 34], [-50, 62], [-84, 54]], 'komorki-sznurowe>drogi-rdzeniowo-mozgowe': [[74, -20], [98, 2]] }, gdzie: { 'komorki-korzeniowe': [76, 38, [8, 7]], 'komorki-sznurowe': [50, -40, [6, 5]], 'komorki-spoidlowe': [27, 12, [5, 4.4]], 'komorki-wewnetrzne': [42, -6, [5, 4.4]], 'peczki-wlasne': [90, -4, 0], 'drogi-rdzeniowo-mozgowe': [108, 22, 0], 'drogi-rdzeniowo-mozgowe#2': [-104, 26, 0], 'spoidlo-biale': [0, 17, 0] }, tory: { 'korzen-brzuszny': [[92, 66], [106, 94], [136, 124]], 'spoidlo-biale': [[0, 17]], 'peczki-wlasne': [[90, -4]], 'drogi-rdzeniowo-mozgowe': [[108, 22]], 'drogi-rdzeniowo-mozgowe#2': [[-104, 26]] },
  tabela: 1,
  uklad: `
    komorki-korzeniowe = komórka korzeniowa [komw] | | korzen-brzuszny = korzeń brzuszny, poza rdzeń [ruch]
    komorki-sznurowe = komórka sznurowa [komw] | | peczki-wlasne = pęczki własne (w górę i w dół rdzenia)
    | drogi-rdzeniowo-mozgowe#2 = drogi rdzeniowo-mózgowe drugiej strony | drogi-rdzeniowo-mozgowe = drogi rdzeniowo-mózgowe
    komorki-spoidlowe = komórka spoidłowa [komw] | spoidlo-biale = spoidło białe, na drugą stronę |
    komorki-wewnetrzne = komórka wewnętrzna [komk] | |
  `,
  ramki: { 'komorki-nerwowe-rdzenia-kregowego': ['komorki-korzeniowe', 'komorki-sznurowe', 'komorki-spoidlowe', 'komorki-wewnetrzne'] },
  polaczenia: `
    komorki-korzeniowe -> korzen-brzuszny [x3 ruch]
    komorki-sznurowe -> peczki-wlasne
    komorki-sznurowe -> drogi-rdzeniowo-mozgowe [x3]
    komorki-spoidlowe -> spoidlo-biale
    spoidlo-biale -> drogi-rdzeniowo-mozgowe#2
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
