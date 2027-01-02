// Obwód kory móżdżku: kiciaste → ziarniste → włókna poziome → gruszkowate, pnące wprost na gruszkowate, gruszkowate hamują jądra (t. IV, s. 209–214)
import { polaczenia } from '../rdzen/klocki.js';
import KORA from '../plytki/kora-mozdzku-warstwy.js';

export default polaczenia({
  id: 's-kora-mozdzku-obwod', tytul: 'Obwód kory móżdżku', la: 'cortex cerebelli', temat: ['kora-mozdzku'],
  plansza: { plytka: KORA, margines: 330 }, gdzie: { 'warstwa-drobinowa-kory-mozdzku': [104, 48], 'warstwa-zwojowa-kory-mozdzku': [104, 99], 'warstwa-ziarnista-kory-mozdzku': [104, 142], 'komorki-gruszkowate': [-42.6, 99, [9, 11]], 'komorki-koszyczkowe': [-62, 74.5, [5.5, 4]], 'komorki-gwiazdziste-male-kory-mozdzku': [-20.4, 30, [4.5, 4]], 'komorki-ziarniste-duze-kory-mozdzku': [-23, 122, [7, 5.5]], 'klebuszki-mozdzkowe': [16.5, 143.5, [9, 7]], 'komorki-ziarniste-male-kory-mozdzku': [4, 124, [3.4, 3.4]], 'jadra-mostu': [27, 254, 0], 'jadra-mozdzku': [-62, 254, 0], 'jadro-oliwki': [-30, 254, 0] }, tory: { 'wlokna-poziome-komorek-ziarnistych': [[4, 90], [3, 52], [-10, 42]], 'wlokna-pnace': [[-31, 172], [-32, 124]], 'wlokna-kiciaste': [[24, 196]] }, przez: { 'komorki-gruszkowate>jadra-mozdzku': [[-50, 130], [-60, 190]] },
  tabela: 1,
  uklad: `
    wlokna-poziome-komorek-ziarnistych = włókna poziome | komorki-koszyczkowe = komórki koszyczkowe |
    | | komorki-gwiazdziste-male-kory-mozdzku = komórki gwiaździste
    | |
    | komorki-gruszkowate = komórki gruszkowate |
    | |
    komorki-ziarniste-male-kory-mozdzku = komórki ziarniste małe | komorki-ziarniste-duze-kory-mozdzku = komórki ziarniste duże |
    klebuszki-mozdzkowe = kłębuszki móżdżkowe | |
    | |
    wlokna-kiciaste = włókna kiciaste | jadra-mozdzku = jądra móżdżku | wlokna-pnace = włókna pnące
    jadra-mostu = jądra mostu, rdzeń kręgowy | | jadro-oliwki = jądro oliwki
  `,
  ramki: {
    'warstwa-drobinowa-kory-mozdzku': ['wlokna-poziome-komorek-ziarnistych', 'komorki-koszyczkowe', 'komorki-gwiazdziste-male-kory-mozdzku'],
    'warstwa-zwojowa-kory-mozdzku': ['komorki-gruszkowate'],
    'warstwa-ziarnista-kory-mozdzku': ['komorki-ziarniste-male-kory-mozdzku', 'komorki-ziarniste-duze-kory-mozdzku', 'klebuszki-mozdzkowe'],
  },
  polaczenia: `
    jadra-mostu -> wlokna-kiciaste [z2 x3]
    wlokna-kiciaste -> klebuszki-mozdzkowe [z2 x3]
    klebuszki-mozdzkowe -> komorki-ziarniste-male-kory-mozdzku [z2 x3]
    komorki-ziarniste-male-kory-mozdzku -> wlokna-poziome-komorek-ziarnistych [z2 x3]
    wlokna-poziome-komorek-ziarnistych -> komorki-gruszkowate [z2 x3]
    jadro-oliwki -> wlokna-pnace [z2 x3]
    wlokna-pnace -> komorki-gruszkowate [z2 x3]
    komorki-gruszkowate -| jadra-mozdzku [z5 x4]
    wlokna-poziome-komorek-ziarnistych -> komorki-koszyczkowe [z2 x1]
    komorki-koszyczkowe -| komorki-gruszkowate [z5 x1]
    wlokna-poziome-komorek-ziarnistych -> komorki-gwiazdziste-male-kory-mozdzku [z2 x1]
    komorki-gwiazdziste-male-kory-mozdzku -| komorki-gruszkowate [z5 x1]
    komorki-ziarniste-duze-kory-mozdzku -| klebuszki-mozdzkowe [z5 x1]
  `,
  grupy: {
    'rdzen-kregowy': ['jadra-mostu'], 'droga-oliwkowo-mozdzkowa': ['wlokna-pnace'], 'komorki-gwiazdziste-duze-kory-mozdzku': ['komorki-ziarniste-duze-kory-mozdzku'],
    'komorki-horyzontalne-kory-mozdzku': ['warstwa-ziarnista-kory-mozdzku'], 'polaczenia-kory-mozdzku-z-jego-jadrami': ['jadra-mozdzku'], 'kora-mozdzku': ['warstwa-drobinowa-kory-mozdzku', 'warstwa-zwojowa-kory-mozdzku', 'warstwa-ziarnista-kory-mozdzku'],
  },
});
