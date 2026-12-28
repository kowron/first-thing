// Nerw trójdzielny (V) – zwój troisty i trzy gałęzie z najważniejszymi nerwami; korzeń ruchowy dołącza tylko do V3 (t. V, s. 181–212)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-trojdzielny', tytul: 'Nerw trójdzielny (V)', la: 'nervus trigeminus', temat: ['nerw-trojdzielny'],
  drzewo: `
    < zwoj-troisty = zwój troisty [c1]
    < czesc-mniejsza-nerwu-trojdzielnego = korzeń ruchowy [r1]
    nerw-trojdzielny
      nerw-oczny = n. oczny (V1) [^]
        nerw-lzowy > gruczoł łzowy i kąt oka [c1]
        nerw-czolowy > skóra czoła [skora c1]
        nerw-nosowo-rzeskowy > oko i jama nosowa [c1]
      nerw-szczekowy = n. szczękowy (V2) [pien]
        nerw-jarzmowy > skóra skroni i policzka [skora c1]
        nerwy-skrzydlowo-podniebienne > nos i podniebienie [c1]
        nerw-podoczodolowy > powieka, nos, warga, zęby górne [skora c2]
      nerw-zuchwowy = n. żuchwowy (V3) [v]
        wspolny-pien-dla-miesni-zwaczowych = wspólny pień > mięśnie żucia [miesien r2]
        nerw-policzkowy > skóra i śluzówka policzka [skora c1]
        nerw-jezykowy > przednie 2/3 języka [c1]
        nerw-zebodolowy-dolny > zęby dolne i bródka [c1 r1]
        nerw-uszno-skroniowy > skroń i ucho [skora c1]
  `,
  grupy: { 'szczelina-oczodolowa-gorna': ['nerw-oczny'], 'otwor-okragly': ['nerw-szczekowy'], 'otwor-owalny': ['nerw-zuchwowy'], 'czesc-wieksza-nerwu-trojdzielnego': ['zwoj-troisty'], 'jama-zwoju-troistego': ['zwoj-troisty'], 'wycisk-nerwu-trojdzielnego': ['zwoj-troisty'],
    'galaz-namiotu': ['nerw-oczny'], 'nerw-nadoczodolowy': ['nerw-czolowy'], 'wciecie-nadoczodolowe': ['nerw-czolowy'], 'zwoj-rzeskowy': ['nerw-nosowo-rzeskowy'], 'pole-skory-nerwu-ocznego': ['nerw-oczny'],
    'galaz-oponowa-srodkowa': ['nerw-szczekowy'], 'otwor-podoczodolowy': ['nerw-podoczodolowy'], 'zwoj-skrzydlowo-podniebienny': ['nerwy-skrzydlowo-podniebienne'], 'pole-skory-nerwu-szczekowego': ['nerw-szczekowy'],
    'galaz-oponowa-nerwu-zuchwowego': ['nerw-zuchwowy'], 'nerw-zwaczowy': ['wspolny-pien-dla-miesni-zwaczowych'], 'nerwy-skroniowe-glebokie': ['wspolny-pien-dla-miesni-zwaczowych'], 'nerw-skrzydlowy-boczny': ['wspolny-pien-dla-miesni-zwaczowych'], 'nerw-skrzydlowy-przysrodkowy': ['wspolny-pien-dla-miesni-zwaczowych'],
    'zwoj-podzuchwowy': ['nerw-jezykowy'], 'nerw-zuchwowo-gnykowy': ['nerw-zebodolowy-dolny'], 'nerw-brodkowy': ['nerw-zebodolowy-dolny'], 'otwor-brodkowy': ['nerw-zebodolowy-dolny'], 'zwoj-uszny': ['nerw-zuchwowy'], 'pole-skory-nerwu-zuchwowego': ['nerw-zuchwowy'] },
  bez: { 'jadro-czuciowe-glowne-nerwu-trojdzielnego': 'jądro w moście – droga czuciowa ma osobny schemat części ośrodkowej', 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego': 'jądro w pniu mózgu – na schematach części ośrodkowej',
    'jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego': 'jądro w śródmózgowiu – na schematach części ośrodkowej', 'jadro-ruchowe-nerwu-trojdzielnego': 'jądro ruchowe – na schematach części ośrodkowej' },
  karty: {
    'nerw-trojdzielny': { opis: 'Mieszany. Gruby korzeń czuciowy ze zwojem troistym i cienki korzeń ruchowy; ruchowy biegnie pod zwojem i wchodzi tylko do nerwu żuchwowego.', zrodlo: 't. V, s. 181–185' },
    'nerw-oczny': { opis: 'Pierwsza gałąź, czuciowa: oko, oczodół, skóra czoła. Wchodzi do oczodołu przez szczelinę oczodołową górną.', zrodlo: 't. V, s. 185–186' },
    'nerw-szczekowy': { opis: 'Druga gałąź, czuciowa: środkowe piętro twarzy. Wychodzi przez otwór okrągły do dołu skrzydłowo-podniebiennego.', zrodlo: 't. V, s. 190–191' },
    'nerw-zuchwowy': { opis: 'Trzecia gałąź, mieszana: dolne piętro twarzy i mięśnie żucia. Wychodzi z czaszki przez otwór owalny.', zrodlo: 't. V, s. 198' },
    'zwoj-troisty': { opis: 'Zwój czuciowy nerwu trójdzielnego w jamie zwoju troistego na części skalistej kości skroniowej.', zrodlo: 't. V, s. 182–183' },
  },
});
