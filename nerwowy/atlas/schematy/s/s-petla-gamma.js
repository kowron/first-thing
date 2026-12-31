// Komórki alfa kurczą mięsień, gamma napinają wrzeciono (t. IV, s. 90–91)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJNY from '../plytki/rdzen-szyjny.js';
import WRZECIONO from '../plytki/wrzeciono-miesniowe.js';

export default polaczenia({
  id: 's-petla-gamma', rodzina: 'droga', tytul: 'Pętla gamma', la: null, temat: ['petla-gamma'],
  plansza: { plytka: SZYJNY, margines: 120, kadr: [-137, 139, -24, 146], wstawki: [{ p: WRZECIONO, u: 288, v: 4, sk: .84 }] }, klamra: [], stoi: ['petla-gamma'], przez: { 'komorki-ruchowe-alfa>jednostka-motoryczna': [[100, 88], [136, 120], [176, 118]], 'komorki-ruchowe-gamma>wrzeciona-miesniowe': [[106, 90], [142, 124], [214, 132], [272, 108], [288, 70]] }, gdzie: { 'komorki-ruchowe-alfa': [70, 30, [9, 8]], 'komorki-ruchowe-gamma': [88, 46, [5, 4.4]], 'jednostka-motoryczna': [214, 86, 0], 'wrzeciona-miesniowe': [291, -6, 0], 'petla-gamma': [120, -150] }, tory: { 'neuron-dosrodkowy': [[232, -62], [176, -118], [132, -112], [99, -89], [66, -62], [60, -16]] },
  uklad: `
    komorki-ruchowe-alfa [ruch] | | komorki-ruchowe-gamma [ruch]
    | neuron-dosrodkowy [droga] |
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
