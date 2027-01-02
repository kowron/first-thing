// Droga słuchowa – od ślimaka do zakrętów skroniowych poprzecznych (t. IV, s. 163, 180, 237, 250, 410; t. V, s. 170)
import { droga } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-wzgorze.js';
import srod from '../plytki/pien-8-wzgorki-gorne.js';
import dolne from '../plytki/pien-7-wzgorki-dolne.js';
import most5 from '../plytki/pien-5-most-srodkowy.js';
import most4 from '../plytki/pien-4-most-dolny.js';
import oliwki from '../plytki/pien-3-oliwki.js';

export default droga({
  id: 's-droga-sluchowa', tytul: 'Droga słuchowa', la: null, temat: ['droga-sluchowa'], ton: 'czucie', ile: 5,
  neurony: ['czesc-slimakowa-nerwu-przedsionkowo-slimakowego', 'wstega-boczna', 'ramie-wzgorka-dolnego', 'promienistosc-sluchowa'],
  pietra: [
    { p: polkule, s: 'P', kora: .95, napis: 'kora', tytul: 'Kora słuchowa', str: '410', o: 'Kora słuchowa leży w **zakrętach skroniowych poprzecznych** – na górnej powierzchni płata skroniowego, w głębi bruzdy bocznej.', dodaj: [{ n: 'kora słuchowa', cel: 'kora-sluchowa', x: 104, y: -34, wazne: 1 }, { n: 'zakręty skroniowe|poprzeczne', cel: 'zakrety-skroniowe-poprzeczne', x: 78, y: -30, wazne: 1 }, { n: 'promienistość słuchowa', cel: 'promienistosc-sluchowa', x: 66, y: -14, wazne: 1 }] },
    { p: srod, w: [122, -34, 9], s: 'P', n: 'cialo-kolankowate-przysrodkowe', napis: 'ciało kolankowate', tytul: 'Ramię wzgórka dolnego i ciało kolankowate', str: '237', o: '**Ramię wzgórka dolnego** prowadzi do **ciała kolankowatego przyśrodkowego**. Stąd włókna idą do kory jako promienistość słuchowa.', dodaj: [{ n: 'ciało kolankowate|przyśrodkowe', cel: 'cialo-kolankowate-przysrodkowe', x: 126, y: -30, wazne: 1 }, { n: 'ramię wzgórka|dolnego', cel: 'ramie-wzgorka-dolnego', x: 106, y: -40, wazne: 1 }, { n: 'połączenia odruchowe', cel: 'polaczenia-odruchowe-drogi-sluchowej', x: -52, y: -82, wazne: 1 }] },
    { p: dolne, w: 'jadro-wzgorka-dolnego', s: 'P', n: 'jadro-wzgorka-dolnego', str: '250', o: 'W **jądrze wzgórka dolnego** kończy się duża część wstęgi bocznej; reszta idzie prosto do ciała kolankowatego. Dalej biegnie **ramię wzgórka dolnego**.' },
    { p: most5, w: 'wstega-boczna', s: 'P', str: '163', o: 'W moście włókna słuchowe tworzą **wstęgę boczną**.', nazwy: ['jadra-wstegi-bocznej'] },
    { p: most4, w: 'cialo-czworoboczne', s: 'P', str: '163', o: ['Mniej więcej połowa włókien przechodzi na drugą stronę w **ciele czworobocznym**, reszta zostaje po swojej – dlatego każda półkula słyszy obojgiem uszu.', 'Tu, w **jądrach ciała czworobocznego** i **oliwki górnej**, a wyżej w jądrach wstęgi bocznej, zaczyna się neuron **trzeci**.'], nazwy: ['jadra-oliwki-gornej'], dodaj: [{ n: 'jądra oliwki górnej', cel: 'jadra-oliwki-gornej', x: -56, y: 6, wazne: 1 }] },
    { p: oliwki, w: [112, -30, 9], s: 'L', n: 'jadro-slimakowe-brzuszne', napis: 'jądra ślimakowe', tytul: 'Jądra ślimakowe', str: '180', o: 'Komórki pierwszego neuronu leżą w **zwoju spiralnym** ślimaka. Kończą się w dwóch **jądrach ślimakowych**, przy konarze dolnym móżdżku.', dodaj: [{ n: 'jądro ślimakowe|grzbietowe', cel: 'jadro-slimakowe-grzbietowe', x: 112, y: -44, wazne: 1 }, { n: 'jądro ślimakowe|brzuszne', cel: 'jadro-slimakowe-brzuszne', x: 112, y: -20, wazne: 1 }] },
  ],
  poczatki: [{ pietro: 5, od: 'narząd spiralny', cel: 'czesc-slimakowa-nerwu-przedsionkowo-slimakowego', zwoj: 'zwoj-spiralny' }],
});
