// Z pnia i podwzgórza do ośrodków autonomicznych rdzenia (t. IV, s. 110, 120)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-autonomiczne', rodzina: 'droga', tytul: 'Rozkazy dla narządów', la: null, temat: ['drogi-ukladu-autonomicznego'],
  uklad: `
    podwzgorze | | twor-siatkowaty
    | drogi-ukladu-autonomicznego |
    osrodek-rzeskowo-rdzeniowy [ws] | jadro-posrednio-boczne [ws] | jadro-krzyzowe-przywspolczulne [pw]
    | wlokna-przedzwojowe |
  `,
  polaczenia: `
    podwzgorze -> drogi-ukladu-autonomicznego [wspol przer x2]
    twor-siatkowaty -> drogi-ukladu-autonomicznego [z2 x2]
    drogi-ukladu-autonomicznego -> osrodek-rzeskowo-rdzeniowy [wspol x2]
    drogi-ukladu-autonomicznego -> jadro-posrednio-boczne [wspol x2]
    drogi-ukladu-autonomicznego -> jadro-krzyzowe-przywspolczulne [przyw x2]
    osrodek-rzeskowo-rdzeniowy -> wlokna-przedzwojowe [wspol x2]
    jadro-posrednio-boczne -> wlokna-przedzwojowe [wspol x2]
    jadro-krzyzowe-przywspolczulne -> wlokna-przedzwojowe [przyw x2]
  `,
  ramki: { 'sznur-boczny': ['drogi-ukladu-autonomicznego'] },
});
