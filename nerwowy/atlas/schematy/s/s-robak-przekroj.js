// Drzewo życia: robak przecięty pośrodku – płaciki i szczeliny (t. IV, s. 198–200, 204)
import { przekroj, pas } from '../rdzen/klocki.js';
import robak from '../plytki/robak.js';

export default przekroj({
  id: 's-robak-przekroj', tytul: 'Robak przecięty pośrodku', la: 'vermis cerebelli', temat: ['robak-mozdzku'],
  podklad: robak,
  bez: ['wierzch', 'splot-naczyniowkowy-komory-czwartej'],
  pola: [
    ['pien-pionowy-ciala-rdzennego-robaka', 'n1', pas([[-6, -5], [-1, -18], [4, -30], [9, -48]], [6, 5.4, 5, 4]), { w: [3, -28] }],
    ['pien-poziomy-ciala-rdzennego-robaka', 'n3', pas([[0, 3], [16, 2], [32, 1], [44, -1]], [6, 5.4, 5, 4]), { w: [22, 2] }],
    ['szczelina-pozioma-mozdzku', 0, pas([[86, -11], [62, -8], [34, -2]], 4), { w: [78, -10] }],
    ['szczelina-zapiramidowa', 0, pas([[60, 45], [40, 32], [20, 14]], 4), { w: [52, 40] }],
    ['szczelina-tylno-boczna', 0, pas([[-27, 41], [-18, 24], [-8, 10]], 4), { w: [-23, 33] }],
    ['szczelina-przedsrodkowa', 0, pas([[-27, -37], [-20, -22], [-12, -8]], 4), { w: [-24, -30] }],
    ['szczelina-zasrodkowa', 0, pas([[-6, -68], [-4, -44], [-4, -18]], 4), { w: [-5, -52] }],
  ],
  dodaj: [['kora-mozdzku', 68, -44], ['blaszki-biale', 46, -36]],
});
