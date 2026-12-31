// Piramida kości skroniowej od dołu: otwór kanalika ślimaka przy dole szyjnym, kanał tętnicy szyjnej. Źródło i zasady: _piramida.js.
import { elipsa, podklad } from '../rdzen/klocki.js';
import W from './wolumen/piramida-dol.js';
import { OTW, podpisz } from './_piramida.js';
export default podklad(podpisz(W, { id: 'piramida-od-dolu', nazwa: 'Piramida', poziom: 'od dołu, przód u góry', la: 'pars petrosa', pola: [
  [0, 'kosc', elipsa(-47, -14, 11, 9), { kol: '#CDB892', brzeg: null, miekko: 3 }], [0, 'jama', elipsa(-47, -14, 7.4, 6), OTW], ['dol-szyjny', 'jama', elipsa(-31, 7, 10, 8.4, 20), { kol: '#86684E', sciana: 1, brzeg: ['#A58A64', 1, .5], miekko: 3, w: [-29, 6] }], ['otwor-zewnetrzny-kanalika-slimaka', 'jama', [[-50, 8], [-45, 4], [-41, 8], [-45, 13]], { ...OTW, w: [-46, 8] }], ['kanalik-slimaka', 0, elipsa(-46, 8, 7, 7), { w: [-47, 11] }],
] }));
