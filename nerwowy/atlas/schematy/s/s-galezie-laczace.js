// Gałęzie łączące – włókno wchodzi gałęzią białą i ma trzy drogi dalej (t. V, s. 10, 250–259)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-galezie-laczace', rodzina: 'droga', tytul: 'Gałęzie łączące', la: 'rami communicantes', temat: ['galezie-laczace-biale'],
  uklad: `
    jadro-posrednio-boczne [ws] | |
    korzen-brzuszny | | galaz-oponowa-nerwu-rdzeniowego
    pien-nerwu-rdzeniowego | | galaz-brzuszna-nerwu-rdzeniowego
    galezie-laczace-biale | | galezie-laczace-szare
    | zwoje-pnia-wspolczulnego [zwoj] |
    zwoje-pnia-wspolczulnego#2 = sąsiedni zwój pnia | | zwoje-przedkregowe [zwoj]
  `,
  polaczenia: `
    jadro-posrednio-boczne -> korzen-brzuszny [wspol x2]
    korzen-brzuszny -> pien-nerwu-rdzeniowego [wspol x2]
    pien-nerwu-rdzeniowego -> galezie-laczace-biale [wspol x2]
    galezie-laczace-biale -> zwoje-pnia-wspolczulnego [wspol x2]
    zwoje-pnia-wspolczulnego -> galezie-laczace-szare [wspol przer x2]
    galezie-laczace-szare -> galaz-brzuszna-nerwu-rdzeniowego [wspol przer x2]
    pien-nerwu-rdzeniowego -> galaz-oponowa-nerwu-rdzeniowego [am]
    zwoje-pnia-wspolczulnego -> zwoje-pnia-wspolczulnego#2 : galezie-miedzyzwojowe [wspol x2 1]
    zwoje-pnia-wspolczulnego -> zwoje-przedkregowe : nerw-trzewny-wiekszy [wspol x2 1]
  `,
});
