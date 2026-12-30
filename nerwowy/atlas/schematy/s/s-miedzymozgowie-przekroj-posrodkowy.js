// Międzymózgowie w przekroju pośrodkowym (t. IV, s. 260, 268–272, 367). Domalowane drobne twory w położeniu orientacyjnym.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import posrodek from '../plytki/miedzymozgowie-posrodkowe.js';

export default przekroj({
  id: 's-miedzymozgowie-przekroj-posrodkowy', tytul: 'Międzymózgowie od środka', la: 'diencephalon', temat: ['miedzymozgowie'],
  podklad: posrodek,
  pola: [
    ['zrost-miedzywzgorzowy', 'sz', elipsa(48, -22, 9, 7), { w: [48, -22] }],
    ['bruzda-podwzgorzowa', 'sz2', pas([[11, -13], [28, -2], [52, -1], [74, -2], [88, -3]], [1.6, 2.4, 2.4, 1.8, 1]), { w: [34, -2], cienkie: 1 }],
    ['otwor-miedzykomorowy', 'jama', elipsa(9, -23, 4, 6.5, 20), { w: [9, -23] }],
    ['blaszka-krancowa', 'bi', pas([[1, 4], [-3, 18], [-2, 32], [-2, 40]], [3, 2.6, 2.4, 2.6]), { w: [-3, 24] }],
    ['skrzyzowanie-wzrokowe', 'nerw', elipsa(0, 47, 8, 5.5, -15), { w: [0, 47] }],
    ['przysadka', 'gruczol', elipsa(15, 79, 12, 9), { w: [15, 79] }],
    ['lejek', 'pk', pas([[14, 50], [14, 62], [15, 71]], [6, 3.4, 3.4]), { w: [14, 61] }],
    ['ciala-suteczkowate', 'sz', elipsa(43, 32, 7, 6), { w: [43, 32] }],
    ['splot-naczyniowkowy-komory-trzeciej', 'splot', pas([[14, -30], [30, -44], [52, -48], [70, -40], [84, -30]], [2, 3, 3, 3, 2]), { w: [62, -45] }],
  ],
  dodaj: [['komora-trzecia', 30, -10], ['poduszka-wzgorza', 74, -32], ['prazek-rdzenny-wzgorza', 40, -40], ['trojkat-uzdeczki', 82, -24], ['spoidlo-uzdeczek', 92, -22], ['spoidlo-tylne', 90, -9],
    ['guz-popielaty', 27, 46], ['wejscie-do-wodociagu-mozgu', 80, 1], ['wodociag-mozgu', 112, 16], ['blaszka-pokrywy', 120, 4], ['zachylek-wzrokowy', -1, 38], ['zachylek-lejka', 14, 50],
    ['zachylek-szyszynkowy', 96, -16], ['slup-sklepienia', 2, -30], ['trzon-sklepienia', 36, -58], ['przegroda-przezroczysta', 2, -62]],
});
