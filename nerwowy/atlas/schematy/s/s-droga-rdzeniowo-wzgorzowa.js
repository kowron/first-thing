// Drogi rdzeniowo-wzgórzowe – boczna i przednia (t. IV, s. 92–97, 158, 279)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-wzgorze.js';
import wzgorkiGorne from '../plytki/pien-8-wzgorki-gorne.js';
import most from '../plytki/pien-4-most-dolny.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import ledzwiowy from '../plytki/rdzen-ledzwiowy.js';

export default droga({
  id: 's-droga-rdzeniowo-wzgorzowa', tytul: 'Drogi rdzeniowo-wzgórzowe', la: 'tractus spinothalamici', temat: ['drogi-rdzeniowo-wzgorzowe', 'droga-czucia-protopatycznego'], ton: 'czucie', ile: 7,
  neurony: ['droga-rdzeniowo-wzgorzowa-boczna', 'wlokna-wzgorzowo-korowe'],
  pietra: [
    { p: polkule, s: 'L', kora: .2, n: ['jadro-brzuszne-tylno-boczne', 27, -14], napis: 'wzgórze i kora', tytul: 'Wzgórze i kora', str: '279', o: 'We wzgórzu zaczyna się neuron **trzeci** – prowadzi do kory czuciowej.', dodaj: [{ n: 'kora czuciowa', cel: 'kora-czuciowa', x: -28, y: -132, wazne: 1 }] },
    { p: wzgorkiGorne, w: 'wstega-rdzeniowa', s: 'L', str: '96', o: 'W pniu mózgu obie drogi noszą nazwę **wstęgi rdzeniowej**. Tu leży ona z boku od wstęgi przyśrodkowej.' },
    { p: most, w: 'wstega-rdzeniowa', s: 'L', str: '96', o: 'W nakrywce mostu wstęga rdzeniowa trzyma się strony bocznej.' },
    { p: oliwki, w: 'wstega-rdzeniowa', s: 'L', str: '158', o: 'W rdzeniu przedłużonym leży za jądrem oliwki, blisko powierzchni.' },
    { p: szyjny, w: 'droga-rdzeniowo-wzgorzowa-boczna', s: 'L', str: '94–95', o: ['Z boku biegną **ból i temperatura**, z przodu **dotyk i ucisk**.'], nazwy: ['droga-rdzeniowo-wzgorzowa-przednia', 'rog-przedni-rdzenia-kregowego'] },
    { p: ledzwiowy, w: 'rog-tylny-rdzenia-kregowego', s: 'P', n: 'jadro-wlasne-rogu-tylnego', str: '92–95', o: 'Neuron **drugi** zaczyna się w rogu tylnym i zaraz przechodzi na drugą stronę: droga boczna tuż obok **kanału środkowego**, przednia przez **spoidło białe**.', dodaj: [{ n: 'istota pośrednia środkowa', cel: 'istota-posrednia-srodkowa', x: 14, y: 3, wazne: 1 }] },
  ],
  poczatki: [{ pietro: 5, od: 'skóra' }],
});
