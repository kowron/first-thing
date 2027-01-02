// Ucho w przekroju czołowym – zewnętrzne, środkowe, wewnętrzne (t. V, s. 380–386, 399, 438)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/ucho-czolowo.js';

export default narzad({
  id: 's-ucho-przekroj', tytul: 'Ucho w przekroju', la: 'organum vestibulocochleare', temat: ['narzad-przedsionkowo-slimakowy'],
  podklad,
  grupy: { 'kosteczki-sluchowe': ['mloteczek', 'kowadelko', 'strzemiaczko'], blednik: ['kanaly-polkoliste-kostne', 'przedsionek', 'slimak', 'blednik-bloniasty'], 'blednik-kostny': ['kanaly-polkoliste-kostne', 'przedsionek', 'slimak'] },
});
