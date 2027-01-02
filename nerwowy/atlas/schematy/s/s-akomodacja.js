// Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt (t. V, s. 520, 525, 546, 551–553)
import { narzad } from '../rdzen/klocki.js';
import daleko from '../plytki/oko-przod.js';
import blisko from '../plytki/oko-przod-bliz.js';

export default narzad({
  id: 's-akomodacja', tytul: 'Daleko i blisko', la: 'corpus ciliare', temat: ['cialo-rzeskowe'],
  obok: [{ p: daleko, napis: 'patrzę daleko' }, { p: blisko, napis: 'patrzę blisko' }],
});
