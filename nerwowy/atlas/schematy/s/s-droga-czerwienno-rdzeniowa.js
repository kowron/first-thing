// Droga czerwienno-rdzeniowa (t. IV, s. 109–110, 113, 245–247)
import { droga } from '../rdzen/klocki.js';
import srodmozgowie from '../plytki/srodmozgowie-wzgorki-gorne.js';
import most from '../plytki/most-wzgorek-twarzowy.js';
import oliwki from '../plytki/rdzen-przedluzony-oliwki.js';
import szyjna from '../plytki/rdzen-kregowy-szyjny.js';
import ledzwiowa from '../plytki/rdzen-kregowy-ledzwiowy.js';

export default droga({
  id: 's-droga-czerwienno-rdzeniowa', tytul: 'Droga czerwienno-rdzeniowa', la: 'tractus rubrospinalis', temat: ['droga-czerwienno-rdzeniowa'], ton: 'ruch', ile: 6,
  pietra: [
    { p: srodmozgowie, w: 'jadro-czerwienne', s: 'L', str: '110, 247', o: ['Zaczyna się w **jądrze czerwiennym** i od razu przechodzi na drugą stronę.'], dodaj: [{ n: 'skrzyżowanie brzuszne nakrywki', cel: 'skrzyzowanie-brzuszne-nakrywki', x: 0, y: 44, wazne: 1 }] },
    { p: most, w: [88, 6, 11, 9], s: 'P', str: '110', o: 'Biegnie w **bocznej części** mostu.' },
    { p: oliwki, w: [98, -6, 9], s: 'P', str: '110', o: 'Nadal w części **bocznej**.' },
    { p: szyjna, w: [88, 10, 14, 8], s: 'P', str: '110', o: 'Leży w **sznurze bocznym**, tuż przed drogą korowo-rdzeniową boczną.', dodaj: [{ n: 'droga korowo-rdzeniowa boczna', cel: 'droga-korowo-rdzeniowa-boczna', x: 80, y: -22 }] },
    { p: ledzwiowa, w: [82, 9, 9, 7], s: 'P', str: '109–110', o: 'Kończy się przy **neuronach pośredniczących**, a te przekazują impuls komórkom ruchowym.', dodaj: [{ n: 'neurony pośredniczące', cel: 'neurony-posredniczace', x: 46, y: 6 }] },
  ],
  grupy: { 'sznur-boczny': ['droga-czerwienno-rdzeniowa'] },
  konce: [{ pietro: 3, do: 'mięśnie' }, { pietro: 4, do: 'mięśnie' }],
});
