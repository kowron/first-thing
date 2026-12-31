// Sklepienie od hipokampa do ciała suteczkowatego (t. IV, s. 357–361)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-sklepienie', rodzina: 'droga', tytul: 'Sklepienie', la: 'fornix', temat: ['sklepienie'],
  plansza: 'limbiczny', kadr: [-36, 44], obrys: [], klamra: ['slup-sklepienia', 'sklepienie'], gdzie: { 'otwor-miedzykomorowy': [2, -5, 9.6, 0], 'hipokamp#2': [25, -44, -14, [4, 6, 3], 0], 'strzepek-hipokampa#2': [26, -48, 3], 'odnoga-sklepienia#2': [15, -47, 14] },
  uklad: `
    hipokamp | | hipokamp#2 = hipokamp – druga strona
    strzepek-hipokampa | | strzepek-hipokampa#2
    odnoga-sklepienia | spoidlo-sklepienia | odnoga-sklepienia#2
    | trzon-sklepienia |
    przegroda-przezroczysta | czesc-wolna-slupa-sklepienia | otwor-miedzykomorowy
    spoidlo-przednie | czesc-ukryta-slupa-sklepienia |
    | ciala-suteczkowate |
  `,
  polaczenia: `
    hipokamp -> strzepek-hipokampa [z3 x3]
    strzepek-hipokampa -> odnoga-sklepienia [z3 x3]
    hipokamp#2 -> strzepek-hipokampa#2 [z3 x3]
    strzepek-hipokampa#2 -> odnoga-sklepienia#2 [z3 x3]
    odnoga-sklepienia <-> spoidlo-sklepienia [z1 x1]
    spoidlo-sklepienia <-> odnoga-sklepienia#2 [z1 x1]
    odnoga-sklepienia -> trzon-sklepienia [z3 x3]
    odnoga-sklepienia#2 -> trzon-sklepienia [z3 x3]
    trzon-sklepienia -> slup-sklepienia [z3 x3]
    czesc-wolna-slupa-sklepienia -> czesc-ukryta-slupa-sklepienia [z3 x3]
    czesc-ukryta-slupa-sklepienia -> ciala-suteczkowate [z3 x3]
  `,
  ramki: { 'slup-sklepienia': ['czesc-wolna-slupa-sklepienia', 'czesc-ukryta-slupa-sklepienia'], 'sklepienie': ['trzon-sklepienia', 'slup-sklepienia'] },
});
