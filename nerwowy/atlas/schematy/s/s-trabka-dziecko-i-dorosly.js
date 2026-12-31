// Trąbka słuchowa dziecka i dorosłego (t. V, s. 400, 427–431, 499)
import { narzad } from '../rdzen/klocki.js';
import dziecko from '../plytki/trabka-dziecko.js';
import dorosly from '../plytki/trabka-dorosly.js';

export default narzad({
  id: 's-trabka-dziecko-i-dorosly', tytul: 'Trąbka dziecka i dorosłego', la: 'tuba auditiva', temat: ['trabka-sluchowa'],
  siatka: 2,
  obok: [{ p: dziecko, skala: 1.1, napis: 'noworodek' }, { p: dorosly, skala: 1.1, napis: 'dorosły, ta sama podziałka' }],
});
