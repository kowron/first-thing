// Naskórek: warstwy od dna do powierzchni (t. V, s. 319–324, 312)
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import naskorek from '../plytki/naskorek.js';

export default narzad({
  id: 's-naskorek-warstwy', tytul: 'Warstwy naskórka', la: 'epidermis', temat: ['naskorek'],
  podklad: naskorek,
  pola: [
    ['warstwa-rozrodcza-naskorka', 'n1', pas([[97, 74], [99, 100], [97, 140]], [5, 5, 5]), { w: [97, 118], cienkie: 1 }],
    ['warstwa-zrogowaciala', 'n3', pas([[97, -2], [99, 16], [97, 36]], [5, 5, 5]), { w: [97, 20], cienkie: 1 }],
    ['lakotki-dotykowe', 'nerw', elipsa(24, 124, 5, 2.6), { w: [24, 124] }],
    ['naskorek', 0, elipsa(-92, 60, 5, 5), { w: [-92, 60] }],
  ],
});
