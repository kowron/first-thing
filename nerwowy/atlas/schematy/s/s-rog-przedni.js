// Róg przedni komory bocznej – trzy ściany (t. IV, s. 362–365)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import rog from '../plytki/rog-przedni-przekroj.js';

export default przekroj({
  id: 's-rog-przedni', tytul: 'Róg przedni', la: 'cornu anterius ventriculi lateralis', temat: ['rog-przedni-komory-bocznej'],
  podklad: rog,
  pola: [
    ['przegroda-przezroczysta', 'bi', pas([[0, -52], [0, -36], [0, -20]], [2.6, 2.6, 2.6]), { w: [0, -30] }],
    ['sciana-gorna-rogu-przedniego-komory-bocznej', 'n1', pas([[5, -52], [16, -59], [30, -70], [44, -81], [51, -82]], [5, 5, 5, 5, 4]), { w: [28, -69] }],
    ['sciana-przysrodkowa-rogu-przedniego-komory-bocznej', 'n3', pas([[3.5, -48], [3.5, -34], [4, -24], [14, -16], [20, -14]], [5, 5, 5, 4, 3]), { w: [4, -38] }],
    ['sciana-boczna-rogu-przedniego-komory-bocznej', 'n2', pas([[22, -17], [24, -30], [31, -46], [41, -60], [50, -77]], [5, 6, 6, 5, 4]), { w: [32, -48] }],
  ],
  dodaj: [['glowa-jadra-ogoniastego', 44, -34], ['otwor-miedzykomorowy', 6, -21], ['kolano-ciala-modzelowatego', 14, -74], ['promienistosc-ciala-modzelowatego', 46, -96], ['peczek-podspoidlowy', 56, -76], ['blaszki-przegrody-przezroczystej', 1, -44], ['jama-przegrody-przezroczystej', 0, -22]],
});
