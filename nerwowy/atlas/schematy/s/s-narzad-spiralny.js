// Narząd spiralny – komórki słuchowe i ich podpory (t. V, s. 449, 455, 462, 464–471, 473, 478, 480)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/narzad-spiralny.js';

export default narzad({
  id: 's-narzad-spiralny', tytul: 'Narząd spiralny', la: 'organum spirale', temat: ['narzad-spiralny'],
  podklad,
  pol: false,
  grupy: { 'komorki-podporowe-wewnetrzne': ['komorki-graniczne-wewnetrzne', 'komorki-falangowe-wewnetrzne'], 'komorki-podporowe-zewnetrzne': ['komorki-falangowe-zewnetrzne', 'komorki-graniczne-zewnetrzne'] },
  dodaj: [['zwoj-spiralny', -52, 22, { n: 'do zwoju spiralnego' }], ['otworki-nerwowe', -36, 16], ['pas-lukowaty', 12, 24], ['przestrzen-przytunelowa', 26, 4], ['tunel-zewnetrzny', 52, 5], ['trzecia-chlonka', 13, 10]],
});
