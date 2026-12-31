// Gdzie błędnik widać na powierzchni kości (t. V, s. 409–411, 439–441, 446–448)
import { narzad } from '../rdzen/klocki.js';
import gora from '../plytki/piramida-od-gory.js';
import tyl from '../plytki/piramida-od-tylu.js';
import dol from '../plytki/piramida-od-dolu.js';
import sciana from '../plytki/sciana-blednikowa.js';

export default narzad({
  id: 's-blednik-na-powierzchni-piramidy', tytul: 'Błędnik na powierzchni kości', la: 'pars petrosa ossis temporalis', temat: ['blednik-kostny'],
  siatka: 2,
  obok: [{ p: gora, napis: 'od góry' }, { p: tyl, napis: 'od tyłu' }, { p: dol, napis: 'od dołu' }, { p: sciana, napis: 'od strony jamy bębenkowej' }],
});
