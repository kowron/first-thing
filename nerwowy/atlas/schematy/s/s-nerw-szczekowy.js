// Nerw szczękowy (V2) – czuciowy: otwór okrągły, dół skrzydłowo-podniebienny, podoczodołowy i jego końcowa gęsia stopka (t. V, s. 190–197)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-szczekowy', tytul: 'Nerw szczękowy (V2)', la: 'nervus maxillaris',
  drzewo: `
    < zwoj-troisty = zwój troisty
    nerw-szczekowy
      galaz-oponowa-srodkowa > opona twarda [^ c1]
      otwor-okragly [miejsce 1]
      nerwy-skrzydlowo-podniebienne [v]
        zwoj-skrzydlowo-podniebienny [1]
        galezie-nosowe-tylne > jama nosowa [c2]
        nerwy-podniebienne > podniebienie [c2]
      nerw-jarzmowy [^]
        galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym [nerw c1]
        galaz-jarzmowo-skroniowa > skóra skroni i czoła [skora c1]
        galaz-jarzmowo-twarzowa > skóra kości jarzmowej [skora c1]
      nerw-podoczodolowy [pien]
        szczelina-oczodolowa-dolna [miejsce 1]
        nerwy-zebodolowe-gorne [v]
          splot-zebowy-gorny > górne zęby i dziąsła [c2]
        gesia-stopka-mniejsza > powieka dolna, nos, warga górna [skora c4]
          otwor-podoczodolowy [miejsce 1]
  `,
  grupy: { 'dol-skrzydlowo-podniebienny': ['nerwy-skrzydlowo-podniebienne', 'nerw-jarzmowy', 'nerw-podoczodolowy'], 'kanal-podoczodolowy': ['nerw-podoczodolowy'], 'galezie-zebodolowe-gorne-tylne': ['nerwy-zebodolowe-gorne'], 'galaz-zebodolowa-gorna-srodkowa': ['nerwy-zebodolowe-gorne'], 'galezie-zebodolowe-gorne-przednie': ['nerwy-zebodolowe-gorne'],
    'galezie-zebowe-gorne': ['splot-zebowy-gorny'], 'galezie-dziaslowe-gorne': ['splot-zebowy-gorny'],
    'galezie-powiekowe-dolne': ['gesia-stopka-mniejsza'], 'galezie-nosowe-zewnetrzne-nerwu-podoczodolowego': ['gesia-stopka-mniejsza'], 'galezie-nosowe-wewnetrzne-nerwu-podoczodolowego': ['gesia-stopka-mniejsza'], 'galezie-wargowe-gorne': ['gesia-stopka-mniejsza'],
    'pole-skory-nerwu-szczekowego': ['gesia-stopka-mniejsza'] },
  karty: {
    'nerw-szczekowy': { opis: 'Czysto czuciowy, unerwia środkowe piętro twarzy. Przez otwór okrągły dochodzi do dołu skrzydłowo-podniebiennego; jego przedłużeniem jest nerw podoczodołowy.', zrodlo: 't. V, s. 190–191' },
    'nerw-jarzmowy': { opis: 'Wchodzi do oczodołu przez szczelinę oczodołową dolną i dzieli się na gałęzie skroniową i twarzową.', zrodlo: 't. V, s. 190–191' },
  },
});
