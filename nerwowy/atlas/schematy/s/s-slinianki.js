// Drogi do trzech ślinianek – nerwem VII i nerwem IX (t. IV, s. 177, 183; t. V, s. 200–205, 213–223)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';
import NARZADY from '../plytki/glowa-narzady.js';

export default polaczenia({
  id: 's-slinianki', rodzina: 'droga', tytul: 'Drogi do ślinianek', la: null, temat: ['zwoj-podzuchwowy', 'zwoj-uszny'],
  plansza: { plytka: GLOWA, margines: 250, kadr: [-34, 100, -100, 70], wstawki: [{ p: NARZADY, u: 0, v: 0, sk: 1, nakladka: 1 }] }, gdzie: { 'jadro-slinowe-gorne': [21, -1, [2.6, 3.4]], 'jadro-slinowe-dolne': [27, 12, [2.6, 3.4]], 'zwoj-podzuchwowy': [-40, 56, [3, 2.4]], 'zwoj-uszny': [-16, 24, [2.6, 3]], '~dolne': [-52, 76], '~uszna': [4, 46] }, tory: { 'nerw-posredni': [[17, 3], [9, 8]], 'struna-bebenkowa': [[7, 16], [5, 26], [-8, 32]], 'nerw-jezykowy': [[-20, 39], [-32, 50]], 'galezie-gruczolowe': [[-44, 65]], 'nerw-bebenkowy': [[18, 22], [11, 22]], 'splot-bebenkowy': [[5, 14]], 'nerw-skalisty-mniejszy': [[-4, 12], [-13, 15]], 'nerw-uszno-skroniowy': [[-12, 33]] },
  uklad: `
    jadro-slinowe-gorne [pw] | jadro-slinowe-dolne [pw]
    nerw-posredni | nerw-bebenkowy
    struna-bebenkowa | splot-bebenkowy
    nerw-jezykowy | nerw-skalisty-mniejszy
    zwoj-podzuchwowy [pw] | zwoj-uszny [pw]
    galezie-gruczolowe | nerw-uszno-skroniowy
    ~dolne = podżuchwowa i podjęzykowa | ~uszna = przyusznica
  `,
  polaczenia: `
    jadro-slinowe-gorne -> nerw-posredni [przyw x2]
    nerw-posredni -> struna-bebenkowa [przyw x2]
    struna-bebenkowa -> nerw-jezykowy [przyw x2]
    nerw-jezykowy -> zwoj-podzuchwowy [przyw x2]
    zwoj-podzuchwowy -> galezie-gruczolowe [przyw przer x2]
    galezie-gruczolowe -> ~dolne [przyw przer x2]
    jadro-slinowe-dolne -> nerw-bebenkowy [przyw x2]
    nerw-bebenkowy -> splot-bebenkowy [przyw x2]
    splot-bebenkowy -> nerw-skalisty-mniejszy [przyw x2]
    nerw-skalisty-mniejszy -> zwoj-uszny [przyw x2]
    zwoj-uszny -> nerw-uszno-skroniowy [przyw przer x2]
    nerw-uszno-skroniowy -> ~uszna [przyw przer x2]
  `,
});
