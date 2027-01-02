// Droga tylna i przednia – dwa wejścia do móżdżku (t. IV, s. 102–104)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-rdzeniowo-mozdzkowe', rodzina: 'droga', tytul: 'Drogi rdzeniowo-móżdżkowe', la: 'tractus spinocerebellares', temat: ['drogi-rdzeniowo-mozdzkowe'],
  plansza: { na: 'mozdzek', margines: 215 }, kadr: [-92, 4], strona: { 'konar-gorny-mozdzku': 1, 'zaslona-rdzeniowa-gorna': 1 }, gdzie: { 'zwoj-rdzeniowy': [15, -52, -87, [1.7, 2, 1.7]], 'robak-mozdzku': [0, -58, -30, [3, 9, 5]], 'konar-gorny-mozdzku': [8.6, -44, -18.5], 'zaslona-rdzeniowa-gorna': [3.4, -47, -19.6], 'rog-tylny-rdzenia-kregowego': [3.8, -52, -87, [1.1, 1, 2]], 'jadro-piersiowe': [2.2, -50.5, -80, [1.1, 1, 2]] },
  uklad: `
    | robak-mozdzku |
    konar-dolny-mozdzku | | zaslona-rdzeniowa-gorna
    | | konar-gorny-mozdzku
    droga-rdzeniowo-mozdzkowa-tylna | | droga-rdzeniowo-mozdzkowa-przednia
    jadro-piersiowe | rog-tylny-rdzenia-kregowego |
    | zwoj-rdzeniowy [zwoj] |
  `,
  polaczenia: `
    zwoj-rdzeniowy -> rog-tylny-rdzenia-kregowego [czucie x3]
    rog-tylny-rdzenia-kregowego -> jadro-piersiowe [czucie x3]
    jadro-piersiowe -> droga-rdzeniowo-mozdzkowa-tylna [czucie x3]
    droga-rdzeniowo-mozdzkowa-tylna -> konar-dolny-mozdzku [czucie x3]
    konar-dolny-mozdzku -> robak-mozdzku [czucie x3]
    rog-tylny-rdzenia-kregowego -> droga-rdzeniowo-mozdzkowa-przednia [czucie x2]
    droga-rdzeniowo-mozdzkowa-przednia -> konar-gorny-mozdzku [czucie x2]
    konar-gorny-mozdzku -> zaslona-rdzeniowa-gorna [czucie x2]
    zaslona-rdzeniowa-gorna -> robak-mozdzku [czucie x2]
  `,
});
