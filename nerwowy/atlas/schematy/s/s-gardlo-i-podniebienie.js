// Gardło i podniebienie miękkie – trzy źródła splotu gardłowego i mięśnie, które zaopatruje (t. V, s. 196, 199, 226–227, 230, 272)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';

export default polaczenia({
  id: 's-gardlo-i-podniebienie', tytul: 'Splot gardłowy', la: 'plexus pharyngeus', temat: ['splot-gardlowy'],
  plansza: { plytka: GLOWA, margines: 250 }, kadr: [-40, 110, -105, 75], gdzie: { 'splot-gardlowy': [-15, 60, [4, 9]], 'galaz-miesnia-rylcowo-gardlowego': [-8, 46, 0], 'miesien-dzwigacz-podniebienia-miekkiego': [-26, 42, 0], 'nerw-miesnia-napinacza-podniebienia-miekkiego': [-28, 29, 0] }, tory: { 'nerw-jezykowo-gardlowy': [[25, 14], [12, 24], [2, 36]], 'galaz-miesnia-rylcowo-gardlowego': [[-8, 46]], 'galezie-gardlowe-nerwu-jezykowo-gardlowego': [[27, 18], [14, 32], [2, 50]], 'galezie-gardlowe-nerwu-blednego': [[28, 24], [17, 42], [4, 60]], 'galezie-krtaniowo-gardlowe': [[4, 84], [-6, 72]], 'nerw-zuchwowy': [[6, -2], [-5, 4], [-12, 12]], 'nerw-miesnia-napinacza-podniebienia-miekkiego': [[-28, 29]] },
  uklad: `
    nerw-jezykowo-gardlowy = n. językowo-gardłowy (IX) [ruch] | | galaz-miesnia-rylcowo-gardlowego = m. rylcowo-gardłowy
    galezie-gardlowe-nerwu-jezykowo-gardlowego = gg. gardłowe n. IX [czucie] | |
    galezie-gardlowe-nerwu-blednego = gg. gardłowe n. X [ruch] | splot-gardlowy | miesien-dzwigacz-podniebienia-miekkiego = mięśnie gardła i podniebienia
    galezie-krtaniowo-gardlowe = pień współczulny [ws] | |
    nerw-zuchwowy = n. żuchwowy (V3) [ruch] | | nerw-miesnia-napinacza-podniebienia-miekkiego = m. napinacz podniebienia
  `,
  polaczenia: `
    nerw-jezykowo-gardlowy -> galaz-miesnia-rylcowo-gardlowego [x2 ruch]
    galezie-gardlowe-nerwu-jezykowo-gardlowego -> splot-gardlowy [x2 czucie]
    galezie-gardlowe-nerwu-blednego -> splot-gardlowy [x3 ruch]
    galezie-krtaniowo-gardlowe -> splot-gardlowy [x1 wspol]
    splot-gardlowy -> miesien-dzwigacz-podniebienia-miekkiego [x3 ruch]
    nerw-zuchwowy -> nerw-miesnia-napinacza-podniebienia-miekkiego [x2 ruch]
  `,
  grupy: { 'galaz-wewnetrzna-nerwu-dodatkowego': ['galezie-gardlowe-nerwu-blednego'], 'nerw-bledny': ['galezie-gardlowe-nerwu-blednego'], 'zwoj-szyjny-gorny': ['galezie-krtaniowo-gardlowe'] },
  bez: { 'nerwy-podniebienne-mniejsze': 'czucie podniebienia miękkiego z V2 – na schematach nerwu szczękowego i zwoju skrzydłowo-podniebiennego', 'galaz-gardlowa-zwoju-skrzydlowo-podniebiennego': 'czucie sklepienia gardła z V2 – na schemacie zwoju skrzydłowo-podniebiennego',
    'galezie-ciesni-gardzieli': 'czucie cieśni gardzieli z V3 – na schemacie nerwu żuchwowego', 'galezie-migdalkowe': 'czucie migdałka z IX – na schemacie nerwu językowo-gardłowego', 'splot-migdalkowy': 'splot czuciowy migdałka – nie należy do splotu gardłowego',
    'nerw-krtaniowy-gorny': 'krtań – osobny schemat', 'galaz-zewnetrzna-nerwu-krtaniowego-gornego': 'zwieracz gardła dolny – na schemacie nerwów krtani', 'galaz-wewnetrzna-nerwu-krtaniowego-gornego': 'czucie krtani – na schemacie nerwów krtani',
    'galezie-gardlowe-nerwu-krtaniowego-gornego': 'na schemacie nerwów krtani', 'galezie-gardlowe-nerwu-krtaniowego-wstecznego': 'na schemacie nerwów krtani' },
  karty: {
    'splot-gardlowy': { opis: 'Leży na błonie mięśniowej gardła. Włókna ruchowe idą do mięśni gardła i podniebienia miękkiego, czuciowe i wydzielnicze do błony śluzowej gardła.', zrodlo: 't. V, s. 230' },
    'miesien-dzwigacz-podniebienia-miekkiego': { tytul: 'Mięśnie splotu gardłowego', opis: 'Dźwigacz podniebienia miękkiego, mięsień języczka, podniebienno-językowy i podniebienno-gardłowy oraz zwieracze gardła.', zrodlo: 't. V, s. 230' },
    'galezie-gardlowe-nerwu-blednego': { opis: 'Sporo ich włókien pochodzi od nerwu XI – z jego gałęzi wewnętrznej.', zrodlo: 't. V, s. 230' },
    'galezie-gardlowe-nerwu-jezykowo-gardlowego': { opis: 'Tu pokazane czucie gardła. Prowadzą też włókna ruchowe, zwłaszcza do zwieracza gardła górnego.', zrodlo: 't. V, s. 226, 245' },
    'nerw-miesnia-napinacza-podniebienia-miekkiego': { opis: 'Od nerwu skrzydłowego przyśrodkowego (V3); część autorów wywodzi te włókna ze splotu gardłowego.', zrodlo: 't. V, s. 199, 207' },
  },
});
