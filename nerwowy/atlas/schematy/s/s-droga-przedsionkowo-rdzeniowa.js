// Boczna po tej samej stronie, przyśrodkowa skrzyżowana (t. IV, s. 108–109)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-droga-przedsionkowo-rdzeniowa', rodzina: 'droga', tytul: 'Droga przedsionkowo-rdzeniowa', la: 'tractus vestibulospinalis', temat: ['droga-przedsionkowo-rdzeniowa'],
  plansza: 'pien', kadr: [-90, -30], klamra: ['sznur-przedni'], gdzie: { 'neurony-posredniczace': [3.4, -47, -83, [1.3, 1.3, 2.4]], 'neurony-posredniczace#2': [3.4, -47, -83, [1.3, 1.3, 2.4]], '~e': [16, -47, -84], '~h': [-16, -47, -84] },
  uklad: `
    jadro-przedsionkowe-boczne | jadro-przedsionkowe-dolne | jadro-przedsionkowe-przysrodkowe
    droga-przedsionkowo-rdzeniowa-boczna | | droga-przedsionkowo-rdzeniowa-przysrodkowa
    neurony-posredniczace | | neurony-posredniczace#2
    ~e = prostowniki mocniej, / ta sama strona | | ~h = prostowniki słabiej, / druga strona
  `,
  polaczenia: `
    jadro-przedsionkowe-boczne -> droga-przedsionkowo-rdzeniowa-boczna [ruch x3]
    jadro-przedsionkowe-przysrodkowe -> droga-przedsionkowo-rdzeniowa-przysrodkowa [z4 x2]
    jadro-przedsionkowe-dolne -> droga-przedsionkowo-rdzeniowa-przysrodkowa [z4 x2]
    droga-przedsionkowo-rdzeniowa-boczna -> neurony-posredniczace [ruch x3]
    droga-przedsionkowo-rdzeniowa-przysrodkowa -> neurony-posredniczace#2 [z4 x2]
    neurony-posredniczace -> ~e [ruch x3]
    neurony-posredniczace#2 -| ~h [z4 x2]
  `,
  ramki: { 'sznur-przedni': ['droga-przedsionkowo-rdzeniowa-boczna', 'droga-przedsionkowo-rdzeniowa-przysrodkowa'] },
});
