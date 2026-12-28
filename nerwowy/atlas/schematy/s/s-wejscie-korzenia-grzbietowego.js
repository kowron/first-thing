// Korzeń grzbietowy wchodzi dwiema wiązkami: gruba – przyśrodkowa – do sznura tylnego, cienka – boczna – do szczytu rogu tylnego (t. IV, s. 86–89)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wejscie-korzenia-grzbietowego', tytul: 'Korzeń grzbietowy w rdzeniu', la: 'radix dorsalis', temat: ['korzen-grzbietowy'],
  tabela: 1,
  uklad: `
    | zwoj-rdzeniowy = zwój rdzeniowy [czucie] |
    | |
    wiazka-przysrodkowa-korzenia-grzbietowego = wiązka przyśrodkowa (gruba) [czucie] | | wiazka-boczna-korzenia-grzbietowego = wiązka boczna (cienka) [czucie]
    | |
    peczek-smukly = pęczek smukły [czucie] | jadro-wlasne-rogu-tylnego = jądro własne rogu tylnego | droga-grzbietowo-boczna = droga grzbietowo-boczna
    peczek-klinowaty = pęczek klinowaty [czucie] | jadro-piersiowe = jądro piersiowe |
    peczek-przegrodowo-brzezny = pęczek przegrodowo-brzeżny | | warstwa-brzezna = warstwa brzeżna
    | jadra-ruchowe = jądra ruchowe [ruch] | istota-galaretowata = istota galaretowata
  `,
  ramki: {
    'sznur-tylny': ['peczek-smukly', 'peczek-klinowaty', 'peczek-przegrodowo-brzezny'],
    'rog-tylny-rdzenia-kregowego': ['warstwa-brzezna', 'istota-galaretowata'],
  },
  polaczenia: `
    zwoj-rdzeniowy -> wiazka-przysrodkowa-korzenia-grzbietowego [x4 czucie]
    zwoj-rdzeniowy -> wiazka-boczna-korzenia-grzbietowego [x1 czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> sznur-tylny [x4 czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadro-wlasne-rogu-tylnego [czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadro-piersiowe [czucie]
    wiazka-przysrodkowa-korzenia-grzbietowego -> jadra-ruchowe [czucie]
    wiazka-boczna-korzenia-grzbietowego -> droga-grzbietowo-boczna [x1 czucie]
    droga-grzbietowo-boczna -> rog-tylny-rdzenia-kregowego [x1 czucie]
  `,
  grupy: {
    'glowa-rogu-tylnego': ['rog-tylny-rdzenia-kregowego'], 'korzen-grzbietowy': ['zwoj-rdzeniowy'], 'peczek-miedzypeczkowy': ['peczek-przegrodowo-brzezny'],
    'rog-przedni-rdzenia-kregowego': ['jadra-ruchowe'], 'istota-szara-posrednia': ['jadro-piersiowe'], 'drogi-rdzeniowo-wzgorzowe': ['jadro-wlasne-rogu-tylnego'],
    'droga-rdzeniowo-mozdzkowa-tylna': ['jadro-piersiowe'], 'bruzda-boczna-tylna': ['zwoj-rdzeniowy'],
  },
  karty: {
    'wiazka-przysrodkowa-korzenia-grzbietowego': { opis: 'Większa. Włókna dzielą się w kształcie litery Y na gałąź wstępującą i krótszą zstępującą.', zrodlo: 't. IV, s. 86–87' },
    'wiazka-boczna-korzenia-grzbietowego': { opis: 'Cienkie włókna; przekazuje głównie ból, ciepło i zimno.', zrodlo: 't. IV, s. 89' },
    'sznur-tylny': { opis: 'Włókna wstępujące tworzą pęczki smukły i klinowaty aż do rdzenia przedłużonego; zstępujące są krótkie, w niższych segmentach idą w pęczku przegrodowo-brzeżnym.', zrodlo: 't. IV, s. 87' },
    'jadro-piersiowe': { opis: 'Włókna do jądra piersiowego biegną bocznie w sznurze tylnym, potem skręcają ku górze.', zrodlo: 't. IV, s. 88' },
    'jadra-ruchowe': { opis: 'Droga odruchowa: impuls czuciowy przechodzi wprost na neuron ruchowy.', zrodlo: 't. IV, s. 88' },
    'droga-grzbietowo-boczna': { opis: 'Włókna dzielą się tu na krótkie gałęzie zstępujące i dłuższe wstępujące; droga zawiera też aksony komórek rogu tylnego.', zrodlo: 't. IV, s. 89' },
  },
});
