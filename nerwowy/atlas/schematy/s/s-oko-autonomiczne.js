// Źrenica i powieka – dwie drogi do oka: krótka przywspółczulna i długa współczulna (t. IV, s. 257; t. V, s. 188–189, 271–273)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-oko-autonomiczne', rodzina: 'droga', tytul: 'Źrenica i powieka', la: null, temat: ['nerw-okoruchowy', 'splot-jamisty'],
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
    splot-jamisty -> nerw-nosowo-rzeskowy [wspol]
    nerw-nosowo-rzeskowy -> miesien-rozwieracz-zrenicy : nerwy-rzeskowe-dlugie [wspol 1]
    splot-jamisty -> galezie-oczodolowe-splotu-jamistego [wspol]
    galezie-oczodolowe-splotu-jamistego -> miesnie-gladkie-oczodolu [wspol]
  `,
  ramki: { 'miesnie-wewnetrzne-galki-ocznej': ['miesien-zwieracz-zrenicy', 'miesien-rozwieracz-zrenicy'] },
});
