// Blaszka rdzenna dzieli wzgórze na grupy jąder (t. IV, s. 272–275)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import wzgorze from '../plytki/wzgorze-jadra.js';

export default przekroj({
  id: 's-wzgorze-blaszki', tytul: 'Blaszka rdzenna dzieli wzgórze', la: 'thalamus', temat: ['wzgorze'],
  siatka: 2,
  obok: [
    { p: wzgorze(false), napis: 'z góry, przód u góry', pola: [
      ['jadra-przednie-wzgorza', 'n1', [[-23, -87], [-6, -96], [13, -89], [13, -63], [-4, -40], [-21, -63]], { w: [-4, -74] }],
      ['jadro-przysrodkowe-wzgorza', 'n2', [[-32, -73], [-24, -60], [-9, -32], [-13, 4], [-4, 32], [-24, 52], [-43, 54], [-48, 24], [-46, -40]], { w: [-30, -8] }],
      ['jadra-boczne-wzgorza', 'n3', [[23, -84], [39, -62], [48, -24], [48, 24], [36, 52], [10, 32], [2, 0], [4, -30], [20, -55]], { w: [30, -10] }],
      ['jadra-poduszki', 'ws', [[-44, 66], [-22, 64], [4, 42], [33, 60], [8, 80], [-23, 86], [-42, 78]], { w: [-12, 74] }],
    ] },
    { p: wzgorze(true), napis: 'przekrój czołowy' },
  ],
});
