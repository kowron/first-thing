// Jądra przedsionkowe – skąd dostają i dokąd wysyłają; droga do wzgórza nie została dokładnie stwierdzona (t. IV, s. 111–112, 181–182, 220, 249–250, 278)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadra-przedsionkowe-polaczenia', tytul: 'Jądra przedsionkowe', la: 'nuclei vestibulares', temat: ['jadra-przedsionkowe'],
  plansza: { na: 'mozdzek', margines: 215, dno: -72 }, kadr: [-80, 24], obrys: ['jadra-przedsionkowe'], gdzie: { mozdzek: [18, -44, -46, [3.4, 3, 2.4]], 'twor-siatkowaty': [3.4, -43, -57, [1.5, 2, 4]] },
  uklad: `
    | | jadra-nerwu-okoruchowego = jądra III, IV i VI
    mozdzek = móżdżek (najstarsza część) | jadro-brzuszne-posrednie = wzgórze: jądro brzuszne pośrednie |
    jadro-wierzchu | | |
    | jadro-przedsionkowe-gorne = górne | jadro-przedsionkowe-przysrodkowe = przyśrodkowe |
    | jadro-przedsionkowe-dolne = dolne | jadro-przedsionkowe-boczne = boczne |
    | |
    wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego = włókna korzeniowe n. VIII [czucie] | | twor-siatkowaty | rdzen-kregowy
  `,
  ramki: { 'jadra-przedsionkowe': ['jadro-przedsionkowe-gorne', 'jadro-przedsionkowe-przysrodkowe', 'jadro-przedsionkowe-dolne', 'jadro-przedsionkowe-boczne'] },
  polaczenia: `
    wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego -> jadra-przedsionkowe [x3 czucie]
    jadro-wierzchu -> jadra-przedsionkowe : droga-mozdzkowo-przedsionkowa [x2 1]
    jadra-przedsionkowe -> mozdzek : droga-przedsionkowo-mozdzkowa [x2 1]
    jadra-przedsionkowe -> jadra-nerwu-okoruchowego : droga-przedsionkowo-podluzna [x3 1]
    jadra-przedsionkowe -> jadro-brzuszne-posrednie : droga-przedsionkowo-wzgorzowa [x2 przer 1]
    jadra-przedsionkowe -> twor-siatkowaty : droga-przedsionkowo-siatkowa [1]
    jadro-przedsionkowe-boczne -> rdzen-kregowy : droga-przedsionkowo-rdzeniowa [x3 ruch 1]
  `,
  grupy: { 'konar-dolny-mozdzku': ['droga-przedsionkowo-mozdzkowa'], 'jadro-nerwu-bloczkowego': ['jadra-nerwu-okoruchowego'], 'jadro-nerwu-odwodzacego': ['jadra-nerwu-okoruchowego'], 'peczek-podluzny-przysrodkowy': ['droga-przedsionkowo-podluzna'], 'zwoj-przedsionkowy': ['wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego'], 'nerw-przedsionkowo-slimakowy': ['wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego'] },
  karty: {
    'droga-przedsionkowo-rdzeniowa': { opis: 'Głównie z jądra bocznego, częściowo z dolnego i przyśrodkowego. U człowieka nieliczne włókna.', zrodlo: 't. IV, s. 111–112' },
    'droga-przedsionkowo-mozdzkowa': { opis: 'Źródłem są jądra przedsionkowe, a także wprost zwój przedsionkowy; do móżdżku wchodzi konarem dolnym.', zrodlo: 't. IV, s. 182, 220' },
    'droga-przedsionkowo-podluzna': { opis: 'Przez twór siatkowaty do pęczka podłużnego przyśrodkowego obu stron – koordynacja mięśni oka, głowy i szyi.', zrodlo: 't. IV, s. 249–250' },
    'droga-przedsionkowo-wzgorzowa': { opis: 'Nie została dotąd dokładnie stwierdzona.', zrodlo: 't. IV, s. 182' },
    'droga-mozdzkowo-przedsionkowa': { opis: 'Wychodzi przede wszystkim z jądra wierzchu oraz z filogenetycznie najstarszej kory móżdżku.', zrodlo: 't. IV, s. 182, 222' },
  },
});
