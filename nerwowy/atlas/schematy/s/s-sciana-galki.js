// Ściana gałki – warstwa po warstwie, od twardówki do siatkówki (t. V, s. 512–515, 525)
import { narzad } from '../rdzen/klocki.js';
import sciana from '../plytki/sciana-galki-warstwy.js';

export default narzad({
  id: 's-sciana-galki', tytul: 'Ściana gałki warstwami', la: null, temat: ['sciana-galki-ocznej'],
  obok: [{ p: sciana, napis: 'grubości warstw wyrównane' }],
  grupy: { 'blona-wloknista-galki-ocznej': ['twardowka'], 'blona-naczyniowa-galki-ocznej': ['naczyniowka'] },
  dodaj: [['przestrzen-przynaczyniowkowa', -40, 124]],
});
