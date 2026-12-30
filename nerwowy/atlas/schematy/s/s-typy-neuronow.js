// Komórka nerwowa i cztery sposoby podziału: liczba wypustek, długość aksonu, czynność, miejsce w rdzeniu (t. IV, s. 2, 5–6, 75–76)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-typy-neuronow', tytul: 'Typy neuronów', la: 'neurocyti', temat: ['komorka-nerwowa'],
  ukladSzeroki: `
    cialo-komorki-nerwowej = ciało komórki | dendryty = dendryty | neuryt = neuryt (akson)
    komorki-jednobiegunowe = jednobiegunowa [kom1] | komorki-dwubiegunowe = dwubiegunowa [kom2] | komorki-pozornie-jednobiegunowe = pozornie jednobiegunowa [komp] | komorki-wielobiegunowe = wielobiegunowa [komw]
    | komorki-wielobiegunowe-z-dlugim-aksonem = z długim aksonem [komw] | komorki-wielobiegunowe-z-krotkim-aksonem = z krótkim aksonem [komk] |
    neuron-dosrodkowy = neuron dośrodkowy [czucie] | neurony-posredniczace = pośredniczący, kojarzeniowy | neuron-odsrodkowy = neuron odśrodkowy [ruch]
    komorki-korzeniowe = komórki korzeniowe | komorki-sznurowe = komórki sznurowe | komorki-wewnetrzne = komórki wewnętrzne
  `,
  tabela: 1,
  uklad: `
    cialo-komorki-nerwowej = ciało | dendryty = dendryty | neuryt = neuryt
    komorki-jednobiegunowe = jednobiegunowa [kom1] | | komorki-dwubiegunowe = dwubiegunowa [kom2]
    komorki-pozornie-jednobiegunowe = pozornie jednobiegunowa [komp] | | komorki-wielobiegunowe = wielobiegunowa [komw]
    komorki-wielobiegunowe-z-dlugim-aksonem = z długim aksonem [komw] | | komorki-wielobiegunowe-z-krotkim-aksonem = z krótkim aksonem [komk]
    neuron-dosrodkowy = neuron dośrodkowy [czucie] | neurony-posredniczace = kojarzeniowy | neuron-odsrodkowy = neuron odśrodkowy [ruch]
    | |
    komorki-korzeniowe = komórki korzeniowe | komorki-sznurowe = komórki sznurowe | komorki-wewnetrzne = komórki wewnętrzne
  `,
  ramki: {
    'komorka-nerwowa': ['cialo-komorki-nerwowej', 'dendryty', 'neuryt'],
    'komorki-wielobiegunowe#dlugosc': ['komorki-wielobiegunowe-z-dlugim-aksonem', 'komorki-wielobiegunowe-z-krotkim-aksonem'],
    'komorki-nerwowe-rdzenia-kregowego': ['komorki-korzeniowe', 'komorki-sznurowe', 'komorki-wewnetrzne'],
  },
  polaczenia: `
    neuron-dosrodkowy -> neurony-posredniczace [czucie]
    neurony-posredniczace -> neuron-odsrodkowy [ruch]
  `,
  grupy: { 'jadra-ruchowe': ['komorki-korzeniowe'], 'zwoj-rdzeniowy': ['komorki-pozornie-jednobiegunowe'], 'jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego': ['komorki-jednobiegunowe'] },
  karty: {
    'komorki-jednobiegunowe': { opis: 'Jedyną wypustką jest neuryt. Przykład: jądro pasma śródmózgowiowego nerwu trójdzielnego.', zrodlo: 't. IV, s. 5' },
    'komorki-dwubiegunowe': { opis: 'Z ciała wychodzą dwie wypustki; nierzadko każda jest neurytem.', zrodlo: 't. IV, s. 5' },
    'komorki-pozornie-jednobiegunowe': { opis: 'Z komórki wychodzi jedna wypustka, która po chwili dzieli się na neuryt dośrodkowy i obwodowy.', zrodlo: 't. IV, s. 5' },
    'komorki-wielobiegunowe': { opis: 'Najliczniejsze w ośrodkowym układzie nerwowym: jeden neuryt i więcej dendrytów.', zrodlo: 't. IV, s. 5' },
    'komorki-wielobiegunowe-z-dlugim-aksonem': { opis: 'Przykład: komórka ruchowa rogu przedniego. Neuryt może być dłuższy niż metr.', zrodlo: 't. IV, s. 5' },
    'komorki-wielobiegunowe-z-krotkim-aksonem': { opis: 'Neuryt krótki, rozgałęzia się blisko ciała komórki, np. w rogu tylnym rdzenia.', zrodlo: 't. IV, s. 6' },
    'neurony-posredniczace': { opis: 'Między neuronem dośrodkowym a odśrodkowym włącza się jeden albo więcej neuronów kojarzeniowych.', zrodlo: 't. IV, s. 2' },
    'komorki-korzeniowe': { opis: 'Długi akson wychodzi z rdzenia przez korzenie brzuszne.', zrodlo: 't. IV, s. 75' },
    'komorki-sznurowe': { opis: 'Akson idzie do istoty białej, zwykle dzieląc się w kształcie litery Y; długie aksony tworzą drogi do mózgowia.', zrodlo: 't. IV, s. 76' },
    'komorki-wewnetrzne': { opis: 'Akson rozgałęzia się w istocie szarej, najczęściej niedaleko komórki.', zrodlo: 't. IV, s. 76' },
  },
});
