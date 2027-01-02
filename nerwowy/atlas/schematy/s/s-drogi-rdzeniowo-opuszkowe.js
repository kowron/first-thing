// Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty (t. IV, s. 97–101, 151–152, 279)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-wzgorze.js';
import wzgorkiGorne from '../plytki/pien-8-wzgorki-gorne.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import wstegi from '../plytki/pien-2-wstegi.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import ledzwiowy from '../plytki/rdzen-ledzwiowy.js';

export default droga({
  id: 's-drogi-rdzeniowo-opuszkowe', tytul: 'Drogi rdzeniowo-opuszkowe', la: 'tractus spinobulbares', temat: ['drogi-rdzeniowo-opuszkowe', 'droga-czucia-epikrytycznego'], ton: 'czucie',
  neurony: ['peczek-smukly', 'wstega-przysrodkowa', 'wlokna-wzgorzowo-korowe'],      // nazwy kolejnych neuronów od dołu
  pietra: [
    { p: polkule, s: 'L', kora: .2, n: ['jadro-brzuszne-tylno-boczne', 27, -14], napis: 'wzgórze i kora', tytul: 'Wzgórze i kora', str: '99, 279', o: 'Neuron **trzeci** biegnie ze wzgórza do kory czuciowej.', dodaj: [{ n: 'kora czuciowa', cel: 'kora-czuciowa', x: -28, y: -132, wazne: 1 }] },
    { p: wzgorkiGorne, w: 'wstega-przysrodkowa', s: 'L', str: '99', o: 'Neuron **drugi** biegnie we wstędze przyśrodkowej.' },
    { p: oliwki, w: 'wstega-przysrodkowa', s: 'L', str: '99, 152', o: 'Po skrzyżowaniu włókna leżą tuż przy linii pośrodkowej, za piramidami.' },
    { p: wstegi, w: 'jadro-smukle', s: 'P', n: 'jadro-smukle', napis: 'jądra smukłe i klinowate', tytul: 'Jądro smukłe i klinowate', str: '98–99', o: 'Kończy się neuron **pierwszy**. Drugi od razu przechodzi na drugą stronę – to **skrzyżowanie wstęg**.', dodaj: [{ n: 'skrzyżowanie wstęg', cel: 'skrzyzowanie-wsteg', x: 0, y: 22, wazne: 1 }] },
    { p: szyjny, w: 'peczek-smukly', s: 'P', str: '98', o: 'Z boku pęczka smukłego dołącza **klinowaty** – włókna z górnej części ciała.', nazwy: ['peczek-klinowaty', 'rog-tylny-rdzenia-kregowego', 'rog-przedni-rdzenia-kregowego'], bez: ['sznur-tylny'] },
    { p: ledzwiowy, w: 'peczek-smukly', s: 'P', str: '98–99', o: 'Włókna z dolnej części ciała biegną w górę **pęczkiem smukłym**, po tej samej stronie i bez przełączenia.', bez: ['sznur-tylny'] },
  ],
  grupy: { 'sznur-tylny': ['peczek-smukly', 'peczek-klinowaty'] },
  poczatki: [{ pietro: 5, od: 'dolna część ciała' }],
});
