// Róg boczny – skąd wychodzi układ współczulny (t. IV, s. 69, 71, 73, 79–80, 116–119; t. V, s. 254–256)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import podklad from '../plytki/rdzen-piersiowy.js';

export default przekroj({
  id: 's-rog-boczny-rdzenia', tytul: 'Róg boczny i układ współczulny', la: null, temat: ['istota-szara-posrednia'],
  podklad,
  pola: [
    ['zwoje-pnia-wspolczulnego', 'zwoj', elipsa(150, 74, 14, 17), { w: [150, 74] }],
    ['galezie-laczace-biale', 'nerw', pas([[98, 82], [116, 94], [138, 86]], 3.6), { w: [118, 93] }],
  ],
  grupy: { 'osrodki-wspolczulne-rdzenia-kregowego': ['rog-boczny-rdzenia-kregowego', 'jadro-posrednio-boczne'], 'osrodek-rzeskowo-rdzeniowy': ['rog-boczny-rdzenia-kregowego'] },
  dodaj: [['wlokna-przedzwojowe', 66, 58]],
});
