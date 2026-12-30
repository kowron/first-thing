// Splot sercowy: gałęzie sercowe nerwu błędnego i nerwy sercowe pnia współczulnego; część powierzchowna i głęboka (t. V, s. 233–235, 272–283)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-splot-sercowy', tytul: 'Splot sercowy', la: 'plexus cardiacus', temat: ['splot-sercowy'],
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
});
