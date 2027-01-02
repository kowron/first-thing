// Ciałka czuciowe z bliska – co jest w torebce (t. V, s. 364–369)
import { narzad } from '../rdzen/klocki.js';
import cialka from '../plytki/cialka-czuciowe.js';
import skala from '../plytki/cialka-skala.js';

export default narzad({
  id: 's-cialka-czuciowe-z-bliska', tytul: 'Ciałka czuciowe', la: 'corpuscula nervosa terminalia', temat: ['zakonczenia-nerwowe-otorbione'],
  siatka: 2,
  obok: [{ p: cialka, napis: 'na swoich miejscach w skórze, powiększone' }, { p: skala, skala: 1.1, napis: 'prawdziwe wielkości' }],
  grupy: { 'zakonczenia-nerwowe-otorbione': ['cialka-dotykowe', 'kolby-koncowe', 'cialka-bulawkowate', 'cialka-ruffiniego', 'cialka-blaszkowate', 'cialka-nerwowe-plciowe'] },
});
