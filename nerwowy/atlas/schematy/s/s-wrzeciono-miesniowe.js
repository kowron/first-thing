// Wrzeciono mięśniowe i wrzeciono ścięgna (t. V, s. 370–373; t. IV, s. 84–85)
import { narzad } from '../rdzen/klocki.js';
import miesien from '../plytki/wrzeciono-miesniowe.js';
import sciegno from '../plytki/wrzeciono-sciegna.js';

export default narzad({
  id: 's-wrzeciono-miesniowe', tytul: 'Wrzeciono mięśniowe i ścięgna', la: 'fusus neuromuscularis', temat: ['narzady-czucia-glebokiego'],
  siatka: 2,
  obok: [{ p: miesien, napis: 'w mięśniu' }, { p: sciegno, napis: 'na początku ścięgna' }],
  grupy: { 'petla-gamma': ['neuron-dosrodkowy', 'komorki-ruchowe-gamma'] },
});
