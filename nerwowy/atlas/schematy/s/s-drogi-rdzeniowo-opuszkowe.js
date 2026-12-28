// Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty (t. IV, s. 97–101, 151–152, 279)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-tylna-odnoga.js';
import srodmozgowie from '../plytki/srodmozgowie-wzgorki-gorne.js';
import oliwki from '../plytki/rdzen-przedluzony-oliwki.js';
import jadra from '../plytki/skrzyzowanie-piramid.js';
import szyjna from '../plytki/rdzen-kregowy-szyjny.js';
import ledzwiowa from '../plytki/rdzen-kregowy-ledzwiowy.js';

export default droga({
  id: 's-drogi-rdzeniowo-opuszkowe', tytul: 'Drogi rdzeniowo-opuszkowe', la: 'tractus spinobulbares', temat: ['drogi-rdzeniowo-opuszkowe', 'droga-czucia-epikrytycznego'], ton: 'czucie',
  neurony: ['peczek-smukly', 'wstega-przysrodkowa', 'wlokna-wzgorzowo-korowe'],      // nazwy kolejnych neuronów od dołu
  pietra: [
    { p: polkule, s: 'L', kora: .33, n: ['jadro-brzuszne-tylno-boczne', 36, 6], napis: 'wzgórze i kora', tytul: 'Wzgórze i kora', str: '99, 279', o: 'Neuron **trzeci** biegnie ze wzgórza do kory czuciowej.', dodaj: [{ n: 'kora czuciowa', cel: 'kora-czuciowa', x: -50, y: -97, wazne: 1 }] },
    { p: srodmozgowie, w: 'wstega-przysrodkowa', s: 'L', str: '99', o: 'Neuron **drugi** biegnie we wstędze przyśrodkowej.' },
    { p: oliwki, w: 'wstega-przysrodkowa', s: 'L', str: '99, 152', o: 'Po skrzyżowaniu wstęg włókna leżą tuż przy linii pośrodkowej.', dodaj: [{ n: 'skrzyżowanie wstęg', cel: 'skrzyzowanie-wsteg', x: 0, y: 4, wazne: 1 }] },
    { p: jadra, w: 'jadro-smukle', s: 'P', n: 'jadro-smukle', napis: 'jądra smukłe i klinowate', tytul: 'Jądro smukłe i klinowate', str: '98–99', o: 'Kończy się neuron **pierwszy**, a drugi od razu przechodzi na drugą stronę.' },
    { p: szyjna, w: 'peczek-smukly', s: 'P', str: '98', o: 'Z boku pęczka smukłego dołącza **klinowaty** – włókna z górnej części ciała.' },
    { p: ledzwiowa, w: 'peczek-smukly', s: 'P', str: '98–99', o: 'Włókna z dolnej części ciała biegną w górę **pęczkiem smukłym**, po tej samej stronie i bez przełączenia.' },
  ],
  poczatki: [{ pietro: 5, od: 'dolna część ciała' }],
});
