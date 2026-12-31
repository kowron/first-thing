// Splot sercowy: gałęzie sercowe nerwu błędnego i nerwy sercowe pnia współczulnego; część powierzchowna i głęboka (t. V, s. 233–235, 272–283)
import { polaczenia } from '../rdzen/klocki.js';
import SERCE from '../plytki/klatka-serce.js';

export default polaczenia({
  id: 's-splot-sercowy', tytul: 'Splot sercowy', la: 'plexus cardiacus', temat: ['splot-sercowy'],
  plansza: { plytka: SERCE, margines: 250 }, klamra: ['nerw-bledny', 'pien-wspolczulny'], obrys: ['splot-sercowy'], gdzie: { 'czesc-powierzchowna-splotu-sercowego': [17.1, 17.1, [6.6, 3.8]], 'zwoje-sercowe': [9.5, 26.6, [2.8, 2.3]], 'czesc-gleboka-splotu-sercowego': [-1.9, 17.1, [6.6, 3.8]], 'zwoj-szyjny-gorny': [36.1, -129.2, [3.8, 8.5]], 'splot-plucny': [-43.7, 41.8, 0], 'splot-wiencowy-serca': [24.7, 70.3, 0], 'splot-aortowy-piersiowy': [57, 17.1, 0] }, tory: { 'galaz-sercowa-nerwu-krtaniowego-gornego': [[-28.5, -133], [-30.4, -76], [-19, -9.5]], 'galezie-sercowe-szyjne-gorne': [[-36.1, -121.6], [-35.1, -62.7], [-21.8, -3.8]], 'galezie-sercowe-szyjne-dolne': [[-40.9, -87.4], [-38.9, -43.7], [-24.7, 0.9]], 'galezie-sercowe-piersiowe': [[-46.5, -47.5], [-42.8, -20.9], [-26.6, 6.6]], 'nerw-sercowy-szyjny-gorny': [[34.2, -112.1], [31.3, -57], [27.5, -4.8]], 'nerw-sercowy-szyjny-srodkowy': [[39.9, -104.5], [38, -51.3], [31.3, -0.9]], 'nerw-sercowy-szyjny-dolny': [[45.6, -76], [43.7, -36.1], [34.2, 3.8]], 'nerwy-sercowe-piersiowe': [[51.3, -41.8], [47.5, -17.1], [36.1, 9.5]] },
  tabela: 1,
  uklad: `
    galaz-sercowa-nerwu-krtaniowego-gornego = g. sercowa n. krtaniowego górnego | | zwoj-szyjny-gorny = zwój szyjny górny
    galezie-sercowe-szyjne-gorne = gg. sercowe szyjne górne | czesc-powierzchowna-splotu-sercowego = część powierzchowna | nerw-sercowy-szyjny-gorny = n. sercowy szyjny górny
    galezie-sercowe-szyjne-dolne = gg. sercowe szyjne dolne | zwoje-sercowe = zwoje sercowe | nerw-sercowy-szyjny-srodkowy = n. sercowy szyjny środkowy
    galezie-sercowe-piersiowe = gg. sercowe piersiowe | czesc-gleboka-splotu-sercowego = część głęboka | nerw-sercowy-szyjny-dolny = n. sercowy szyjny dolny
    | | nerwy-sercowe-piersiowe = nerwy sercowe piersiowe
    |
    |
    splot-plucny = splot płucny | splot-wiencowy-serca = splot wieńcowy serca | splot-aortowy-piersiowy = splot aortowy piersiowy
  `,
  ramki: {
    'nerw-bledny': ['galaz-sercowa-nerwu-krtaniowego-gornego', 'galezie-sercowe-szyjne-gorne', 'galezie-sercowe-szyjne-dolne', 'galezie-sercowe-piersiowe'],
    'pien-wspolczulny': ['zwoj-szyjny-gorny', 'nerw-sercowy-szyjny-gorny', 'nerw-sercowy-szyjny-srodkowy', 'nerw-sercowy-szyjny-dolny', 'nerwy-sercowe-piersiowe'],
    'splot-sercowy': ['czesc-powierzchowna-splotu-sercowego', 'zwoje-sercowe', 'czesc-gleboka-splotu-sercowego'],
  },
  polaczenia: `
    galaz-sercowa-nerwu-krtaniowego-gornego -> splot-sercowy [przyw]
    galezie-sercowe-szyjne-gorne -> splot-sercowy [przyw x3]
    galezie-sercowe-szyjne-dolne -> splot-sercowy [przyw x3]
    galezie-sercowe-piersiowe -> splot-sercowy [przyw x3]
    nerw-sercowy-szyjny-gorny -> splot-sercowy [wspol x3]
    nerw-sercowy-szyjny-srodkowy -> splot-sercowy [wspol x3]
    nerw-sercowy-szyjny-dolny -> splot-sercowy [wspol x3]
    nerwy-sercowe-piersiowe -> splot-sercowy [wspol x3]
    splot-sercowy -> splot-plucny [z2]
    splot-sercowy -> splot-wiencowy-serca [z2 x3]
    splot-sercowy -> splot-aortowy-piersiowy [z2]
  `,
  grupy: {
    'jadro-grzbietowe-nerwu-blednego': ['nerw-bledny'], 'jadro-posrednio-boczne': ['pien-wspolczulny'], 'nerw-krtaniowy-wsteczny': ['galezie-sercowe-szyjne-dolne'],
    'zwoj-szyjny-srodkowy': ['nerw-sercowy-szyjny-srodkowy'], 'zwoj-szyjno-piersiowy': ['nerw-sercowy-szyjny-dolny'], 'zwoje-piersiowe': ['nerwy-sercowe-piersiowe'],
    'nerwy-sercowe-szyjne': ['nerw-sercowy-szyjny-gorny', 'nerw-sercowy-szyjny-srodkowy', 'nerw-sercowy-szyjny-dolny'],
  },
  karty: {
    'czesc-powierzchowna-splotu-sercowego': { opis: 'Mniejsza, pod łukiem aorty. Dochodzą do niej zwykle dwa nerwy z lewej strony: nerw sercowy szyjny górny i dolna gałąź sercowa nerwu błędnego.', zrodlo: 't. V, s. 281' },
    'czesc-gleboka-splotu-sercowego': { opis: 'Większa, za aortą. Wchodzi do niej większość nerwów sercowych.', zrodlo: 't. V, s. 281' },
  },
});
