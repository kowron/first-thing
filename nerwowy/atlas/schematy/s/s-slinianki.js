// Drogi do trzech ślinianek – nerwem VII i nerwem IX (t. IV, s. 177, 183; t. V, s. 200–205, 213–223)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-slinianki', rodzina: 'droga', tytul: 'Drogi do ślinianek', la: null, temat: ['zwoj-podzuchwowy', 'zwoj-uszny'],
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
