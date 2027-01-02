// Z mostu przyśrodkowa, z rdzenia przedłużonego boczna (t. IV, s. 110, 160–170)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-drogi-siatkowo-rdzeniowe', rodzina: 'droga', tytul: 'Drogi siatkowo-rdzeniowe', la: 'tractus reticulospinales', temat: ['drogi-siatkowo-rdzeniowe'],
  plansza: 'pien', kadr: [-94, -14], obrys: ['twor-siatkowaty'],
  uklad: `
    czesc-torujaca-tworu-siatkowatego = część torująca / (most) | | czesc-hamujaca-tworu-siatkowatego = część hamująca / (rdzeń przedłużony)
    | |
    droga-siatkowo-rdzeniowa-przysrodkowa | | droga-siatkowo-rdzeniowa-boczna
    | neurony-posredniczace |
    | jadra-ruchowe |
  `,
  polaczenia: `
    czesc-torujaca-tworu-siatkowatego -> droga-siatkowo-rdzeniowa-przysrodkowa [ruch x3]
    czesc-hamujaca-tworu-siatkowatego -> droga-siatkowo-rdzeniowa-boczna [z4 x3]
    droga-siatkowo-rdzeniowa-przysrodkowa -> neurony-posredniczace [ruch x3]
    droga-siatkowo-rdzeniowa-boczna -| neurony-posredniczace [z4 x3]
    neurony-posredniczace -> jadra-ruchowe [ruch x3]
  `,
  ramki: { 'twor-siatkowaty': ['czesc-torujaca-tworu-siatkowatego', 'czesc-hamujaca-tworu-siatkowatego'], 'sznur-przedni': ['droga-siatkowo-rdzeniowa-przysrodkowa'], 'sznur-boczny': ['droga-siatkowo-rdzeniowa-boczna'] },
});
