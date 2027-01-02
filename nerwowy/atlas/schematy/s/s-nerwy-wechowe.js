// Nerwy węchowe (I) – od okolicy węchowej nosa przez blaszkę sitową do opuszki węchowej (t. V, s. 165–168)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerwy-wechowe', tytul: 'Nerwy węchowe (I)', la: 'nervi olfactorii', temat: ['nerwy-wechowe'],
  drzewo: `
    < okolica-wechowa-blony-sluzowej-nosa = okolica węchowa nosa [c1]
    nerwy-wechowe
      blaszka-sitowa [miejsce 1]
      opuszka-wechowa [zwoj]
        pasmo-wechowe > trójkąt węchowy [c4]
  `,
  bez: { 'nerw-koncowy': 'osobny, drobny nerw – nie należy do drogi węchowej' },
  karty: {
    'nerwy-wechowe': { opis: 'Neuryty komórek węchowych w cienkich pęczkach; 15–20 nerwów przechodzi przez otwory blaszki sitowej.', zrodlo: 't. V, s. 165–166' },
    'opuszka-wechowa': { opis: 'Tu włókna stykają się z komórkami mitralnymi w kłębuszkach węchowych; od tych komórek zaczyna się pasmo węchowe.', zrodlo: 't. V, s. 166–167' },
    'blaszka-sitowa': { opis: 'Nerwy z przegrody nosa idą przyśrodkowym szeregiem otworów, ze ściany bocznej – bocznym.', zrodlo: 't. V, s. 166' },
  },
});
