// Odruch prosty z dwóch neuronów i złożony z wielu (t. IV, s. 2, 90–92)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';
import WRZECIONO from '../plytki/wrzeciono-miesniowe.js';
import SKORA from '../plytki/skora.js';

export default polaczenia({
  id: 's-luk-odruchowy', rodzina: 'droga', tytul: 'Łuk odruchowy', la: null, temat: ['luk-odruchowy'],
  plansza: { plytka: SZYJNY, margines: 100, wstawki: [{ p: WRZECIONO, u: -250, v: 34, sk: .66 }, { p: SKORA, u: 262, v: -46, sk: .42 }, { p: WRZECIONO, u: 304, v: 128, sk: .8, wyc: [-113, -40, -46, 40] }] }, klamra: [], stoi: ['odruch-wlasny-miesnia', 'odruch-zgiecia', 'luk-odruchowy'], przez: { 'zwoj-rdzeniowy>synapsa': [[-99, -89], [-66, -64], [-54, -30]], 'receptor#2>zwoj-rdzeniowy#2': [[236, -60], [190, -104]], 'zwoj-rdzeniowy#2>neurony-posredniczace': [[99, -89], [66, -64], [54, -34]], 'jadra-ruchowe#2>narzad-wykonawczy#2': [[104, 92], [142, 126], [180, 140]] }, gdzie: { receptor: [-248, 42, 0], 'zwoj-rdzeniowy': [-146, -122, [12, 8], 38], synapsa: [-66, 20, 0], 'jadra-ruchowe': [-78, 38, [8, 7]], 'narzad-wykonawczy': [-300, 110, 0], 'receptor#2': [272, -6, 0], 'zwoj-rdzeniowy#2': [146, -122, [12, 8], -38], 'neurony-posredniczace': [46, -4, [7, 6]], 'jadra-ruchowe#2': [78, 38, [8, 7]], 'narzad-wykonawczy#2': [222, 136, 0], 'odruch-wlasny-miesnia': [-236, -150], 'odruch-zgiecia': [236, -150], 'luk-odruchowy': [0, -170] }, tory: { 'neuron-dosrodkowy': [[-214, -20], [-176, -100]], 'neuron-odsrodkowy': [[-104, 92], [-140, 128], [-200, 142], [-264, 136]] },
  uklad: `
    receptor | | receptor#2 = receptor w skórze
    zwoj-rdzeniowy [zwoj] | | zwoj-rdzeniowy#2 [zwoj]
    synapsa | | neurony-posredniczace
    jadra-ruchowe | | jadra-ruchowe#2
    narzad-wykonawczy | | narzad-wykonawczy#2
  `,
  polaczenia: `
    receptor -> zwoj-rdzeniowy : neuron-dosrodkowy [czucie x3 1]
    zwoj-rdzeniowy -> synapsa [czucie x3]
    synapsa -> jadra-ruchowe [czucie x3]
    jadra-ruchowe -> narzad-wykonawczy : neuron-odsrodkowy [ruch x3 1]
    receptor#2 -> zwoj-rdzeniowy#2 [czucie x3]
    zwoj-rdzeniowy#2 -> neurony-posredniczace [czucie x3]
    neurony-posredniczace -> jadra-ruchowe#2 [am x3]
    jadra-ruchowe#2 -> narzad-wykonawczy#2 [ruch x3]
  `,
  ramki: { 'odruch-wlasny-miesnia': ['receptor', 'zwoj-rdzeniowy', 'synapsa', 'jadra-ruchowe', 'narzad-wykonawczy'], 'odruch-zgiecia': ['receptor#2', 'zwoj-rdzeniowy#2', 'neurony-posredniczace', 'jadra-ruchowe#2', 'narzad-wykonawczy#2'], 'luk-odruchowy': ['odruch-wlasny-miesnia', 'odruch-zgiecia'] },
});
