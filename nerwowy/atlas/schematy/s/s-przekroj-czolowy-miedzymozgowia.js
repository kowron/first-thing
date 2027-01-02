// Przekrój czołowy międzymózgowia na wysokości ciał suteczkowatych (t. IV, s. 261–300). Granice jąder orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import przekrojPol from '../plytki/miedzymozgowie-suteczkowate.js';

export default przekroj({
  id: 's-przekroj-czolowy-miedzymozgowia', tytul: 'Przez ciała suteczkowate', la: 'diencephalon', temat: ['wzgorze'],
  podklad: przekrojPol,
  pola: [
    ['ciala-suteczkowate', 'sz', elipsa(9, 33, 7, 6), { w: [9, 33] }],
    ['jadro-przysrodkowe-wzgorza', 'n1', elipsa(13, -36, 8, 11, -10), { w: [12, -36] }],
    ['jadra-boczne-wzgorza', 'n3', elipsa(36, -33, 9, 13, -15), { w: [37, -33] }],
    ['blaszka-rdzenna-wewnetrzna-wzgorza', 'bi', pas([[18, -55], [23, -42], [23, -30], [28, -20]], [2, 2.6, 2.4, 1.8]), { w: [23, -25], cienkie: 1 }],
    ['zrost-miedzywzgorzowy', 'sz', elipsa(0, -28, 6, 5), { w: [0, -28] }],
    ['trzon-sklepienia', 0, elipsa(6, -63, 6, 4.5), { w: [6, -63] }],
    ['torebka-wewnetrzna', 0, pas([[72, -52], [62, -30], [52, -4], [44, 12]], [8, 9, 9, 7]), { w: [60, -20] }],
  ],
  dodaj: [['prazek-rdzenny-wzgorza', 8, -52], ['tasma-wzgorza', 6, -48], ['warstwa-obwodowa-wzgorza', 40, -54], ['blaszka-rdzenna-zewnetrzna-wzgorza', 46, -26], ['jadro-siatkowate-wzgorza', 50, -30],
    ['istota-szara-srodkowa-wzgorza', 3, -40], ['niskowzgorze', 34, 8], ['peczek-wzgorzowy', 30, -8], ['peczek-soczewkowy', 38, 4], ['pole-tylne-podwzgorza', 12, 12], ['jadra-przedsuteczkowe', 16, 26],
    ['jadro-suteczkowe-przysrodkowe', 7, 32], ['jadro-suteczkowe-boczne', 14, 33], ['jadro-guzowo-suteczkowe', 18, 22], ['tasma-sklepienia', 18, -66], ['czesc-srodkowa-komory-bocznej', 26, -76],
    ['trzon-jadra-ogoniastego', 52, -80], ['zyla-wzgorzowo-prazkowiowa', 40, -68], ['splot-naczyniowkowy-komory-bocznej', 22, -68], ['tkanka-naczyniowkowa-komory-trzeciej', 4, -54], ['splot-naczyniowkowy-komory-trzeciej', 3, -15], ['galka-blada', 76, -24], ['tasma-naczyniowkowa', 26, -62]],
});
