// Skóra w przekroju – naskórek, skóra właściwa, tkanka podskórna (t. V, s. 302–303, 319–329)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';

export default narzad({
  id: 's-skora-warstwy', tytul: 'Skóra w przekroju', la: 'cutis', temat: ['skora', 'powloka-wspolna'],
  warstwy: `
    naskorek:
      warstwa-zrogowaciala 12 naskorek wlokna
      warstwa-jasna 6 szklo
      warstwa-ziarnista 8 skora kropki
      warstwa-kolczysta 16 skora komorki
      warstwa-podstawna 10 naskorek slupki fala
    skora-wlasciwa:
      warstwa-brodawkowa 20 laczna
      warstwa-podbrodawkowa 14 laczna wlokna
      warstwa-siateczkowata 56 laczna wlokna
    tkanka-podskorna 64 tluszcz zraziki
    powiez-powierzchowna 10 wlokno wlokna
  `,
  pola: [
    ['wlosy', 'wlos', pas([[-32, -16], [-41, 30], [-58, 128]], [3, 4, 9])],
    ['miesien-przywlosowy', 'miesien', pas([[22, 70], [-2, 98], [-42, 122]], 6)],
    ['gruczoly-lojowe', 'gruczol', elipsa(-34, 84, 7, 13, 12), { wz: 'zraziki' }],
    ['gruczoly-potowe', 'gruczol', pas([[40, 2], [36, 30], [44, 60], [38, 100], [42, 150], [32, 166], [44, 178], [56, 166], [46, 160]], 5)],
  ],
  dodaj: [['brodawki-skory', 14, 66]],
});
