// Trzy rodzaje gruczołów skóry – potowy, wielki kłębkowaty, łojowy (t. V, s. 331–338)
import { narzad, elipsa, pas } from '../rdzen/klocki.js';
import podklad from '../plytki/skora.js';

export default narzad({
  id: 's-gruczoly-skory', tytul: 'Gruczoły skóry', la: 'glandulae cutis', temat: ['gruczoly-skory'],
  podklad,
  pola: [['wielkie-gruczoly-klebkowate', 'gruczol', [elipsa(-18, 186, 13, 10), pas([[-20, 178], [-30, 150], [-40, 110], [-47, 72]], 3.2)], { w: [-18, 188] }]],
});
