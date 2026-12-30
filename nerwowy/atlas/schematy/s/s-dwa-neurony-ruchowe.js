// Dwa ogniwa ruchu dowolnego: neuron ośrodkowy i obwodowy (t. IV, s. 104–108; t. V, s. 10)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-suteczkowate.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import piramidy from '../plytki/pien-1-piramidy.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default droga({
  id: 's-dwa-neurony-ruchowe', tytul: 'Dwa neurony ruchowe', la: null, temat: ['drogi-korowo-rdzeniowe'], ton: 'ruch', ile: 7,
  neurony: ['neuron-osrodkowy-drogi-ruchowej'],
  pietra: [
    { p: polkule, s: 'L', kora: .55, napis: 'kora', tytul: 'Neuron ośrodkowy', str: '104–105', o: ['Ciało **neuronu ośrodkowego** leży w korze ruchowej. Jego akson schodzi aż do komórek ruchowych.', 'Uszkodzenie tego ogniwa daje porażenie z **wzmożonym** napięciem mięśni.'], dodaj: [{ n: 'kora ruchowa', cel: 'kora-ruchowa', x: 44, y: -126, wazne: 1 }, { n: 'neuron ośrodkowy', cel: 'neuron-osrodkowy-drogi-ruchowej', x: 36, y: -60, wazne: 1 }] },
    { p: gorne, w: 'odnogi-mozgu', s: 'L', str: '239', o: 'Włókna do mięśni ciała biegną w odnodze mózgu razem z włóknami do jąder nerwów czaszkowych.', dodaj: [{ n: 'droga korowo-jądrowa', cel: 'droga-korowo-jadrowa', x: -100, y: 56, wazne: 1 }] },
    { p: oliwki, w: 'piramida-rdzenia-przedluzonego', s: 'L', str: '105', o: 'Dla mięśni głowy drugi neuron leży już w pniu – w **jądrach ruchowych nerwów czaszkowych**.', dodaj: [{ n: 'jądro ruchowe|n. czaszkowego', cel: 'jadra-ruchowe-nerwow-czaszkowych', x: -11, y: -62, wazne: 1 }] },
    { p: piramidy, w: 'skrzyzowanie-piramid', s: 'L', str: '105, 108', o: 'Większość włókien przechodzi na drugą stronę w **skrzyżowaniu piramid**.' },
    { p: szyjny, w: 'droga-korowo-rdzeniowa-boczna', s: 'P', str: '108', o: ['W rogu przednim zaczyna się **neuron obwodowy**. Jego włókno wychodzi korzeniem brzusznym i biegnie nerwem do mięśnia.', 'Uszkodzenie tego ogniwa daje porażenie **wiotkie** z zanikiem mięśni.'], dodaj: [{ n: 'neurony pośredniczące', cel: 'neurony-posredniczace', x: -30, y: 6, wazne: 1 }, { n: 'jądra ruchowe', cel: 'jadra-ruchowe', x: 62, y: 38, wazne: 1 }, { n: 'neuron obwodowy', cel: 'neuron-obwodowy-drogi-ruchowej', x: 80, y: 68, wazne: 1 }, { n: 'korzeń brzuszny', cel: 'korzen-brzuszny', x: 100, y: 90, wazne: 1 }] },
  ],
  konce: [{ pietro: 4, do: 'mięśnie', n: 5, cel: 'neuron-obwodowy-drogi-ruchowej' }],
});
