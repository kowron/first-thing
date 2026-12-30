// Koniec drogi w gałce: nerwy rzęskowe → splot rzęskowy → rogówka i trzy mięśnie; trzy barwy włókien (t. V, s. 188–189, 271, 518–524, 557)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-nerwy-w-galce', tytul: 'Nerwy w gałce ocznej', la: 'nervi ciliares', temat: ['galka-oczna'],
  tabela: 1,
  uklad: `
    nerw-nosowo-rzeskowy = n. nosowo-rzęskowy | zwoj-rzeskowy = zwój rzęskowy |
    | |
    | |
    nerwy-rzeskowe-dlugie = nerwy rzęskowe długie | nerw-wzrokowy = nerw wzrokowy | nerwy-rzeskowe-krotkie = nerwy rzęskowe krótkie
    | |
    | | splot-naczyniowki = splot naczyniówki
    | |
    rogowka = rogówka | splot-rzeskowy = splot rzęskowy | miesien-zwieracz-zrenicy = zwieracz źrenicy
    | |
    | miesien-rzeskowy = mięsień rzęskowy | miesien-rozwieracz-zrenicy = rozwieracz źrenicy
  `,
  ramki: {
    'naczyniowka': ['splot-naczyniowki'],
    'cialo-rzeskowe': ['splot-rzeskowy', 'miesien-rzeskowy'],
    'teczowka': ['miesien-zwieracz-zrenicy', 'miesien-rozwieracz-zrenicy'],
  },
  polaczenia: `
    nerwy-rzeskowe-dlugie -> nerw-nosowo-rzeskowy [czucie]
    nerwy-rzeskowe-krotkie -> zwoj-rzeskowy [czucie x1]
    zwoj-rzeskowy -> nerwy-rzeskowe-krotkie [przyw x3]
    rogowka -> splot-rzeskowy [czucie x3]
    splot-rzeskowy -> nerwy-rzeskowe-dlugie [czucie x2]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [przyw x3]
    nerwy-rzeskowe-krotkie -> splot-rzeskowy [wspol x2]
    nerwy-rzeskowe-dlugie -> splot-rzeskowy [wspol x1]
    nerwy-rzeskowe-krotkie -> splot-naczyniowki [wspol x1]
    splot-rzeskowy -> miesien-zwieracz-zrenicy [przyw x3]
    splot-rzeskowy -> miesien-rzeskowy [przyw x3]
    splot-rzeskowy -> miesien-rozwieracz-zrenicy [wspol x3]
  `,
  grupy: {
    'galka-oczna': ['rogowka'], 'twardowka': ['naczyniowka'], 'przestrzen-przynaczyniowkowa': ['naczyniowka'], 'spojowka-galki-ocznej': ['rogowka'],
    'korzen-czuciowy-zwoju-rzeskowego': ['nerw-nosowo-rzeskowy'], 'korzen-okoruchowy-zwoju-rzeskowego': ['zwoj-rzeskowy'], 'korzen-wspolczulny-zwoju-rzeskowego': ['zwoj-rzeskowy'],
  },
});
