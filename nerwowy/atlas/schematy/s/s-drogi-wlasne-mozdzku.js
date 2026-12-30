// Drogi własne móżdżku – włókna, które z niego nie wychodzą (t. IV, s. 218). Przebieg i położenie spoideł orientacyjne.
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import mozdzek from '../plytki/mozdzek-czolowy.js';

const w = (cel, b, pkt, gr, znak, o) => [cel, b, pas(pkt, pkt.map(() => gr)), { w: znak, cienkie: 1, ...o }];

export default przekroj({
  id: 's-drogi-wlasne-mozdzku', tytul: 'Drogi własne móżdżku', la: null, temat: ['drogi-wlasne-mozdzku'],
  podklad: mozdzek,
  bez: ['jadro-zebate', 'jadro-wierzchu'],
  pola: [
    w('wlokna-kojarzeniowe-mozdzku', 'ws', [[70, -30], [74, -20], [84, -18], [90, -28]], 2.6, [78, -19]),
    w(0, 'ws', [[92, -6], [86, 2], [92, 12], [102, 8]], 2.6),
    w(0, 'ws', [[46, -36], [52, -22], [78, -12], [100, -12]], 2.6),
    w('spoidlo-przednio-gorne-mozdzku', 'n1', [[-68, -24], [-40, -22], [-16, -13], [0, -11], [16, -13], [40, -22], [68, -24]], 3.6, [-38, -21]),
    w('spoidlo-tylno-dolne-mozdzku', 'n3', [[-74, 24], [-46, 24], [-18, 17], [0, 15], [18, 17], [46, 24], [74, 24]], 3.6, [-44, 24]),
    w('polaczenia-kory-mozdzku-z-jego-jadrami', 'cz', [[-104, -16], [-82, -8], [-68, -2], [-60, 0]], 2.6, [-92, -11]),
    w(0, 'cz', [[-96, 28], [-76, 18], [-58, 12]], 2.6),
    w(0, 'cz', [[-48, -40], [-48, -24], [-46, -10]], 2.6),
    w(0, 'cz', [[-6, -26], [-9, -12], [-9, 3]], 2.6),
    w('polaczenia-miedzy-jadrami-mozdzku', 'ru', [[15, 8], [24, 7], [33, 5]], 3, [24, 7]),
    ['wlokna-spoidlowe-mozdzku', 0, elipsa(14, -12, 4, 4), { w: [14, -13] }],
  ],
  dodaj: [['jadro-zebate', 48, 19], ['jadro-wierzchu', 9, 8], ['drogi-wlasne-mozdzku', 56, -26], ['robak-mozdzku', 0, 28], ['polkule-mozdzku', -88, 34]],
});
