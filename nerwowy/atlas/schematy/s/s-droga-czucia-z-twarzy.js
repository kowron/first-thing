// Czucie z twarzy – trzy neurony nerwu trójdzielnego (t. IV, s. 163, 185–186, 402; t. V, s. 181)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-wzgorze.js';
import srod from '../plytki/pien-8-wzgorki-gorne.js';
import most from '../plytki/pien-5-most-srodkowy.js';
import oliwki from '../plytki/pien-3-oliwki.js';

export default droga({
  id: 's-droga-czucia-z-twarzy', tytul: 'Czucie z twarzy', la: null, temat: ['droga-czucia-nerwu-trojdzielnego'], ton: 'czucie', ile: 5,
  neurony: ['pasmo-rdzeniowe-nerwu-trojdzielnego', 'wstega-trojdzielna', 'wlokna-wzgorzowo-korowe'],
  pietra: [
    { p: polkule, s: 'P', kora: .5, n: ['jadro-brzuszne-tylno-przysrodkowe', 19, -5], napis: 'wzgórze i kora', tytul: 'Wzgórze i kora', str: '402', o: 'We wzgórzu zaczyna się neuron **trzeci** – prowadzi do kory czuciowej.', dodaj: [{ n: 'kora czuciowa', cel: 'kora-czuciowa', x: 62, y: -124, wazne: 1 }, { n: 'włókna|wzgórzowo-korowe', cel: 'wlokna-wzgorzowo-korowe', x: 44, y: -62, wazne: 1 }, { n: 'jądro brzuszne|tylno-przyśrodkowe', cel: 'jadro-brzuszne-tylno-przysrodkowe', x: 19, y: -5, wazne: 1 }] },
    { p: srod, w: 'wstega-trojdzielna', s: 'P', str: '163', o: 'Po przejściu na drugą stronę włókna biegną w górę jako **wstęga trójdzielna**.', dodaj: [{ n: 'jądro pasma|śródmózgowiowego', cel: 'jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego', x: -28, y: -52, wazne: 1 }] },
    { p: most, w: 'wstega-trojdzielna', s: 'P', str: '185–186', o: 'W moście **dotyk** przejmuje jądro czuciowe główne. Włókna od bólu i temperatury skręcają stąd w dół.' },
    { p: oliwki, w: 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', s: 'L', n: 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', str: '186', o: 'Ciała pierwszych neuronów leżą w **zwoju troistym**. Ból i temperatura schodzą **pasmem rdzeniowym** do jądra pasma rdzeniowego. Stamtąd rusza neuron **drugi** – i od razu krzyżuje linię pośrodkową.', nazwy: ['pasmo-rdzeniowe-nerwu-trojdzielnego'] },
  ],
  poczatki: [{ pietro: 3, od: 'skóra twarzy', cel: 'nerw-trojdzielny', zwoj: 'zwoj-troisty' }],
});
