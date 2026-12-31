// Pień współczulny od czaszki do kości guzicznej – słup zwojów i to, co od nich odchodzi do narządów (t. V, s. 266–274, 278–286, 290–291)
import { polaczenia } from '../rdzen/klocki.js';
import TULOW from '../plytki/tulow-srodek.js';

export default polaczenia({
  id: 's-pien-wspolczulny', tytul: 'Pień współczulny', la: 'truncus sympathicus', temat: ['pien-wspolczulny'],
  plansza: { plytka: TULOW, margines: 250, zwojki: [[-9.2, -95.6, 1.1, 1.9], [-9.2, -86.8, 1.1, 1.9], [-9.2, -78.4, 1.1, 1.9], [-9.2, -68.8, 1.1, 1.9], [-9.2, -57.6, 1.1, 1.9], [-9.2, -46.8, 1.1, 1.9], [-9.2, -36, 1.1, 1.9], [-9.2, -25.2, 1.1, 1.9], [-9.2, -13.6, 1.1, 1.9], [-9.2, -2.8, 1.1, 1.9], [-9.2, 8.4, 1.1, 1.9], [-7.6, 20.8, 1.1, 1.8], [-7.6, 32.8, 1.1, 1.8], [-7.6, 45.2, 1.1, 1.8], [-7.6, 57.6, 1.1, 1.8], [-7.6, 70.4, 1.1, 1.8], [-6, 82, 0.9, 1.4], [-6, 90.8, 0.9, 1.4], [-6, 98.8, 0.9, 1.4], [-6, 106.8, 0.9, 1.4]] }, przez: { 'zwoj-szyjny-gorny>nerwy-sercowe-szyjne': [[-5.6, -118], [-5.2, -94]], 'zwoje-piersiowe>zwoje-ledzwiowe': [[-9.2, -14], [-8, 22]], 'zwoj-szyjno-piersiowy>zwoje-piersiowe': [[-9.2, -78]] }, gdzie: { 'zwoj-szyjny-gorny': [-9.2, -132.4, [1.6, 4.4]], 'zwoj-szyjny-srodkowy': [-9.6, -114.8, [1.4, 2]], 'zwoj-szyjno-piersiowy': [-10.4, -102, [1.8, 3.2]], 'zwoje-piersiowe': [-9.2, -46.8, [1.6, 2.8]], 'zwoje-ledzwiowe': [-7.6, 45.2, [1.6, 2.8]], 'zwoje-krzyzowe': [-6, 94.8, [1.4, 2.4]], 'zwoj-nieparzysty': [0, 122, [1.4, 1.2]], 'nerw-szyjno-tetniczy-wewnetrzny': [-8, -142.8, 0], 'nerwy-sercowe-szyjne': [-0.8, -62.8, 0], 'nerwy-sercowe-piersiowe': [2.4, -54, 0], 'nerw-trzewny-wiekszy': [-2.4, 7.6, 0], 'nerw-trzewny-mniejszy': [-4, 19.6, 0], 'nerwy-trzewne-ledzwiowe': [0.8, 57.2, 0], 'nerwy-trzewne-krzyzowe': [-13.6, 106.8, 0] }, tory: { 'nerw-szyjno-tetniczy-wewnetrzny': [[-8, -142.8]], 'nerwy-sercowe-szyjne': [[-4.8, -82], [-0.8, -62.8]], 'nerwy-sercowe-piersiowe': [[-4, -56.4], [2.4, -54]], 'nerw-trzewny-wiekszy': [[-5.6, -26], [-2.4, 7.6]], 'nerw-trzewny-mniejszy': [[-6.8, -2], [-4, 19.6]], 'nerwy-trzewne-ledzwiowe': [[-3.2, 52], [0.8, 57.2]], 'nerwy-trzewne-krzyzowe': [[-13.6, 106.8]] },
  uklad: `
    zwoj-szyjny-gorny = zwój górny (szyja) [zwoj] | nerw-szyjno-tetniczy-wewnetrzny = n. szyjno-tętniczy wewn. [ws]
    zwoj-szyjny-srodkowy = zwój środkowy [zwoj] | nerwy-sercowe-szyjne = nn. sercowe szyjne [ws]
    zwoj-szyjno-piersiowy = zwój gwiaździsty [zwoj] |
    zwoje-piersiowe = zwoje piersiowe [zwoj] | nerwy-sercowe-piersiowe = nn. sercowe piersiowe [ws]
     | nerw-trzewny-wiekszy = n. trzewny większy [ws]
     | nerw-trzewny-mniejszy = n. trzewny mniejszy [ws]
    zwoje-ledzwiowe = zwoje lędźwiowe [zwoj] | nerwy-trzewne-ledzwiowe = nn. trzewne lędźwiowe [ws]
    zwoje-krzyzowe = zwoje krzyżowe [zwoj] | nerwy-trzewne-krzyzowe = nn. trzewne krzyżowe [ws]
    zwoj-nieparzysty = zwój nieparzysty [zwoj] |
  `,
  polaczenia: `
    zwoj-szyjny-gorny - zwoj-szyjny-srodkowy [x3 wspol]
    zwoj-szyjny-srodkowy - zwoj-szyjno-piersiowy [x3 wspol]
    zwoj-szyjno-piersiowy - zwoje-piersiowe [x3 wspol]
    zwoje-piersiowe - zwoje-ledzwiowe [x3 wspol]
    zwoje-ledzwiowe - zwoje-krzyzowe [x3 wspol]
    zwoje-krzyzowe - zwoj-nieparzysty [x2 wspol]
    zwoj-szyjny-gorny -> nerw-szyjno-tetniczy-wewnetrzny [x2 wspol]
    zwoj-szyjny-gorny -> nerwy-sercowe-szyjne [wspol]
    zwoj-szyjny-srodkowy -> nerwy-sercowe-szyjne [wspol]
    zwoj-szyjno-piersiowy -> nerwy-sercowe-szyjne [wspol]
    zwoje-piersiowe -> nerwy-sercowe-piersiowe [x2 wspol]
    zwoje-piersiowe -> nerw-trzewny-wiekszy [x2 wspol]
    zwoje-piersiowe -> nerw-trzewny-mniejszy [wspol]
    zwoje-ledzwiowe -> nerwy-trzewne-ledzwiowe [x2 wspol]
    zwoje-krzyzowe -> nerwy-trzewne-krzyzowe [x2 wspol]
  `,
  grupy: {
    'czesc-szyjna-pnia-wspolczulnego': ['zwoj-szyjny-gorny', 'zwoj-szyjny-srodkowy', 'zwoj-szyjno-piersiowy'], 'czesc-piersiowa-pnia-wspolczulnego': ['zwoje-piersiowe'],
    'czesc-ledzwiowa-pnia-wspolczulnego': ['zwoje-ledzwiowe'], 'czesc-miedniczna-pnia-wspolczulnego': ['zwoje-krzyzowe', 'zwoj-nieparzysty'],
    'zwoje-pnia-wspolczulnego': ['zwoj-szyjny-gorny', 'zwoj-szyjny-srodkowy', 'zwoj-szyjno-piersiowy', 'zwoje-piersiowe', 'zwoje-ledzwiowe', 'zwoje-krzyzowe', 'zwoj-nieparzysty'],
    'galezie-miedzyzwojowe': ['zwoj-szyjny-gorny', 'zwoj-szyjny-srodkowy', 'zwoj-szyjno-piersiowy', 'zwoje-piersiowe', 'zwoje-ledzwiowe', 'zwoje-krzyzowe'],
    'galezie-laczace-szare': ['zwoj-szyjny-gorny', 'zwoj-szyjny-srodkowy', 'zwoj-szyjno-piersiowy', 'zwoje-piersiowe', 'zwoje-ledzwiowe', 'zwoje-krzyzowe'],
    'galezie-laczace-biale': ['zwoj-szyjno-piersiowy', 'zwoje-piersiowe', 'zwoje-ledzwiowe'],
    'galezie-poprzeczne': ['zwoje-krzyzowe'], 'zwoj-kregowy': ['zwoj-szyjny-srodkowy'], 'zwoj-szyjny-dolny': ['zwoj-szyjno-piersiowy'], 'petla-podobojczykowa': ['zwoj-szyjno-piersiowy'],
    'galezie-do-splotu-aortowego-piersiowego': ['zwoje-piersiowe'], 'galezie-do-splotu-plucnego': ['zwoje-piersiowe'],
    'splot-sercowy': ['nerwy-sercowe-szyjne', 'nerwy-sercowe-piersiowe'], 'zwoj-nerwu-trzewnego': ['nerw-trzewny-wiekszy'], 'splot-nadnerczowy': ['nerw-trzewny-wiekszy'],
    'splot-trzewny': ['nerw-trzewny-wiekszy', 'nerwy-trzewne-ledzwiowe'], 'galaz-nerkowa-nerwu-trzewnego-mniejszego': ['nerw-trzewny-mniejszy'], 'zwoj-aortowo-nerkowy': ['nerw-trzewny-mniejszy'],
    'nerw-trzewny-najnizszy': ['nerw-trzewny-mniejszy'], 'splot-podbrzuszny-dolny': ['nerwy-trzewne-krzyzowe'],
  },
  karty: {
    'zwoj-szyjny-gorny': { opis: 'Część szyjna ma 2–5 zwojów: typowo górny, środkowy, kręgowy i dolny (zwykle złączony z pierwszym piersiowym w gwiaździsty).', zrodlo: 't. V, s. 267' },
    'nerwy-sercowe-szyjne': { opis: 'Trzy nerwy (górny, środkowy, dolny) do splotu sercowego.', zrodlo: 't. V, s. 272–273' },
    'nerwy-sercowe-piersiowe': { opis: 'Od górnych 5 zwojów piersiowych do splotu sercowego.', zrodlo: 't. V, s. 278–279' },
    'nerw-trzewny-wiekszy': { opis: 'Zwykle od 6.–10. zwoju piersiowego; przez przeponę do splotu trzewnego.', zrodlo: 't. V, s. 279–280' },
    'nerw-trzewny-mniejszy': { opis: 'Od 10. i 11. zwoju piersiowego; najniższy nerw trzewny bywa osobnym pniem.', zrodlo: 't. V, s. 280–281' },
    'nerwy-trzewne-ledzwiowe': { opis: 'Zwykle cztery; do splotu trzewnego, międzykrezkowego i podbrzusznego górnego, częściowo wprost do trzew.', zrodlo: 't. V, s. 286' },
    'nerwy-trzewne-krzyzowe': { opis: 'Do splotu podbrzusznego dolnego.', zrodlo: 't. V, s. 291' },
    'zwoj-nieparzysty': { opis: 'Zwój guziczny, w którym często łączą się oba pnie.', zrodlo: 't. V, s. 290–291' },
    'zwoje-piersiowe': { opis: 'Część piersiowa: 10–12 zwojów; wszystkie mają gałęzie łączące białe i szare.', zrodlo: 't. V, s. 278' },
    'zwoje-ledzwiowe': { opis: 'Część lędźwiowa: 2–6, najczęściej 3–4 zwoje.', zrodlo: 't. V, s. 284' },
    'zwoje-krzyzowe': { opis: 'Część miedniczna: 2–6 zwojów; nie mają gałęzi łączących białych, oba pnie łączą gałęzie poprzeczne.', zrodlo: 't. V, s. 290–291' },
  },
});
