// Droga czerwienno-rdzeniowa (t. IV, s. 109–110, 113, 245–247)
import { droga } from '../rdzen/klocki.js';
import wzgorkiGorne from '../plytki/pien-8-wzgorki-gorne.js';
import most from '../plytki/pien-4-most-dolny.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import ledzwiowy from '../plytki/rdzen-ledzwiowy.js';

export default droga({
  id: 's-droga-czerwienno-rdzeniowa', tytul: 'Droga czerwienno-rdzeniowa', la: 'tractus rubrospinalis', temat: ['droga-czerwienno-rdzeniowa'], ton: 'ruch', ile: 6,
  pietra: [
    { p: wzgorkiGorne, w: 'jadro-czerwienne', s: 'L', str: '110, 247', o: ['Wychodzi z **jądra czerwiennego** i krzyżuje się tuż po wyjściu.'], dodaj: [{ n: 'skrzyżowanie brzuszne nakrywki', cel: 'skrzyzowanie-brzuszne-nakrywki', x: 0, y: 38, wazne: 1 }] },
    { p: most, w: [87, 2, 8, 7], s: 'P', str: '110', o: 'W moście trzyma się **strony bocznej**.' },
    { p: oliwki, w: [88, -4, 8, 7], s: 'P', str: '110', o: 'Nadal w części **bocznej**.' },
    { p: szyjny, w: 'droga-czerwienno-rdzeniowa', s: 'P', str: '110', o: 'Leży w **sznurze bocznym**, tuż przed drogą korowo-rdzeniową boczną.', nazwy: ['droga-korowo-rdzeniowa-boczna', 'rog-przedni-rdzenia-kregowego'] },
    { p: ledzwiowy, w: 'droga-czerwienno-rdzeniowa', s: 'P', str: '109–110', o: 'Kończy się przy **neuronach pośredniczących**, a te przekazują impuls komórkom ruchowym.', dodaj: [{ n: 'neurony pośredniczące', cel: 'neurony-posredniczace', x: 42, y: 4 }] },
  ],
  grupy: { 'sznur-boczny': ['droga-czerwienno-rdzeniowa'] },
  konce: [{ pietro: 3, do: 'mięśnie' }, { pietro: 4, do: 'mięśnie' }],
});
