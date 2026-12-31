// Nerw żuchwowy (V3) – otwór owalny; grupa przednia do mięśni, tylna czuciowa z nerwem językowym, zębodołowym i uszno-skroniowym (t. V, s. 198–208)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-zuchwowy', tytul: 'Nerw żuchwowy (V3)', la: 'nervus mandibularis',
  drzewo: `
    < zwoj-troisty = zwój troisty
    < czesc-mniejsza-nerwu-trojdzielnego = część mniejsza (ruchowa)
    nerw-zuchwowy
      otwor-owalny [miejsce 1]
      galaz-oponowa-nerwu-zuchwowego > opona twarda [^ c1]
        otwor-kolcowy [miejsce 1]
      wspolny-pien-dla-miesni-zwaczowych = wspólny pień [^ otwarta]
        nerw-zwaczowy > m. żwacz [miesien r1]
        nerwy-skroniowe-glebokie > m. skroniowy [miesien r1]
        nerw-skrzydlowy-boczny > m. skrzydłowy boczny [miesien r1]
        nerw-skrzydlowy-przysrodkowy > m. skrzydłowy przyśrodkowy [miesien r1]
          nerw-miesnia-napinacza-podniebienia-miekkiego > napinacz podniebienia [miesien r1]
          nerw-miesnia-napinacza-blony-bebenkowej > napinacz błony bębenkowej [miesien r1]
        nerw-policzkowy > skóra i śluzówka policzka [skora c2]
      nerw-jezykowy
        struna-bebenkowa = struna bębenkowa (z VII) [nerw s1 p1]
        zwoj-podzuchwowy [zwoj]
        galezie-jezykowe-nerwu-jezykowego > przednie 2/3 języka [skora c2]
        galezie-ciesni-gardzieli > cieśń gardzieli [c1]
        galaz-podjezykowa > dno jamy ustnej [c1]
      nerw-zebodolowy-dolny
        nerw-zuchwowo-gnykowy > m. żuchwowo-gnykowy i dwubrzuścowy [miesien r1]
        kanal-zuchwy [miejsce 1]
        splot-zebowy-dolny > dolne zęby i dziąsła [c2]
        nerw-brodkowy > skóra bródki i wargi dolnej [skora c2]
          otwor-brodkowy [miejsce]
      nerw-uszno-skroniowy [v]
        galezie-laczace-nerwu-uszno-skroniowego-ze-zwojem-usznym > zwój uszny [zwoj c1]
        galezie-stawowe-nerwu-uszno-skroniowego > staw skroniowo-żuchwowy [staw c1]
        nerw-przewodu-sluchowego-zewnetrznego > przewód słuchowy i błona [skora c1]
        nerwy-uszne-przednie > małżowina uszna [skora c1]
        galezie-przyusznicze > ślinianka przyuszna [~ gruczol p1]
        galezie-skroniowe-powierzchowne > skóra skroni [skora c2]
  `,
  grupy: { 'dol-podskroniowy': ['nerw-zuchwowy'], 'zwoj-uszny': ['galezie-laczace-nerwu-uszno-skroniowego-ze-zwojem-usznym'], 'galaz-blony-bebenkowej': ['nerw-przewodu-sluchowego-zewnetrznego'],
    'zwoj-podjezykowy': ['galaz-podjezykowa'], 'galezie-zebowe-dolne': ['splot-zebowy-dolny'], 'galezie-dziaslowe-dolne': ['splot-zebowy-dolny'],
    'galezie-brodkowe': ['nerw-brodkowy'], 'galezie-wargowe-dolne': ['nerw-brodkowy'], 'pole-skory-nerwu-zuchwowego': ['nerw-brodkowy'],
    'galezie-laczace-zwoju-podzuchwowego-z-nerwem-jezykowym': ['zwoj-podzuchwowy'], 'korzen-czuciowy-zwoju-podzuchwowego': ['zwoj-podzuchwowy'], 'korzen-przywspolczulny-zwoju-podzuchwowego': ['zwoj-podzuchwowy'],
    'korzen-wspolczulny-zwoju-podzuchwowego': ['zwoj-podzuchwowy'], 'galezie-gruczolowe': ['zwoj-podzuchwowy'],
    'galezie-laczace-nerwu-uszno-skroniowego-z-nerwem-twarzowym': ['nerw-uszno-skroniowy'],
    'korzen-czuciowy-zwoju-usznego': ['zwoj-uszny'], 'korzen-przywspolczulny-zwoju-usznego': ['zwoj-uszny'], 'korzen-wspolczulny-zwoju-usznego': ['zwoj-uszny'], 'galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym': ['zwoj-uszny'],
    'galezie-ruchowe-zwoju-usznego': ['zwoj-uszny'], 'galaz-laczaca-zwoju-usznego-z-nerwem-policzkowym': ['zwoj-uszny'], 'nerw-skalisty-mniejszy': ['zwoj-uszny'] },
  karty: {
    'nerw-zuchwowy': { opis: 'Trzecia, mieszana gałąź nerwu trójdzielnego. Pod otworem owalnym dzieli się na grupę przednią, głównie ruchową, i tylną, głównie czuciową.', zrodlo: 't. V, s. 198' },
    'struna-bebenkowa': { opis: 'Od nerwu twarzowego: doprowadza do nerwu językowego włókna smakowe i wydzielnicze.', zrodlo: 't. V, s. 200' },
    'zwoj-podzuchwowy': { opis: 'Zwój przywspółczulny przy nerwie językowym; ma osobny schemat.', zrodlo: 't. V, s. 207' },
  },
});
