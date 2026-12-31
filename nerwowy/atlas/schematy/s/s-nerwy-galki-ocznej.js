// Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj; z III także zwieracz źrenicy i mięsień rzęskowy przez zwój rzęskowy (t. V, s. 173–180; t. IV, s. 183, 240–242, 254–258)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerwy-galki-ocznej', tytul: 'Nerwy oka (III, IV, VI)', la: 'nervi motorii bulbi oculi',
  drzewo: `
    < jadra-nerwu-okoruchowego = jądro n. okoruchowego [r1]
    < jadro-dodatkowe-nerwu-okoruchowego = jądro dodatkowe
    nerw-okoruchowy
      dol-miedzykonarowy [miejsce 1]
      zatoka-jamista [miejsce 1]
      szczelina-oczodolowa-gorna [miejsce 1]
      pierscien-sciegnisty-wspolny [miejsce]
      galaz-gorna-nerwu-okoruchowego [^]
        miesien-dzwigacz-powieki-gornej [miesien]
        miesien-prosty-gorny [miesien]
      galaz-dolna-nerwu-okoruchowego
        miesien-prosty-przysrodkowy [miesien]
        miesien-prosty-dolny [miesien]
        miesien-skosny-dolny [miesien]
        korzen-okoruchowy-zwoju-rzeskowego = korzeń okoruchowy [p2]
          zwoj-rzeskowy
          nerwy-rzeskowe-krotkie > zwieracz źrenicy i m. rzęskowy [~ p2]
    < jadro-nerwu-bloczkowego = jądro n. bloczkowego
    nerw-bloczkowy
      skrzyzowanie-nerwow-bloczkowych = skrzyżowanie [miejsce]
      otwor-nerwu-bloczkowego = otwór w oponie [miejsce]
      miesien-skosny-gorny [pien miesien]
    < jadro-nerwu-odwodzacego = jądro n. odwodzącego
    nerw-odwodzacy
      miesien-prosty-boczny [pien miesien]
  `,
  grupy: { 'miesnie-galki-ocznej': ['miesien-prosty-gorny', 'miesien-prosty-dolny', 'miesien-prosty-przysrodkowy', 'miesien-skosny-dolny', 'miesien-skosny-gorny', 'miesien-prosty-boczny'],
    'miesien-zwieracz-zrenicy': ['nerwy-rzeskowe-krotkie'], 'miesien-rzeskowy': ['nerwy-rzeskowe-krotkie'], 'wedzidelko-zaslony-rdzeniowej-gornej': ['skrzyzowanie-nerwow-bloczkowych'], 'wzgorek-nerwu-twarzowego': ['nerw-odwodzacy'] },
  karty: {
    'nerw-okoruchowy': { opis: 'Z mózgu wyłania się między odnogami; dalej idzie boczną ścianą zatoki jamistej i wchodzi w pierścień ścięgnisty wspólny. Porażenie: powieka opada, gałka kieruje się bocznie i ku dołowi, źrenica się rozszerza.', zrodlo: 't. V, s. 176–177' },
    'nerw-bloczkowy': { opis: 'Jedyny nerw czaszkowy wychodzący po stronie grzbietowej; biegnie ścianą zatoki jamistej i szczeliną oczodołową górną, z boku i powyżej pierścienia ścięgnistego. Porażenie: widzenie podwójne, najsilniejsze przy patrzeniu w dół.', zrodlo: 't. V, s. 178–179' },
    'nerw-odwodzacy': { opis: 'Wychodzi na dolnym brzegu mostu, biegnie wewnątrz zatoki jamistej, obok tętnicy szyjnej, i przez szczelinę oczodołową górną oraz pierścień ścięgnisty. Porażenie: zez zbieżny.', zrodlo: 't. V, s. 179–180' },
  },
});
