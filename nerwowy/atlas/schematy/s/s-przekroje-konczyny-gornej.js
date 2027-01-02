// Ramię i przedramię w przekroju – gdzie leży nerw (t. V, s. 47, 52–55, 62–63, 72–73, 79)
import { przekroj } from '../rdzen/klocki.js';
import ramiePrzekroj from '../plytki/ramie-przekroj.js';
import przedramiePrzekroj from '../plytki/przedramie-przekroj.js';

export default przekroj({
  id: 's-przekroje-konczyny-gornej', tytul: 'Ramię i przedramię w przekroju', la: null, temat: ['nerw-promieniowy'],
  obok: [{ p: ramiePrzekroj, napis: 'ramię' }, { p: przedramiePrzekroj, napis: 'przedramię' }],
  grupy: {
    'nerw-skorny-przysrodkowy-przedramienia': ['galaz-przednia-nerwu-skornego-przysrodkowego-przedramienia', 'galaz-lokciowa-nerwu-skornego-przysrodkowego-przedramienia'],
    'nerw-skorny-boczny-przedramienia': ['galaz-przednia-nerwu-skornego-bocznego-przedramienia', 'galaz-tylna-nerwu-skornego-bocznego-przedramienia'],
  },
});
