// Nerw oczny (V1) – czuciowy: trzy gałęzie w oczodole (t. V, s. 185–190)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-oczny', tytul: 'Nerw oczny (V1)', la: 'nervus ophthalmicus',
  drzewo: `
    < zwoj-troisty = zwój troisty
    nerw-oczny
      galaz-namiotu > namiot móżdżku [^ c1]
      szczelina-oczodolowa-gorna [miejsce 1]
      nerw-lzowy [^]
        galaz-gorna-nerwu-lzowego > gruczoł łzowy (czucie), boczny kąt oka [skora c1]
        galaz-dolna-nerwu-lzowego > gruczoł łzowy (wydzielanie) [~ gruczol p1]
      nerw-czolowy
        nerw-nadbloczkowy > przyśrodkowa skóra czoła [skora c1]
        nerw-nadoczodolowy > skóra czoła do szczytu głowy [skora c2]
      nerw-nosowo-rzeskowy [v]
        korzen-czuciowy-zwoju-rzeskowego = korzeń czuciowy [c1]
          zwoj-rzeskowy [1]
          nerwy-rzeskowe-krotkie > gałka oczna [c1]
        nerwy-rzeskowe-dlugie > rogówka i tęczówka [c2]
        nerw-sitowy-tylny > komórki sitowe, zatoka klinowa [c1]
        nerw-sitowy-przedni
          otwory-sitowe [miejsce]
          galezie-nosowe-wewnetrzne-nerwu-sitowego-przedniego > błona śluzowa jamy nosowej [c2]
          galaz-nosowa-zewnetrzna > skóra grzbietu nosa [skora c1]
        nerw-podbloczkowy > przyśrodkowy kąt oka [skora c1]
  `,
  grupy: { 'wciecie-nadoczodolowe': ['nerw-nadoczodolowy'], 'galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym': ['galaz-dolna-nerwu-lzowego'], 'nerw-jarzmowy': ['galaz-dolna-nerwu-lzowego'],
    'galaz-gorna-nerwu-nadbloczkowego': ['nerw-nadbloczkowy'], 'galaz-dolna-nerwu-nadbloczkowego': ['nerw-nadbloczkowy'],
    'galaz-przysrodkowa-nerwu-nadoczodolowego': ['nerw-nadoczodolowy'], 'galaz-boczna-nerwu-nadoczodolowego': ['nerw-nadoczodolowy'],
    'czesc-rzeskowa-nerwu-nosowo-rzeskowego': ['korzen-czuciowy-zwoju-rzeskowego', 'nerwy-rzeskowe-dlugie'], 'czesc-nosowa-nerwu-nosowo-rzeskowego': ['nerw-sitowy-tylny', 'nerw-sitowy-przedni', 'nerw-podbloczkowy'],
    'galezie-nosowe-przednie-boczne': ['galezie-nosowe-wewnetrzne-nerwu-sitowego-przedniego'], 'galezie-nosowe-przednie-przysrodkowe': ['galezie-nosowe-wewnetrzne-nerwu-sitowego-przedniego'],
    'galaz-powiekowa-gorna': ['nerw-podbloczkowy'], 'galaz-powiekowa-dolna': ['nerw-podbloczkowy'],
    'korzen-wspolczulny-zwoju-rzeskowego': ['zwoj-rzeskowy'], 'korzen-okoruchowy-zwoju-rzeskowego': ['zwoj-rzeskowy'], 'pole-skory-nerwu-ocznego': ['nerw-czolowy'] },
  karty: {
    'nerw-oczny': { opis: 'Czysto czuciowy. Biegnie w ścianie bocznej zatoki jamistej i dzieli się na nerwy łzowy, czołowy i nosowo-rzęskowy, które przez szczelinę oczodołową górną wchodzą do oczodołu.', zrodlo: 't. V, s. 185–186' },
    'galaz-dolna-nerwu-lzowego': { opis: 'Łączy się z nerwem jarzmowym; tą drogą włókna wydzielnicze z nerwu twarzowego dochodzą do gruczołu łzowego.', zrodlo: 't. V, s. 186–187' },
  },
});
