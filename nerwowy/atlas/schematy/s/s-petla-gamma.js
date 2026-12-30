// Komórki alfa kurczą mięsień, gamma napinają wrzeciono (t. IV, s. 90–91)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-petla-gamma', rodzina: 'droga', tytul: 'Pętla gamma', la: null, temat: ['petla-gamma'],
  uklad: `
    komorki-ruchowe-alfa [ruch] | | komorki-ruchowe-gamma [ruch]
    | neuron-dosrodkowy |
    | wrzeciona-miesniowe |
    jednostka-motoryczna | |
  `,
  polaczenia: `
    komorki-ruchowe-alfa -> jednostka-motoryczna [ruch x4]
    komorki-ruchowe-gamma -> wrzeciona-miesniowe [ruch x1]
    wrzeciona-miesniowe -> neuron-dosrodkowy [czucie x2]
    neuron-dosrodkowy -> komorki-ruchowe-alfa [czucie x2]
  `,
  ramki: { 'petla-gamma': ['komorki-ruchowe-alfa', 'komorki-ruchowe-gamma', 'neuron-dosrodkowy', 'wrzeciona-miesniowe'] },
});
