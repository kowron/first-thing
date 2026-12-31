// Sześć warstw ciała kolankowatego bocznego (t. IV, s. 280–281)
import { narzad, elipsa } from '../rdzen/klocki.js';
import tyl from '../plytki/miedzymozgowie-tyl.js';
import warstwy from '../plytki/cialo-kolankowate-boczne.js';

export default narzad({
  id: 's-kolankowate-warstwy', tytul: 'Warstwy ciała kolankowatego bocznego', la: 'corpus geniculatum laterale', temat: ['cialo-kolankowate-boczne'],
  siatka: 2,
  obok: [
    { p: { ...tyl, ramka: [54, -13, 84, 17] }, skala: .9, napis: 'gdzie leży', pola: [], bez: ['promienistosc-wzrokowa', 'pasmo-wzrokowe', 'cialo-kolankowate-boczne', 'warstwa-niepewna'] },
    { p: warstwy, skala: 1.35, napis: 'ciemniejsze – z oka przeciwnego, jaśniejsze – z oka tej samej strony' },
  ],
});
