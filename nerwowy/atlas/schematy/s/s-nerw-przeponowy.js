// Nerw przeponowy – C3–C5, przez śródpiersie do przepony; po drodze opłucna i osierdzie (t. V, s. 32–35)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-przeponowy', tytul: 'Nerw przeponowy', la: 'nervus phrenicus',
  drzewo: `
    < splot-szyjny = splot szyjny (C3–C5)
    nerw-przeponowy
      galezie-oplucnowe > opłucna [^ skora c2]
      galezie-osierdziowe-nerwu-przeponowego > osierdzie [^ skora c2]
      galezie-przeponowo-brzuszne [pien otwarta]
        galaz-przednia-przeponowo-brzuszna > przednia część przepony [miesien r2]
        galaz-boczna-przeponowo-brzuszna > żebrowa część przepony [miesien r2]
        galaz-tylna-przeponowo-brzuszna > lędźwiowa część przepony [miesien r2]
  `,
  bez: { 'splot-trzewny': 'na schemacie splotów na aorcie' },
  grupy: { 'nerwy-szyjne': ['splot-szyjny'], 'splot-przeponowy': ['galaz-tylna-przeponowo-brzuszna'] },
  karty: {
    'nerw-przeponowy': { opis: 'Jedyny nerw ruchowy przepony; czucie prowadzi z opłucnej, osierdzia i otrzewnej pod przeponą. Prawy dochodzi do niej obok otworu żyły głównej dolnej; lewy, dłuższy, w pobliżu koniuszka serca.', zrodlo: 't. V, s. 32–36' },
  },
});
