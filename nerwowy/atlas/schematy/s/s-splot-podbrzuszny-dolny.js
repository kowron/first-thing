// Splot podbrzuszny dolny: trzy dopływy i sploty narządów miednicy; obie płci na jednym rysunku, bo nie ma przełącznika wariantów (t. V, s. 290–294)
import { polaczenia } from '../rdzen/klocki.js';
import MIEDNICA from '../plytki/miednica-bok.js';

export default polaczenia({
  id: 's-splot-podbrzuszny-dolny', tytul: 'Splot podbrzuszny dolny', la: 'plexus hypogastricus inferior', temat: ['splot-podbrzuszny-dolny'],
  plansza: { plytka: MIEDNICA, margines: 250 }, kadr: [-20, 140], gdzie: { 'zwoje-miedniczne': [18.5, 77, [4.4, 5.9]], 'splot-odbytniczy-srodkowy': [30.3, 85.8, 0], 'splot-pecherzowy': [-2.2, 91.8, 0], 'splot-odbytniczy-dolny': [24.4, 121.4, 0], '~m': [-74.7, 82.9, 0], '~k': [150.2, 65.1, 0], 'splot-sterczowy': [-2.2, 115.4, 0], 'splot-nasieniowodowy': [-18.5, 103.6, 0], 'zwoj-szyjki-macicy': [136.9, 96.2, 0], 'sploty-jamiste-pracia': [-34.8, 136.2, 0], 'sploty-jamiste-lechtaczki': [136.9, 121.4, 0], 'splot-maciczno-pochwowy': [136.9, 96.2, 0] }, tory: { 'nerwy-podbrzuszne': [[-27.4, 0], [-12.6, 37], [6.7, 63.6]], 'nerwy-trzewne-krzyzowe': [[21.5, 29.6], [22.9, 54.8]], 'nerwy-trzewne-miedniczne': [[42.2, 50.3], [31.8, 66.6]], 'nerw-sromowy': [[49.6, 69.6], [46.6, 103.6], [34.8, 121.4]], 'nerw-grzbietowy-pracia': [[-12.6, 130.2], [-24.4, 127.3]] },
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
    splot-podbrzuszny-dolny -> splot-maciczno-pochwowy [z2 przer]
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
