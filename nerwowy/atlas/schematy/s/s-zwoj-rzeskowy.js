// Zwój rzęskowy – trzy korzenie wchodzą, nerwy rzęskowe krótkie idą do gałki ocznej; przełączają się tylko włókna przywspółczulne (t. V, s. 176, 187–190)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-zwoj-rzeskowy', tytul: 'Zwój rzęskowy', la: 'ganglion ciliare', temat: ['zwoj-rzeskowy'],
  drzewo: `
    < korzen-okoruchowy-zwoju-rzeskowego = korzeń przywspółczulny (III) [p1]
    < korzen-czuciowy-zwoju-rzeskowego = korzeń czuciowy [c1]
    < korzen-wspolczulny-zwoju-rzeskowego = korzeń współczulny [w1]
    nerwy-rzeskowe-krotkie
      zwoj-rzeskowy
      miesien-zwieracz-zrenicy = m. rzęskowy i zwieracz źrenicy [miesien p2]
      miesien-rozwieracz-zrenicy = m. rozwieracz i naczynia [miesien w1]
      rogowka = czucie z gałki ocznej [c2]
    nerwy-rzeskowe-dlugie > czucie, z pominięciem zwoju [c2]
  `,
  grupy: { 'galaz-dolna-nerwu-okoruchowego': ['korzen-okoruchowy-zwoju-rzeskowego'], 'nerw-okoruchowy': ['korzen-okoruchowy-zwoju-rzeskowego'], 'jadro-dodatkowe-nerwu-okoruchowego': ['korzen-okoruchowy-zwoju-rzeskowego'],
    'splot-jamisty': ['korzen-wspolczulny-zwoju-rzeskowego'],
    'nerw-nosowo-rzeskowy': ['korzen-czuciowy-zwoju-rzeskowego', 'nerwy-rzeskowe-dlugie'] },
  bez: { 'nerw-wzrokowy': 'tylko sąsiaduje ze zwojem i nerwami rzęskowymi', 'splot-oczny': 'tylko sąsiaduje – w tym schemacie nie bierze udziału w drodze' },
  karty: {
    'zwoj-rzeskowy': { opis: 'Zwój przywspółczulny za gałką oczną, w oczodole. Przełączają się w nim tylko włókna przywspółczulne; czuciowe i współczulne przechodzą bez przełączenia.', zrodlo: 't. V, s. 189' },
    'korzen-okoruchowy-zwoju-rzeskowego': { opis: 'Włókna przedzwojowe z jądra dodatkowego nerwu okoruchowego; po przełączeniu idą do m. rzęskowego i zwieracza źrenicy.', zrodlo: 't. V, s. 176, 189' },
    'korzen-wspolczulny-zwoju-rzeskowego': { opis: 'Włókna zazwojowe ze zwoju szyjnego górnego, przez splot szyjno-tętniczy wewnętrzny i jamisty; do naczyń i m. rozwieracza źrenicy.', zrodlo: 't. V, s. 189' },
    'nerwy-rzeskowe-dlugie': { opis: 'Odchodzą od nerwu nosowo-rzęskowego i idą prosto do gałki ocznej (rogówka, tęczówka, ciało rzęskowe, naczyniówka, twardówka).', zrodlo: 't. V, s. 188' },
    'nerwy-rzeskowe-krotkie': { opis: 'Od 3 do 10 cienkich nerwów; przebijają twardówkę przy wyjściu nerwu wzrokowego.', zrodlo: 't. V, s. 189' },
  },
});
