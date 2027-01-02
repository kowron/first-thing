// Sześć warstw kory i dwie odmiany heterotypowe (t. IV, s. 346–348)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import szesc from '../plytki/kora-mozgu-warstwy.js';
import odmiana from '../plytki/kora-mozgu-odmiany.js';

export default narzad({
  id: 's-warstwy-kory', tytul: 'Sześć warstw kory', la: 'neocortex', temat: ['kora-nowa'],
  siatka: 3,
  obok: [
    { p: szesc, napis: 'homotypowa: sześć warstw', pola: [
      ['kora-homotypowa', 0, elipsa(-86, 80, 8, 8), { w: [-86, 80] }],
      ['komorki-martinottiego', 'n3', pas([[-58, 196], [-57, 150], [-60, 100], [-56, 50], [-58, 16]], [2.6, 2, 1.8, 1.8, 2.6]), { w: [-58, 192], cienkie: 1 }],
      [0, 'n3', elipsa(-58, 196, 5, 4.4)],
    ] },
    { p: odmiana(false), napis: 'ruchowa', pola: [['kora-heterotypowa', 0, elipsa(0, 196, 9, 9), { w: [0, 196] }]] },
    { p: odmiana(true), napis: 'czuciowa' },
  ],
});
