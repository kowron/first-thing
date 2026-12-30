// Splot podbrzuszny dolny: trzy dopływy i sploty narządów miednicy; obie płci na jednym rysunku, bo nie ma przełącznika wariantów (t. V, s. 290–294)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-splot-podbrzuszny-dolny', tytul: 'Splot podbrzuszny dolny', la: 'plexus hypogastricus inferior', temat: ['splot-podbrzuszny-dolny'],
  tabela: 1,
  uklad: `
    nerwy-podbrzuszne = nn. podbrzuszne | nerwy-trzewne-krzyzowe = nn. trzewne krzyżowe | nerwy-trzewne-miedniczne = nn. trzewne miedniczne
    |
    |
    splot-odbytniczy-srodkowy = splot odbytniczy środkowy | zwoje-miedniczne = zwoje miedniczne | splot-pecherzowy = splot pęcherzowy
    splot-odbytniczy-dolny = splot odbytniczy dolny | nerw-sromowy = n. sromowy |
    ~m = u mężczyzny | | ~k = u kobiety
    |
    splot-sterczowy = splot sterczowy | splot-nasieniowodowy = splot nasieniowodowy | zwoj-szyjki-macicy = zwój szyjki macicy
    |
    sploty-jamiste-pracia = sploty jamiste prącia | nerw-grzbietowy-pracia = n. grzbietowy prącia | sploty-jamiste-lechtaczki = sploty jamiste łechtaczki
  `,
  ramki: {
    'splot-podbrzuszny-dolny': ['zwoje-miedniczne'],
    'splot-maciczno-pochwowy': ['zwoj-szyjki-macicy'],
  },
  polaczenia: `
    nerwy-podbrzuszne -> splot-podbrzuszny-dolny [wspol x3]
    nerwy-trzewne-krzyzowe -> splot-podbrzuszny-dolny [wspol x2]
    nerwy-trzewne-miedniczne -> splot-podbrzuszny-dolny [przyw x3]
    splot-podbrzuszny-dolny -> splot-odbytniczy-srodkowy [z2]
    splot-podbrzuszny-dolny -> splot-pecherzowy [z2]
    splot-podbrzuszny-dolny -> splot-odbytniczy-dolny [z2]
    nerw-sromowy -> splot-odbytniczy-dolny [z3]
    splot-podbrzuszny-dolny -> splot-sterczowy [z2]
    splot-podbrzuszny-dolny -> splot-maciczno-pochwowy [z2]
    splot-sterczowy -> splot-nasieniowodowy [z2]
    splot-sterczowy -> sploty-jamiste-pracia [z2]
    nerw-grzbietowy-pracia -> sploty-jamiste-pracia [z3]
    splot-maciczno-pochwowy -> sploty-jamiste-lechtaczki [z2]
  `,
  grupy: {
    'splot-podbrzuszny-gorny': ['nerwy-podbrzuszne'], 'zwoje-krzyzowe': ['nerwy-trzewne-krzyzowe'], 'jadro-krzyzowe-przywspolczulne': ['nerwy-trzewne-miedniczne'],
    'splot-odbytniczy-gorny': ['splot-odbytniczy-srodkowy'], 'nerwy-pecherzowe-gorne': ['splot-pecherzowy'], 'nerwy-pecherzowe-dolne': ['splot-pecherzowy'], 'splot-moczowodowy': ['splot-pecherzowy'],
    'splot-jajnikowy': ['splot-maciczno-pochwowy'], 'nerwy-pochwowe': ['splot-maciczno-pochwowy'],
    'nerwy-jamiste-pracia': ['sploty-jamiste-pracia'], 'nerwy-jamiste-lechtaczki': ['sploty-jamiste-lechtaczki'],
  },
});
