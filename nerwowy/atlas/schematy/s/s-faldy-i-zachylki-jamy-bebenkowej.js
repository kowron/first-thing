// Fałdy błony śluzowej i zachyłki błony bębenkowej (t. V, s. 412–413, 421–423, 437)
import { narzad } from '../rdzen/klocki.js';
import srodek from '../plytki/faldy-od-srodka.js';
import gorny from '../plytki/zachylek-gorny.js';

export default narzad({
  id: 's-faldy-i-zachylki-jamy-bebenkowej', tytul: 'Fałdy i zachyłki jamy bębenkowej', la: 'plicae et recessus tympani', temat: ['jama-bebenkowa'],
  siatka: 2,
  obok: [{ p: srodek, napis: 'ściana boczna od środka' }, { p: gorny, napis: 'przekrój przez część wiotką', bez: ['jama-bebenkowa', 'blona-bebenkowa', 'zachylek-nadbebenkowy', 'struna-bebenkowa'] }],
});
