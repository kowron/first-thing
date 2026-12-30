// Droga tylna i przednia – dwa wejścia do móżdżku (t. IV, s. 102–104)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-rdzeniowo-mozdzkowe', rodzina: 'droga', tytul: 'Drogi rdzeniowo-móżdżkowe', la: 'tractus spinocerebellares', temat: ['drogi-rdzeniowo-mozdzkowe'],
  uklad: `
    | robak-mozdzku |
    konar-dolny-mozdzku | | konar-gorny-mozdzku
    | | zaslona-rdzeniowa-gorna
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
    droga-rdzeniowo-mozdzkowa-przednia -> zaslona-rdzeniowa-gorna [czucie x2]
    zaslona-rdzeniowa-gorna -> konar-gorny-mozdzku [czucie x2]
    konar-gorny-mozdzku -> robak-mozdzku [czucie x2]
  `,
});
