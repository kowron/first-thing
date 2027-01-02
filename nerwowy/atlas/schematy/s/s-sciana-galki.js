// Ściana gałki – warstwa po warstwie, od twardówki do siatkówki (t. V, s. 512–515, 525)
import { narzad, elipsa } from '../rdzen/klocki.js';
import sciana from '../plytki/sciana-galki-warstwy.js';

export default narzad({
  id: 's-sciana-galki', tytul: 'Ściana gałki warstwami', la: null, temat: ['sciana-galki-ocznej'],
  obok: [{ p: sciana, napis: 'grubości warstw wyrównane', pola: [['przestrzen-przynaczyniowkowa', 0, elipsa(-40, 124, 12, 3), { w: [-40, 124] }]] }],
  grupy: { 'blona-wloknista-galki-ocznej': ['twardowka'], 'blona-naczyniowa-galki-ocznej': ['naczyniowka'] },
});
