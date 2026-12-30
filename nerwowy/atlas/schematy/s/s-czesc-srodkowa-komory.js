// Część środkowa komory bocznej – pięć tworów na dnie, od boku ku środkowi (t. IV, s. 334)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import komory from '../plytki/komory-strop.js';


export default przekroj({
  id: 's-czesc-srodkowa-komory', tytul: 'Część środkowa komory', la: 'pars centralis ventriculi lateralis', temat: ['czesc-srodkowa-komory-bocznej'],
  podklad: komory,
  pola: [
    ['sklepienie', 0, elipsa(11, -32, 10, 7), { w: [12, -33] }],
    ['trzon-jadra-ogoniastego', 0, elipsa(92, -38, 9, 9), { w: [92, -38], n: 'trzon jądra ogoniastego' }],
    ['sciana-gorna-czesci-srodkowej-komory-bocznej', 'n1', pas([[8, -68], [40, -70], [76, -68], [94, -60]], [4, 4, 4, 4]), { w: [62, -69] }],
    ['sciana-dolna-czesci-srodkowej-komory-bocznej', 'n3', pas([[12, -48], [30, -46], [50, -36], [68, -38], [82, -50], [96, -60]], [4, 4, 4, 4, 4, 4]), { w: [60, -37] }],
  ],
  dodaj: [['promienistosc-ciala-modzelowatego', 108, -82], ['tasma-sklepienia', 22, -30], ['tasma-naczyniowkowa', 44, -28], ['szczelina-naczyniowkowa', 24, -24]],
});
