// Niskowzgórze warstwa po warstwie – między wzgórzem a odnogą mózgu (t. IV, s. 296–298)
import { przekroj, pas } from '../rdzen/klocki.js';
import warstwy from '../plytki/niskowzgorze-warstwy.js';

const strefy = () => [
  ['peczek-wzgorzowy', 'n1', pas([[-40, -12], [-4, -15], [30, -16], [66, -28]], [11, 11, 11, 9]), { w: [10, -15] }],
  ['peczek-soczewkowy', 'n3', pas([[-32, 12], [-2, 9], [34, 10], [80, -4]], [11, 11, 11, 9]), { w: [16, 10] }],
  ['torebka-wewnetrzna', 'ru', pas([[20, 88], [56, 66], [80, 28], [92, -20], [96, -82]], [24, 28, 26, 24, 26]), { w: [90, -10] }],
];

export default przekroj({
  id: 's-niskowzgorze', tytul: 'Niskowzgórze warstwami', la: 'subthalamus', temat: ['niskowzgorze'],
  siatka: 2,
  obok: [
    { p: warstwy(false), napis: 'z przodu', pola: strefy() },
    { p: warstwy(true), napis: 'z tyłu', pola: strefy() },
  ],
});
