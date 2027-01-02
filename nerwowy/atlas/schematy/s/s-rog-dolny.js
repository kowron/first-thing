// Róg dolny komory bocznej – dwie skośne ściany (t. IV, s. 340–341)
import { przekroj, pas } from '../rdzen/klocki.js';
import hipokamp from '../plytki/hipokamp.js';
import koniec from '../plytki/rog-dolny-koniec.js';

export default przekroj({
  id: 's-rog-dolny', tytul: 'Róg dolny', la: 'cornu inferius ventriculi lateralis', temat: ['rog-dolny-komory-bocznej'],
  siatka: 2,
  obok: [
    { p: hipokamp, napis: 'przekrój czołowy', pola: [
      ['sciana-gorno-boczna-rogu-dolnego-komory-bocznej', 'n1', pas([[-107, 22], [-108, -13], [-94, -39], [-65, -57], [-28, -60], [8, -53]], [3.4, 4, 4, 4, 4, 3]), { w: [-88, -46] }],
      ['sciana-dolno-przysrodkowa-rogu-dolnego-komory-bocznej', 'n3', pas([[-88, 22], [-84, -10], [-68, -27], [-42, -37], [-12, -31]], [3.4, 4, 4, 3.6, 3]), { w: [-74, -21] }],
    ] },
    { p: koniec, napis: 'dno z góry, przód u góry' },
  ],
});
