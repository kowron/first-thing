// Część przywspółczulna – pięć ośrodków, cztery zwoje głowy, nerw błędny i nerwy trzewne miedniczne (t. V, s. 263–265, 275–277, 291–292)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-czesc-przywspolczulna', tytul: 'Część przywspółczulna', la: 'pars parasympathica', temat: ['czesc-przywspolczulna'],
  drzewo: `
    < jadro-dodatkowe-nerwu-okoruchowego = jądro dodatkowe [p1]
    nerw-okoruchowy = n. III
      zwoj-rzeskowy = zwój rzęskowy [zwoj ~]
        nerwy-rzeskowe-krotkie > zwieracz źrenicy i m. rzęskowy [~ miesien p1]
    < jadro-slinowe-gorne = jądro ślinowe górne [p1]
    nerw-posredni = n. VII
      nerw-skalisty-wiekszy = n. skalisty większy
        zwoj-skrzydlowo-podniebienny = zwój skrzydłowo- podniebienny [zwoj ~]
          galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym = przez gałęzie n. szczękowego > gruczoł łzowy, nos, podniebienie [~ gruczol p1]
      struna-bebenkowa = struna bębenkowa
        zwoj-podzuchwowy = zwój podżuchwowy [zwoj ~]
          galezie-gruczolowe > ślinianki podżuchwowa i podjęzykowa [~ gruczol p1]
    < jadro-slinowe-dolne = jądro ślinowe dolne [p1]
    nerw-jezykowo-gardlowy = n. IX
      zwoj-uszny = zwój uszny [zwoj ~]
        galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym = przez n. uszno-skroniowy > ślinianka przyuszna [~ gruczol p1]
    < jadro-grzbietowe-nerwu-blednego = jądro grzbietowe [p1]
    nerw-bledny = n. błędny
      zwoje-srodscienne = zwoje w narządach [zwoj ~]
        granica-unerwienia-na-okreznicy-poprzecznej = do okrężnicy poprzecznej > trzewa szyi, klatki i brzucha [galaz ~ p2]
    < jadro-krzyzowe-przywspolczulne = rdzeń S2–S4 [p1]
    nerwy-trzewne-miedniczne = nn. trzewne miedniczne
      splot-podbrzuszny-dolny = splot podbrzuszny dolny [zwoj ~]
        sploty-srodscienne > dalsze jelito, pęcherz, płciowe [~ p2]
  `,
  grupy: {
    'czesc-glowowa-ukladu-przywspolczulnego': ['nerw-okoruchowy', 'nerw-posredni', 'nerw-jezykowo-gardlowy', 'nerw-bledny'],
    'czesc-krzyzowa-ukladu-przywspolczulnego': ['nerwy-trzewne-miedniczne', 'splot-podbrzuszny-dolny'],
    'nerw-twarzowy': ['nerw-posredni', 'nerw-skalisty-wiekszy', 'struna-bebenkowa'],
    'nerw-skalisty-mniejszy': ['nerw-jezykowo-gardlowy'],
  },
  karty: {
    'jadro-dodatkowe-nerwu-okoruchowego': { opis: 'Ośrodek w śródmózgowiu; włókna idą n. okoruchowym do zwoju rzęskowego.', zrodlo: 't. V, s. 275' },
    'jadro-slinowe-gorne': { opis: 'Ośrodek w moście; włókna idą n. pośrednim do zwoju skrzydłowo-podniebiennego i podżuchwowego.', zrodlo: 't. V, s. 275–276' },
    'jadro-slinowe-dolne': { opis: 'Ośrodek w rdzeniu przedłużonym; włókna idą n. językowo-gardłowym do zwoju usznego.', zrodlo: 't. V, s. 277' },
    'jadro-grzbietowe-nerwu-blednego': { opis: 'Ośrodek w rdzeniu przedłużonym dla trzew szyi, klatki piersiowej i większości jamy brzusznej.', zrodlo: 't. V, s. 277' },
    'jadro-krzyzowe-przywspolczulne': { opis: 'Ośrodek części krzyżowej; włókna wychodzą korzeniami brzusznymi nerwów S2–S4.', zrodlo: 't. V, s. 291' },
    'nerw-jezykowo-gardlowy': { opis: 'Droga do zwoju usznego: nerwem bębenkowym, splotem bębenkowym, na końcu nerwem skalistym mniejszym.', zrodlo: 't. V, s. 277' },
    'nerw-bledny': { opis: 'Największy nerw części przywspółczulnej. Przełączenie w drobnych zwojach w pniu i gałęziach, najczęściej w splotach i ścianach narządów.', zrodlo: 't. V, s. 277' },
    'granica-unerwienia-na-okreznicy-poprzecznej': { opis: 'Do tego miejsca sięga n. błędny; od końcowej trzeciej części okrężnicy poprzecznej unerwiają nerwy trzewne miedniczne.', zrodlo: 't. V, s. 292' },
    'nerwy-trzewne-miedniczne': { opis: 'Zaopatrują końcową trzecią część okrężnicy poprzecznej i dalsze jelito, pęcherz, cewkę i narządy płciowe.', zrodlo: 't. V, s. 292' },
  },
});
