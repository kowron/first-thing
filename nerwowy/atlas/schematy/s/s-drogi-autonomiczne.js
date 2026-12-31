// Z pnia i podwzgórza do ośrodków autonomicznych rdzenia (t. IV, s. 110, 120)
import { polaczenia } from '../rdzen/klocki.js';
import RDZEN from '../plytki/rdzen-wzdluz.js';
import PIEN from '../plytki/wolumen/pien-od-tylu.js';

export default polaczenia({
  id: 's-drogi-autonomiczne', rodzina: 'droga', tytul: 'Rozkazy dla narządów', la: null, temat: ['drogi-ukladu-autonomicznego'],
  plansza: { plytka: RDZEN, margines: 300, wstawki: [{ p: PIEN, u: 0, v: -338, sk: .42, miejsca: { podwzgorze: [-20, 34, [17, 26]], 'twor-siatkowaty': [-30, 236, [13, 62], 4] } }] }, gdzie: { 'osrodek-rzeskowo-rdzeniowy': [-9, -34, [2.8, 8]], 'jadro-posrednio-boczne': [-9, 10, [2.6, 30]], 'jadro-krzyzowe-przywspolczulne': [-8, 80, [2.8, 8]], 'wlokna-przedzwojowe': [-52, 24, 0], 'sznur-boczny': [-17, -70] }, tory: { 'drogi-ukladu-autonomicznego': [[-13, -200], [-17, -120], [-17, -40], [-16, 30], [-13, 86]], 'wlokna-przedzwojowe': [[-52, 24]] },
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
