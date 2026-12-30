// Kto otwiera trąbkę słuchową (t. V, s. 429–432)
import { narzad } from '../rdzen/klocki.js';
import spoczynek from '../plytki/trabka-poprzeczna.js';
import lykanie from '../plytki/trabka-poprzeczna-lyk.js';
import ujscie from '../plytki/trabka-ujscie.js';

export default narzad({
  id: 's-trabka-sluchowa-miesnie', tytul: 'Kto otwiera trąbkę', la: 'tuba auditiva', temat: ['trabka-sluchowa'],
  obok: [{ p: spoczynek, napis: 'w spoczynku' }, { p: lykanie, napis: 'przy łykaniu' }, { p: ujscie, napis: 'ujście od gardła', skala: .9 }],
});
