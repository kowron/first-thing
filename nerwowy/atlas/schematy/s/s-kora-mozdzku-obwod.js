// Obwód kory móżdżku: kiciaste → ziarniste → włókna poziome → gruszkowate, pnące wprost na gruszkowate, gruszkowate hamują jądra (t. IV, s. 209–214)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-kora-mozdzku-obwod', tytul: 'Obwód kory móżdżku', la: 'cortex cerebelli', temat: ['kora-mozdzku'],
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
