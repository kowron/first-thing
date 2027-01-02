// Włókno czuciowe rozgałęzia się w górę i w dół, komórki własne rozprowadzają impuls po piętrach i na drugą stronę (t. IV, s. 89–91)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';

export default polaczenia({
  id: 's-uklad-wlasny-rdzenia', tytul: 'Układ własny rdzenia', la: null, temat: ['uklad-wlasny-rdzenia-kregowego'],
  plansza: { plytka: SZYJNY, margines: 260 }, klamra: ['neurony-posredniczace'], przez: { 'neuron-dosrodkowy>komorki-sznurowe': [[124, -108], [99, -89], [74, -66]], 'neuron-dosrodkowy>komorki-wewnetrzne': [[124, -108], [99, -89], [72, -62], [62, -36]], 'neuron-dosrodkowy>komorki-spoidlowe': [[124, -108], [99, -89], [62, -66], [40, -34]], 'komorki-spoidlowe>neuron-odsrodkowy#druga': [[4, 17], [-26, 24]] }, gdzie: { 'komorki-sznurowe': [52, -40, [6, 5]], 'komorki-wewnetrzne': [46, -4, [5, 4.4]], 'komorki-spoidlowe': [27, 10, [5, 4.4]], 'neuron-odsrodkowy': [76, 36, [8, 7]], 'neuron-odsrodkowy#druga': [-76, 36, [8, 7]], 'neuron-odsrodkowy#pietra': [142, 20, 0], 'peczki-wlasne': [92, -8, 0], 'neuron-dosrodkowy': [150, -128, 0] }, tory: { 'neuron-dosrodkowy': [[150, -128], [122, -108], [99, -89], [74, -70]], 'peczki-wlasne': [[92, -8]] },
  tabela: 1,
  uklad: `
    | komorki-sznurowe = komórka sznurowa | peczki-wlasne = pęczki własne (w górę i w dół)
    | | neuron-odsrodkowy#pietra = ruchowe innych pięter [ruch]
    | |
    neuron-dosrodkowy = neuron dośrodkowy [czucie] | komorki-wewnetrzne = komórka wewnętrzna | neuron-odsrodkowy = neuron odśrodkowy [ruch]
    | |
    | komorki-spoidlowe = komórka spoidłowa | neuron-odsrodkowy#druga = po drugiej stronie [ruch]
  `,
  ramki: {
    'neurony-posredniczace': ['komorki-sznurowe', 'komorki-wewnetrzne', 'komorki-spoidlowe'],
    'drogi-wlasne-rdzenia-kregowego': ['peczki-wlasne'],
  },
  polaczenia: `
    neuron-dosrodkowy -> komorki-sznurowe [x3 czucie]
    neuron-dosrodkowy -> komorki-wewnetrzne [x3 czucie]
    neuron-dosrodkowy -> komorki-spoidlowe [czucie]
    komorki-sznurowe -> peczki-wlasne [x3]
    peczki-wlasne -> neuron-odsrodkowy#pietra
    komorki-wewnetrzne -> neuron-odsrodkowy
    komorki-spoidlowe -> neuron-odsrodkowy#druga
  `,
  grupy: {
    'uklad-wlasny-rdzenia-kregowego': ['drogi-wlasne-rdzenia-kregowego', 'neurony-posredniczace', 'neuron-dosrodkowy', 'neuron-odsrodkowy'], 'korzen-grzbietowy': ['neuron-dosrodkowy'], 'zwoj-rdzeniowy': ['neuron-dosrodkowy'],
    'korzen-brzuszny': ['neuron-odsrodkowy'], 'jadra-ruchowe': ['neuron-odsrodkowy'], 'odruch-zgiecia': ['neurony-posredniczace'],
  },
  karty: {
    'neuron-dosrodkowy': { opis: 'Włókno korzenia grzbietowego dzieli się w rdzeniu na gałąź wstępującą i zstępującą, więc sięga kilku neuromerów.', zrodlo: 't. IV, s. 87' },
    'drogi-wlasne-rdzenia-kregowego': { opis: 'Krótkie włókna, których początek i koniec leżą w rdzeniu; łączą jego poszczególne części w jedną czynnościową całość.', zrodlo: 't. IV, s. 89' },
    'peczki-wlasne': { opis: 'Włókna własne skupione tuż wokół istoty szarej; w sznurze tylnym przemieszane z gałęziami włókien korzeniowych.', zrodlo: 't. IV, s. 90' },
    'neurony-posredniczace': { opis: 'Odruchy wieloneuronowe (np. zgięcia) biegną przez neurony pośredniczące; odruchy własne mięśni – tylko przez dwa neurony.', zrodlo: 't. IV, s. 90–91' },
    'komorki-spoidlowe': { opis: 'Ich akson przechodzi na drugą stronę rdzenia.', zrodlo: 't. IV, s. 75–76' },
  },
});
