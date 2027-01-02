// Gałęzie łączące – włókno wchodzi gałęzią białą i ma trzy drogi dalej (t. V, s. 10, 250–259)
import { polaczenia } from '../rdzen/klocki.js';
import KREGOSLUP from '../plytki/kregoslup-przekroj.js';

export default polaczenia({
  id: 's-galezie-laczace', rodzina: 'droga', tytul: 'Gałęzie łączące', la: 'rami communicantes', temat: ['galezie-laczace-biale'],
  plansza: { plytka: KREGOSLUP, margines: 220 }, gdzie: { 'jadro-posrednio-boczne': [13, 3, [3, 3.4]], 'zwoje-pnia-wspolczulnego': [94, 90, [9, 12]], 'zwoje-pnia-wspolczulnego#2': [112, 150, [7, 9]], 'zwoje-przedkregowe': [28, 158, [10, 6]] }, tory: { 'korzen-brzuszny': [[30, 12], [50, 14], [80, 10]], 'pien-nerwu-rdzeniowego': [[108, 6]], 'galezie-laczace-biale': [[107, 30], [102, 56]], 'galezie-laczace-szare': [[116, 66], [124, 40]], 'galaz-brzuszna-nerwu-rdzeniowego': [[134, 16], [186, 32]], 'galaz-oponowa-nerwu-rdzeniowego': [[92, 22], [72, 31]], 'galezie-miedzyzwojowe': [[104, 120]], 'nerw-trzewny-wiekszy': [[74, 130]] },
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
