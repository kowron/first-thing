// Zamknięta pętla od hipokampa z powrotem do hipokampa (t. IV, s. 361)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-krag-limbiczny', rodzina: 'droga', tytul: 'Krąg limbiczny', la: null, temat: ['krag-limbiczny'],
  plansza: 'limbiczny', kadr: [-46, 60],
  uklad: `
    | zakret-obreczy |
    jadra-przednie-wzgorza | | zakret-hipokampa
    ciala-suteczkowate | | hipokamp
    | sklepienie |
  `,
  polaczenia: `
    hipokamp -> sklepienie [z3 x3]
    sklepienie -> ciala-suteczkowate [z3 x3]
    ciala-suteczkowate -> jadra-przednie-wzgorza : peczek-suteczkowo-wzgorzowy [z3 x3 1]
    jadra-przednie-wzgorza -> zakret-obreczy : konar-wzgorza-przedni [z3 x3 1]
    zakret-obreczy -> zakret-hipokampa : obrecz [z3 x3 1]
    zakret-hipokampa -> hipokamp : wlokna-przeszywajace [z3 x3 1]
  `,
});
