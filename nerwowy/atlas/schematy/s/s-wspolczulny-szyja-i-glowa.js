// Część szyjna pnia współczulnego – cztery zwoje, ich gałęzie i sploty wspinające się po tętnicach; włókna biegną w górę (t. V, s. 266–274)
import { polaczenia } from '../rdzen/klocki.js';
import SZYJA from '../plytki/szyja-bok.js';

export default polaczenia({
  id: 's-wspolczulny-szyja-i-glowa', tytul: 'Współczulny: szyja i głowa', la: 'pars cervicalis trunci sympathici', temat: ['czesc-szyjna-pnia-wspolczulnego'],
  plansza: { plytka: SZYJA, margines: 260 }, gdzie: { 'zwoj-szyjny-gorny': [6, -26, [3.4, 11]], 'zwoj-szyjny-srodkowy': [4, 38, [3, 4]], 'zwoj-kregowy': [6, 54, [2.6, 3]], 'zwoj-szyjno-piersiowy': [12, 76, [4.4, 6]], 'nerw-skalisty-gleboki': [-34, -84, 0], 'splot-szyjno-tetniczy-wewnetrzny': [-6, -66, 0], 'splot-jamisty': [-28, -106, 0], 'nerw-szyjno-zylny': [24, -58, 0], 'splot-szyjno-tetniczy-zewnetrzny': [-20, -36, 0], 'galezie-krtaniowo-gardlowe': [-26, -8, 0], 'nerw-sercowy-szyjny-gorny': [-16, 104, 0], 'nerw-sercowy-szyjny-srodkowy': [-8, 112, 0], 'nerw-sercowy-szyjny-dolny': [2, 120, 0], 'nerwy-szyjno-tetnicze-wspolne': [-12, 22, 0], 'galezie-tarczowe': [-26, 44, 0], 'splot-kregowy': [26, 18, 0], 'splot-podobojczykowy': [-30, 84, 0], 'petla-podobojczykowa': [2, 68, 0] }, tory: { 'nerw-skalisty-gleboki': [[-14, -84], [-34, -84]], 'splot-szyjno-tetniczy-wewnetrzny': [[-4, -56], [-8, -72]], 'splot-jamisty': [[-14, -92], [-28, -106]], 'nerw-szyjno-zylny': [[24, -58]], 'splot-szyjno-tetniczy-zewnetrzny': [[-20, -36]], 'galezie-krtaniowo-gardlowe': [[-26, -8]], 'nerw-sercowy-szyjny-gorny': [[-6, 10], [-14, 60], [-16, 104]], 'nerw-sercowy-szyjny-srodkowy': [[-4, 70], [-8, 112]], 'nerw-sercowy-szyjny-dolny': [[2, 120]], 'nerwy-szyjno-tetnicze-wspolne': [[-12, 22]], 'galezie-tarczowe': [[-26, 44]], 'nerwy-kregowe': [[18, 40]], 'petla-podobojczykowa': [[0, 68]] },
  uklad: `
    nerw-skalisty-gleboki = n. skalisty głęboki [ws] | splot-szyjno-tetniczy-wewnetrzny = splot t. szyjnej wewn. | splot-jamisty = splot jamisty (oko)
    nerw-szyjno-zylny = n. szyjno-żylny [ws] | zwoj-szyjny-gorny = zwój górny [zwoj] | splot-szyjno-tetniczy-zewnetrzny = splot t. szyjnej zewn.
    galezie-krtaniowo-gardlowe = gg. krtaniowo-gardłowe [ws] | | nerw-sercowy-szyjny-gorny = n. sercowy górny [ws]
    nerwy-szyjno-tetnicze-wspolne = nn. szyjno-tętnicze wspólne [ws] | zwoj-szyjny-srodkowy = zwój środkowy [zwoj] | nerw-sercowy-szyjny-srodkowy = n. sercowy środkowy [ws]
    galezie-tarczowe = gg. tarczowe [ws] | zwoj-kregowy = zwój kręgowy [zwoj] | splot-kregowy = splot kręgowy
     | petla-podobojczykowa = pętla podobojczykowa [ws] |
    splot-podobojczykowy = splot podobojczykowy | zwoj-szyjno-piersiowy = zwój gwiaździsty [zwoj] | nerw-sercowy-szyjny-dolny = n. sercowy dolny [ws]
  `,
  polaczenia: `
    zwoj-szyjno-piersiowy -> petla-podobojczykowa [x3 wspol prosto]
    petla-podobojczykowa -> zwoj-kregowy [x3 wspol prosto]
    zwoj-kregowy -> zwoj-szyjny-srodkowy [x3 wspol prosto]
    zwoj-szyjny-srodkowy -> zwoj-szyjny-gorny [x3 wspol prosto]
    zwoj-szyjny-gorny -> splot-szyjno-tetniczy-wewnetrzny [x2 wspol]
    splot-szyjno-tetniczy-wewnetrzny -> nerw-skalisty-gleboki [wspol]
    splot-szyjno-tetniczy-wewnetrzny -> splot-jamisty [x2 wspol]
    zwoj-szyjny-gorny -> splot-szyjno-tetniczy-zewnetrzny [x2 wspol]
    zwoj-szyjny-gorny -> nerw-szyjno-zylny [wspol]
    zwoj-szyjny-gorny -> galezie-krtaniowo-gardlowe [wspol]
    zwoj-szyjny-gorny -> nerw-sercowy-szyjny-gorny [wspol]
    zwoj-szyjny-srodkowy -> nerwy-szyjno-tetnicze-wspolne [wspol]
    zwoj-szyjny-srodkowy -> nerw-sercowy-szyjny-srodkowy [wspol]
    zwoj-szyjny-srodkowy -> galezie-tarczowe [wspol]
    zwoj-kregowy -> splot-kregowy : nerwy-kregowe [wspol]
    zwoj-szyjno-piersiowy -> splot-podobojczykowy [wspol]
    zwoj-szyjno-piersiowy -> nerw-sercowy-szyjny-dolny [wspol]
  `,
  grupy: {
    'galezie-miedzyzwojowe': ['petla-podobojczykowa'], 'zwoj-szyjny-dolny': ['zwoj-szyjno-piersiowy'],
    'czesc-szyjna-pnia-wspolczulnego': ['zwoj-szyjno-piersiowy', 'petla-podobojczykowa', 'zwoj-kregowy', 'zwoj-szyjny-srodkowy', 'zwoj-szyjny-gorny'],
    'osrodek-rzeskowo-rdzeniowy': ['zwoj-szyjno-piersiowy'], 'galezie-laczace-biale': ['zwoj-szyjno-piersiowy'], 'nerwy-szyjno-bebenkowe': ['splot-szyjno-tetniczy-wewnetrzny'], 'nerwy-szyjno-tetnicze-zewnetrzne': ['splot-szyjno-tetniczy-zewnetrzny'], 'nerw-szyjno-tetniczy-wewnetrzny': ['splot-szyjno-tetniczy-wewnetrzny'], 'galezie-laczace-szare': ['zwoj-szyjny-gorny', 'zwoj-szyjny-srodkowy'],
    'korzen-wspolczulny-zwoju-rzeskowego': ['splot-jamisty'], 'splot-oczny': ['splot-jamisty'], 'galezie-przysadkowe-splotu-jamistego': ['splot-jamisty'], 'galezie-oczodolowe-splotu-jamistego': ['splot-jamisty'],
    'korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego': ['nerw-skalisty-gleboki'],
    'korzen-wspolczulny-zwoju-podzuchwowego': ['splot-szyjno-tetniczy-zewnetrzny'], 'korzen-wspolczulny-zwoju-usznego': ['splot-szyjno-tetniczy-zewnetrzny'],
    'splot-tetnicy-twarzowej': ['splot-szyjno-tetniczy-zewnetrzny'], 'splot-tetnicy-usznej-tylnej': ['splot-szyjno-tetniczy-zewnetrzny'], 'splot-tetnicy-skroniowej-powierzchownej': ['splot-szyjno-tetniczy-zewnetrzny'], 'splot-tetnicy-oponowej-srodkowej': ['splot-szyjno-tetniczy-zewnetrzny'],
    'splot-szyjno-tetniczy-wspolny': ['nerwy-szyjno-tetnicze-wspolne'], 'galezie-przytarczowe': ['galezie-tarczowe'],
    'splot-tarczowy-dolny': ['splot-podobojczykowy'], 'splot-tetnicy-piersiowej-wewnetrznej': ['splot-podobojczykowy'],
    'splot-gardlowy': ['galezie-krtaniowo-gardlowe'], 'galezie-przelykowe-pnia-wspolczulnego': ['zwoj-szyjno-piersiowy'], 'galezie-tchawicze-pnia-wspolczulnego': ['zwoj-szyjno-piersiowy'], 'galezie-laczace-nerwu-podjezykowego-ze-zwojem-szyjnym-gornym': ['zwoj-szyjny-gorny'],
  },
  karty: {
    'zwoj-szyjny-gorny': { opis: 'Stały i największy. Z niego bierze początek większość włókien zazwojowych dla głowy; wyłączenie daje zespół Hornera.', zrodlo: 't. V, s. 267–273' },
    'zwoj-szyjny-srodkowy': { opis: 'Mały i zmienny (ok. 2/3 przypadków); zwykle tu t. tarczową dolną krzyżuje pień.', zrodlo: 't. V, s. 268' },
    'zwoj-kregowy': { opis: 'Występuje w połowie przypadków; leży przy t. kręgowej.', zrodlo: 't. V, s. 268' },
    'zwoj-szyjno-piersiowy': { opis: 'Zwój szyjny dolny złączony z pierwszym piersiowym. Tu od dołu wchodzą włókna przedzwojowe (z ostatniego segmentu szyjnego i górnych 6–7 piersiowych); wyższe zwoje szyjne nie mają gałęzi łączących białych.', zrodlo: 't. V, s. 268–270' },
    'petla-podobojczykowa': { opis: 'Pasmo pnia obejmujące t. podobojczykową; u góry dochodzi do zwoju środkowego lub kręgowego.', zrodlo: 't. V, s. 268' },
    'splot-szyjno-tetniczy-zewnetrzny': { opis: 'Tworzą go nn. szyjno-tętnicze zewnętrzne; towarzyszy gałęziom t. szyjnej zewnętrznej, splot t. twarzowej daje korzeń zwoju podżuchwowego, splot t. oponowej środkowej – usznego.', zrodlo: 't. V, s. 271' },
    'splot-szyjno-tetniczy-wewnetrzny': { opis: 'Zaczyna się jako n. szyjno-tętniczy wewnętrzny z górnego końca zwoju i oplata t. szyjną wewnętrzną; daje nn. szyjno-bębenkowe i n. skalisty głęboki.', zrodlo: 't. V, s. 270' },
    'splot-jamisty': { opis: 'Daje gałązki do nerwów w zatoce jamistej i przysadki, gałęzie oczodołowe oraz korzeń współczulny zwoju rzęskowego.', zrodlo: 't. V, s. 271' },
  },
});
