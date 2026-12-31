// Źrenica i powieka – dwie drogi do oka: krótka przywspółczulna i długa współczulna (t. IV, s. 257; t. V, s. 188–189, 271–273)
import { polaczenia } from '../rdzen/klocki.js';
import GLOWA from '../plytki/glowa-srodek.js';
import NARZADY from '../plytki/glowa-narzady.js';

export default polaczenia({
  id: 's-oko-autonomiczne', rodzina: 'droga', tytul: 'Źrenica i powieka', la: null, temat: ['nerw-okoruchowy', 'splot-jamisty'],
  plansza: { plytka: GLOWA, margines: 250, kadr: [-48, 140, -108, 80], wstawki: [{ p: NARZADY, u: 0, v: 0, sk: 1, nakladka: 1 }] }, gdzie: { 'jadro-dodatkowe-nerwu-okoruchowego': [15, -27, [2.6, 2.2]], 'osrodek-rzeskowo-rdzeniowy': [27, 130, [2.4, 6]], 'zwoj-szyjno-piersiowy': [4, 128, [3.4, 5]], 'zwoj-szyjny-gorny': [1, 66, [3, 8]], 'zwoj-rzeskowy': [-35, -2, [3, 2.4]], 'miesien-zwieracz-zrenicy': [-69, 0, 0], 'miesien-rozwieracz-zrenicy': [-68, -9, 0], 'miesnie-gladkie-oczodolu': [-50, -20, 0] }, tory: { 'nerw-okoruchowy': [[4, -15], [-14, -7]], 'korzen-okoruchowy-zwoju-rzeskowego': [[-26, -4]], 'nerwy-rzeskowe-krotkie': [[-48, 4], [-60, 4]], 'galezie-laczace-biale': [[16, 136]], 'galezie-miedzyzwojowe': [[3, 100]], 'nerw-szyjno-tetniczy-wewnetrzny': [[-1, 46]], 'splot-szyjno-tetniczy-wewnetrzny': [[-4, 24]], 'splot-jamisty': [[-9, 0]], 'korzen-wspolczulny-zwoju-rzeskowego': [[-22, 1]], 'nerw-nosowo-rzeskowy': [[-22, -10], [-38, -13]], 'nerwy-rzeskowe-dlugie': [[-54, -12]], 'galezie-oczodolowe-splotu-jamistego': [[-20, -16], [-34, -21]] },
  uklad: `
    jadro-dodatkowe-nerwu-okoruchowego [pw] | | osrodek-rzeskowo-rdzeniowy [ws]
    | | zwoj-szyjno-piersiowy [ws]
    nerw-okoruchowy | | zwoj-szyjny-gorny [ws]
    | | splot-szyjno-tetniczy-wewnetrzny
    zwoj-rzeskowy [pw] | | splot-jamisty
    | nerw-nosowo-rzeskowy | galezie-oczodolowe-splotu-jamistego
    miesien-zwieracz-zrenicy | miesien-rozwieracz-zrenicy | miesnie-gladkie-oczodolu
  `,
  polaczenia: `
    jadro-dodatkowe-nerwu-okoruchowego -> nerw-okoruchowy [przyw x2]
    nerw-okoruchowy -> zwoj-rzeskowy : korzen-okoruchowy-zwoju-rzeskowego [przyw x2 1]
    zwoj-rzeskowy -> miesien-zwieracz-zrenicy : nerwy-rzeskowe-krotkie [przyw x2 1]
    osrodek-rzeskowo-rdzeniowy -> zwoj-szyjno-piersiowy : galezie-laczace-biale [wspol x2]
    zwoj-szyjno-piersiowy -> zwoj-szyjny-gorny : galezie-miedzyzwojowe [wspol x2]
    zwoj-szyjny-gorny -> splot-szyjno-tetniczy-wewnetrzny : nerw-szyjno-tetniczy-wewnetrzny [wspol x2]
    splot-szyjno-tetniczy-wewnetrzny -> splot-jamisty [wspol x2]
    splot-jamisty -> zwoj-rzeskowy : korzen-wspolczulny-zwoju-rzeskowego [wspol 1]
    zwoj-rzeskowy -> miesien-rozwieracz-zrenicy [wspol]
    splot-jamisty -> nerw-nosowo-rzeskowy [wspol]
    nerw-nosowo-rzeskowy -> miesien-rozwieracz-zrenicy : nerwy-rzeskowe-dlugie [wspol 1]
    splot-jamisty -> galezie-oczodolowe-splotu-jamistego [wspol]
    galezie-oczodolowe-splotu-jamistego -> miesnie-gladkie-oczodolu [wspol]
  `,
  ramki: { 'miesnie-wewnetrzne-galki-ocznej': ['miesien-zwieracz-zrenicy', 'miesien-rozwieracz-zrenicy'] },
});
