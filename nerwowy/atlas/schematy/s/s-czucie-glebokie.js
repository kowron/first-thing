// Czucie głębokie – gdzie leżą receptory (t. V, s. 369–375)
import { narzad } from '../rdzen/klocki.js';
import staw from '../plytki/staw-czucie.js';
import oskrzele from '../plytki/oskrzele-czucie.js';

export default narzad({
  id: 's-czucie-glebokie', tytul: 'Czucie głębokie', la: null, temat: ['narzady-czucia-glebokiego'],
  siatka: 2,
  obok: [{ p: staw, skala: 1.2, napis: 'staw, mięsień i ścięgno' }, { p: oskrzele, skala: .78, napis: 'trzewa: oskrzele' }],
  grupy: { 'narzady-czucia-glebokiego': ['wrzeciona-miesniowe', 'wrzeciona-sciegien', 'cialka-blaszkowate', 'cialka-bulawkowate', 'cialka-ruffiniego', 'wolne-zakonczenia-nerwowe'] },
  bez: { 'zatoka-tetnicy-szyjnej': 'ma własną planszę – zatoka i kłębek szyjny', 'klebek-szyjny': 'ma własną planszę – zatoka i kłębek szyjny' },
});
