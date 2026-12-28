// Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa (t. IV, s. 290–294)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-cialo-suteczkowate', tytul: 'Ciało suteczkowate', la: 'corpus mamillare', temat: ['ciala-suteczkowate'],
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
