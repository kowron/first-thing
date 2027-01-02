// Zasada układu jąder nerwów czaszkowych – cztery podłużne słupy na pniu widzianym od tyłu; słup przednio-boczny leży głębiej (t. IV, s. 171–174)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-slupy-jader', tytul: 'Układ jąder w słupy', la: null, temat: ['jadra-nerwow-czaszkowych'],
  umie: [], odnosnikow: 2, plansza: { na: 'pien', bezOsi: 1 }, kadr: [-60, 8, -27, 27], klamra: ['jadra-ruchowe-nerwow-czaszkowych'],
  klamry: {
    'slup-tylno-przysrodkowy-jader-ruchowych': ['jadra-nerwu-okoruchowego', 'jadro-nerwu-bloczkowego', 'jadro-nerwu-odwodzacego', 'jadro-nerwu-podjezykowego'],
    'slup-przednio-boczny-jader-ruchowych': ['jadro-ruchowe-nerwu-trojdzielnego', 'jadro-nerwu-twarzowego', 'jadro-dwuznaczne'],
    'jadra-autonomiczne': ['jadro-dodatkowe-nerwu-okoruchowego', 'jadro-slinowe-gorne', 'jadro-slinowe-dolne', 'jadro-grzbietowe-nerwu-blednego'],
    'jadra-krancowe': ['jadra-czuciowe-nerwu-trojdzielnego', 'jadra-przedsionkowe', 'jadra-slimakowe', 'jadro-pasma-samotnego'],
  },
  gdzie: { 'bruzda-graniczna': [3.6, -44, -36, 0] },
  uklad: `
    slup-tylno-przysrodkowy-jader-ruchowych = słup tylno-przyśrodkowy [ruch jadro] | slup-przednio-boczny-jader-ruchowych = słup przednio-boczny (głębiej) [ciemna jadro]
    jadra-autonomiczne [pw jadro] | jadra-krancowe = jądra krańcowe (czuciowe) [czucie jadro]
    bruzda-graniczna |
  `,
  ramki: { 'jadra-ruchowe-nerwow-czaszkowych': ['slup-tylno-przysrodkowy-jader-ruchowych', 'slup-przednio-boczny-jader-ruchowych'] },
  polaczenia: ``,
  grupy: {
    'jadro-nerwu-podjezykowego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-nerwu-odwodzacego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-nerwu-bloczkowego': ['slup-tylno-przysrodkowy-jader-ruchowych'],
    'jadro-glowne-nerwu-okoruchowego': ['slup-tylno-przysrodkowy-jader-ruchowych'], 'jadro-srodkowe-nerwu-okoruchowego': ['slup-tylno-przysrodkowy-jader-ruchowych'],
    'jadro-dwuznaczne': ['slup-przednio-boczny-jader-ruchowych'], 'jadro-nerwu-twarzowego': ['slup-przednio-boczny-jader-ruchowych'], 'jadro-ruchowe-nerwu-trojdzielnego': ['slup-przednio-boczny-jader-ruchowych'],
    'jadro-dodatkowe-nerwu-okoruchowego': ['jadra-autonomiczne'], 'jadro-slinowe-gorne': ['jadra-autonomiczne'], 'jadro-slinowe-dolne': ['jadra-autonomiczne'], 'jadro-grzbietowe-nerwu-blednego': ['jadra-autonomiczne'], 'jadro-grzbietowe-nerwu-jezykowo-gardlowego': ['jadra-autonomiczne'],
    'jadra-czuciowe-nerwu-trojdzielnego': ['jadra-krancowe'], 'jadro-pasma-samotnego': ['jadra-krancowe'], 'jadra-przedsionkowe': ['jadra-krancowe'], 'jadra-slimakowe': ['jadra-krancowe'],
    'jadra-poczatkowe': ['slup-tylno-przysrodkowy-jader-ruchowych', 'slup-przednio-boczny-jader-ruchowych', 'jadra-autonomiczne'],
  },
  karty: {
    'slup-tylno-przysrodkowy-jader-ruchowych': { opis: 'Jądra nerwów XII, VI, IV oraz główne i środkowe III – dla mięśni z miotomów.', zrodlo: 't. IV, s. 171–173' },
    'slup-przednio-boczny-jader-ruchowych': { opis: 'Jądro dwuznaczne, twarzowego i ruchowe trójdzielnego – dla mięśni z łuków skrzelowych. Odsunięte od istoty szarej środkowej ku bokowi nakrywki.', zrodlo: 't. IV, s. 173–174' },
    'jadra-autonomiczne': { opis: 'Przywspółczulne: w istocie szarej środkowej lub obok niej.', zrodlo: 't. IV, s. 174' },
    'jadra-krancowe': { opis: 'Czuciowe: trójdzielnego, pasma samotnego, ślimakowe i przedsionkowe.', zrodlo: 't. IV, s. 171, 174' },
  },
});
