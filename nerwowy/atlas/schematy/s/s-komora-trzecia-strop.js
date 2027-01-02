// Strop komory trzeciej – tkanka naczyniówkowa i splot (t. IV, s. 334–338)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import komory from '../plytki/komory-strop.js';

export default przekroj({
  id: 's-komora-trzecia-strop', tytul: 'Strop komory trzeciej', la: 'ventriculus tertius', temat: ['komora-trzecia'],
  podklad: komory,
  pola: [
    ['zyla-wewnetrzna-mozgu', 0, elipsa(7, -19, 5.4, 5), { w: [7, -19] }],
    ['tasma-naczyniowkowa', 0, elipsa(42, -24, 5, 4), { w: [42, -24] }],
  ],
  dodaj: [['sciana-gorna-komory-trzeciej', 0, -17], ['tasma-sklepienia', 22, -30], ['szczelina-naczyniowkowa', 26, -24], ['zachylek-nadszyszynkowy', -3, -16], ['prazek-rdzenny-wzgorza', 13, -14], ['galaz-naczyniowkowa-tylna-przysrodkowa', -5, -20], ['galaz-naczyniowkowa-tylna-boczna', -36, -34], ['otwor-miedzykomorowy', -6, -30]],
});
