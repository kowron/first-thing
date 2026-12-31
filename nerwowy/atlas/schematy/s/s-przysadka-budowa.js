// Przysadka: dwa płaty z dwóch zawiązków. Sąsiedztwo: t. IV, s. 264–265; części płatów z wiedzy ogólnej.
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import przysadka from '../plytki/przysadka-os.js';

export default przekroj({
  id: 's-przysadka-budowa', tytul: 'Przysadka i jej płaty', la: 'hypophysis', temat: ['przysadka'],
  podklad: przysadka,
  pola: [
    ['plat-przedni-przysadki', 'n1', pas([[-52, 6], [-56, 28], [-40, 50], [-14, 58], [4, 54]], Array(5).fill(3.4)), { w: [-48, 40], cienkie: 1 }],
    ['plat-tylny-przysadki', 0, [[10, -6], [28, -6], [42, 8], [42, 30], [30, 46], [14, 48], [10, 30], [7, 8]], { w: [34, 24] }],
    ['czesc-glowna-plata-przedniego-przysadki', 0, elipsa(-24, 18, 21, 22), { w: [-24, 18] }],
    ['czesc-posrednia-plata-przedniego-przysadki', 0, pas([[2, -2], [5, 18], [8, 36], [10, 44]], [7, 7, 7, 6]), { w: [6, 34] }],
    ['czesc-guzowa-plata-przedniego-przysadki', 0, pas([[-10, -10], [-9, -22], [-3, -36]], [9, 8, 7]), { w: [-9, -26] }],
    ['lejek', 0, pas([[2, -44], [4, -34], [6, -30]], [11, 9, 9]), { w: [3, -38] }],
    ['szypula-przysadki', 0, pas([[6, -26], [10, -14], [15, -8]], [11, 11, 12]), { w: [10, -16] }],
    ['guz-popielaty', 0, elipsa(24, -54, 14, 7, 10), { w: [24, -54] }],
    ['przepona-siodla', 0, pas([[-58, -12], [-24, -18]], [9, 8]), { w: [-46, -14] }],
    ['skrzyzowanie-wzrokowe', 0, elipsa(-42, -56, 15, 10, -18), { w: [-42, -56] }],
    ['ciala-suteczkowate', 0, elipsa(52, -58, 14, 13), { w: [52, -58] }],
    ['komora-trzecia', 0, elipsa(-2, -78, 9, 11), { w: [-2, -78] }],
    ['zachylek-lejka', 0, elipsa(1, -48, 5, 5), { w: [1, -48] }],
    ['bruzda-guzowo-lejkowa', 'n3', elipsa(11, -40, 2.6, 2.6), { w: [11, -40] }],
    ['przysadka', 0, elipsa(-40, 30, 6, 6), { w: [-40, 30] }],
  ],
});
