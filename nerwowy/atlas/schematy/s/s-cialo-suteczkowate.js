// Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa (t. IV, s. 290–294)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-cialo-suteczkowate', tytul: 'Ciało suteczkowate', la: 'corpus mamillare', temat: ['ciala-suteczkowate'],
  plansza: 'limbiczny', kadr: [-46, 40], przez: { 'hipokamp>ciala-suteczkowate': [[26, -34, -6], [19, -42, 6], [9, -42, 17], [3, -30, 22], [2, -14, 23], [2, -5, 18.5], [2, -1, 14], [2.4, -.5, 5], [2.6, -4.6, -4]] }, gdzie: { 'twor-siatkowaty': [5, -31, -9, [2, 2.6, 4], -20], 'nakrywka-srodmozgowia': [5, -27, -14.5, [2, 2, 1.8]] },
  uklad: `
    jadra-przednie-wzgorza | | twor-siatkowaty = twór siatkowaty nakrywki
    | peczek-suteczkowy-glowny |
    | ciala-suteczkowate = ciało suteczkowate: jądro przyśrodkowe i boczne |
    hipokamp | | nakrywka-srodmozgowia
  `,
  polaczenia: `
    hipokamp -> ciala-suteczkowate : czesc-ukryta-slupa-sklepienia [x3 czucie 1]
    nakrywka-srodmozgowia -> ciala-suteczkowate : konar-ciala-suteczkowatego [czucie 1]
    ciala-suteczkowate -> peczek-suteczkowy-glowny [x4 ruch]
    peczek-suteczkowy-glowny -> jadra-przednie-wzgorza : peczek-suteczkowo-wzgorzowy [x3 ruch 1]
    peczek-suteczkowy-glowny -> twor-siatkowaty : peczek-suteczkowo-nakrywkowy [ruch 1]
  `,
  grupy: { 'jadro-suteczkowe-przysrodkowe': ['ciala-suteczkowate'], 'jadro-suteczkowe-boczne': ['ciala-suteczkowate'] },
});
