// Korzeń grzbietowy wchodzi dwiema wiązkami: gruba – przyśrodkowa – do sznura tylnego, cienka – boczna – do szczytu rogu tylnego (t. IV, s. 86–89)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';

export default polaczenia({
  id: 's-wejscie-korzenia-grzbietowego', tytul: 'Korzeń grzbietowy w rdzeniu', la: 'radix dorsalis', temat: ['korzen-grzbietowy'],
  plansza: { plytka: SZYJNY, margines: 260 }, klamra: ['sznur-tylny', 'rog-tylny-rdzenia-kregowego'], gdzie: { 'zwoj-rdzeniowy': [146, -122, [13, 8], -38], 'peczek-smukly': [11, -60, [7, 22]], 'peczek-klinowaty': [31, -60, [9, 18], -12], 'peczek-przegrodowo-brzezny': [5, -26, [3, 9]], 'jadro-wlasne-rogu-tylnego': [48, -40, [6, 6]], 'jadro-piersiowe': [27, -10, [6, 6]], 'warstwa-brzezna': [66, -66, [8, 2.6], -42], 'istota-galaretowata': [58, -55, [8, 3.4], -42], 'jadra-ruchowe': [76, 36, [10, 9]] }, tory: { 'wiazka-przysrodkowa-korzenia-grzbietowego': [[104, -94], [80, -86], [58, -78]], 'wiazka-boczna-korzenia-grzbietowego': [[112, -90], [92, -76]], 'droga-grzbietowo-boczna': [[74, -68]] },
  tabela: 1,
  uklad: `
    | zwoj-rdzeniowy = zwój rdzeniowy [czucie] |
    | |
    wiazka-przysrodkowa-korzenia-grzbietowego = wiązka przyśrodkowa (gruba) [czucie] | | wiazka-boczna-korzenia-grzbietowego = wiązka boczna (cienka) [czucie]
    | |
    peczek-smukly = pęczek smukły [czucie jadro] | jadro-wlasne-rogu-tylnego = jądro własne rogu tylnego | droga-grzbietowo-boczna = droga grzbietowo-boczna
    peczek-klinowaty = pęczek klinowaty [czucie jadro] | jadro-piersiowe = jądro piersiowe |
    peczek-przegrodowo-brzezny = pęczek przegrodowo-brzeżny [czucie jadro] | | warstwa-brzezna = warstwa brzeżna
    | jadra-ruchowe = jądra ruchowe [ruch] | istota-galaretowata = istota galaretowata
  `,
  ramki: {
    'sznur-tylny': ['peczek-smukly', 'peczek-klinowaty', 'peczek-przegrodowo-brzezny'],
    'rog-tylny-rdzenia-kregowego': ['warstwa-brzezna', 'istota-galaretowata'],
  },
  polaczenia: `
    zwoj-rdzeniowy -> wiazka-przysrodkowa-korzenia-grzbietowego [x4 czucie]
    zwoj-rdzeniowy -> wiazka-boczna-korzenia-grzbietowego [x1 czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> sznur-tylny [x4 czucie wszystkie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadro-wlasne-rogu-tylnego [czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadro-piersiowe [czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadra-ruchowe [czucie]
    wiazka-boczna-korzenia-grzbietowego -> droga-grzbietowo-boczna [x1 czucie]
    droga-grzbietowo-boczna -> rog-tylny-rdzenia-kregowego [x1 czucie wszystkie]
  `,
  grupy: {
    'glowa-rogu-tylnego': ['rog-tylny-rdzenia-kregowego'], 'korzen-grzbietowy': ['zwoj-rdzeniowy'], 'peczek-miedzypeczkowy': ['peczek-przegrodowo-brzezny'],
    'rog-przedni-rdzenia-kregowego': ['jadra-ruchowe'], 'istota-szara-posrednia': ['jadro-piersiowe'], 'drogi-rdzeniowo-wzgorzowe': ['jadro-wlasne-rogu-tylnego'],
    'droga-rdzeniowo-mozdzkowa-tylna': ['jadro-piersiowe'], 'bruzda-boczna-tylna': ['zwoj-rdzeniowy'],
  },
  karty: {
    'wiazka-przysrodkowa-korzenia-grzbietowego': { opis: 'Większa. Każde włókno rozwidla się jak Y: dłuższe ramię idzie w górę, krótsze w dół.', zrodlo: 't. IV, s. 86–87' },
    'wiazka-boczna-korzenia-grzbietowego': { opis: 'Cienkie włókna; przekazuje głównie ból, ciepło i zimno.', zrodlo: 't. IV, s. 89' },
    'sznur-tylny': { opis: 'Włókna wstępujące tworzą pęczki smukły i klinowaty aż do rdzenia przedłużonego; zstępujące są krótkie, w niższych segmentach idą w pęczku przegrodowo-brzeżnym.', zrodlo: 't. IV, s. 87' },
    'jadro-piersiowe': { opis: 'Włókna do jądra piersiowego biegną bocznie w sznurze tylnym, potem skręcają ku górze.', zrodlo: 't. IV, s. 88' },
    'jadra-ruchowe': { opis: 'Droga odruchowa: impuls czuciowy przechodzi wprost na neuron ruchowy.', zrodlo: 't. IV, s. 88' },
    'droga-grzbietowo-boczna': { opis: 'Po wejściu włókno oddaje krótkie ramię w dół i dłuższe w górę. Biegną tędy również neuryty komórek rogu tylnego.', zrodlo: 't. IV, s. 89' },
  },
});
