// Odruch prosty z dwóch neuronów i złożony z wielu (t. IV, s. 2, 90–92)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-luk-odruchowy', rodzina: 'droga', tytul: 'Łuk odruchowy', la: null, temat: ['luk-odruchowy'],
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
