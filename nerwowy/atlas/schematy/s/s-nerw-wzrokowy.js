// Nerw wzrokowy (II) – od siatkówki przez blaszkę sitową twardówki i kanał wzrokowy do skrzyżowania i pasma (t. V, s. 168–170, 538–543)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-wzrokowy', tytul: 'Nerw wzrokowy (II)', la: 'nervus opticus', temat: ['nerw-wzrokowy'],
  drzewo: `
    < siatkowka = siatkówka [c1]
    nerw-wzrokowy
      blaszka-sitowa-twardowki = blaszka sitowa [miejsce 1]
      pierscien-sciegnisty-wspolny = pierścień ścięgnisty [miejsce 1]
      kanal-wzrokowy [miejsce 1]
      skrzyzowanie-wzrokowe
        pasmo-wzrokowe > ciało kolankowate boczne i wzgórek górny [c4]
  `,
  grupy: { 'galka-oczna': ['siatkowka'], 'tarcza-nerwu-wzrokowego': ['siatkowka'], 'pochewka-zewnetrzna-nerwu-wzrokowego': ['nerw-wzrokowy'], 'pochewka-srodkowa-nerwu-wzrokowego': ['nerw-wzrokowy'], 'pochewka-wewnetrzna-nerwu-wzrokowego': ['nerw-wzrokowy'],
    'przestrzen-podpajeczynowkowa-nerwu-wzrokowego': ['nerw-wzrokowy'], 'tetnica-srodkowa-siatkowki': ['nerw-wzrokowy'], 'tetnica-oczna': ['kanal-wzrokowy'] },
  bez: { 'lejek-miesniowy': 'mięśnie gałki ocznej – tylko sąsiedztwo nerwu w oczodole' },
  karty: {
    'nerw-wzrokowy': { opis: 'Cztery odcinki: wewnątrzgałkowy ok. 0,7 mm, wewnątrzoczodołowy ok. 30 mm, w kanale wzrokowym 5 mm i wewnątrzczaszkowy ok. 10 mm. To część mózgowia: otaczają go pochewki odpowiadające oponom.', zrodlo: 't. V, s. 168–170' },
    'skrzyzowanie-wzrokowe': { opis: 'Skrzyżowanie jest częściowe: włókna z nosowej połowy siatkówki przechodzą na drugą stronę, włókna ze skroniowej idą po tej samej stronie.', zrodlo: 't. V, s. 169' },
    'kanal-wzrokowy': { opis: 'Razem z nerwem biegnie tętnica oczna, poniżej i bocznie. Pochewka zewnętrzna kończy się w kanale jako osobna warstwa – stapia się tam z okostną.', zrodlo: 't. V, s. 168–169' },
  },
});
