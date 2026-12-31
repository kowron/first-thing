// Nerw dodatkowy (XI) – korzenie czaszkowe i rdzeniowe razem przez otwór szyjny, zaraz potem gałąź wewnętrzna i zewnętrzna (t. V, s. 237–239; t. IV, s. 176)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-dodatkowy', tytul: 'Nerw dodatkowy (XI)', la: 'nervus accessorius',
  drzewo: `
    < korzenie-czaszkowe-nerwu-dodatkowego = korzenie czaszkowe
    < korzenie-rdzeniowe-nerwu-dodatkowego = korzenie rdzeniowe
        otwor-wielki
    nerw-dodatkowy
      otwor-szyjny [miejsce]
      galaz-wewnetrzna-nerwu-dodatkowego > nerw błędny [^ r4]
      galaz-zewnetrzna-nerwu-dodatkowego [v]
        galaz-do-miesnia-mostkowo-obojczykowo-sutkowego = m. mostkowo-obojczykowo-sutkowy [r2 miesien]
        galaz-do-miesnia-czworobocznego = m. czworoboczny [r2 miesien]
  `,
  grupy: { 'czesc-rdzeniowa-nerwu-dodatkowego': ['korzenie-rdzeniowe-nerwu-dodatkowego'] },
  karty: {
    'korzenie-czaszkowe-nerwu-dodatkowego': { opis: 'Z jądra dwuznacznego; 3–6 nitek opuszcza rdzeń przedłużony za oliwką, przed konarem dolnym móżdżku. Po krótkim wspólnym biegu przechodzą w gałąź wewnętrzną.', zrodlo: 't. V, s. 238' },
    'korzenie-rdzeniowe-nerwu-dodatkowego': { opis: '5–7 korzeni z rdzenia szyjnego, między korzeniami przednimi i tylnymi. Jako wspólny pień wstępują do czaszki przez otwór wielki.', zrodlo: 't. V, s. 238' },
    'czesc-rdzeniowa-nerwu-dodatkowego': { opis: 'Pień z korzeni rdzeniowych: wstępuje do czaszki przez otwór wielki, a po wyjściu z niej tworzy gałąź zewnętrzną.', zrodlo: 't. V, s. 238' },
    'galaz-zewnetrzna-nerwu-dodatkowego': { opis: 'Do mięśnia mostkowo-obojczykowo-sutkowego i czworobocznego; oba dostają też włókna ze splotu szyjnego.', zrodlo: 't. V, s. 238–239' },
    'galaz-do-miesnia-mostkowo-obojczykowo-sutkowego': { tytul: 'Mięsień mostkowo-obojczykowo-sutkowy', opis: 'Unerwiony podwójnie: warstwy głębokie przez nerw dodatkowy, powierzchowne przez gałąź splotu szyjnego (C2–C3), która łączy się z nim w mięśniu.', zrodlo: 't. V, s. 30, 239' },
    'galaz-do-miesnia-czworobocznego': { tytul: 'Mięsień czworoboczny', opis: 'Unerwiony podwójnie: część środkowa i dolna głównie przez nerw dodatkowy, górna przeważnie przez gałąź splotu szyjnego (C3–C4).', zrodlo: 't. V, s. 30, 239' },
  },
});
