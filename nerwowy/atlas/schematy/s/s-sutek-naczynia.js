// Sutek – trzy źródła krwi, cztery drogi chłonki (t. V, s. 93–94, 343)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-sutek-naczynia', tytul: 'Sutek – krew i chłonka', la: 'glandula mammaria', temat: ['gruczol-sutkowy'],
  drzewo: `
    < galezie-sutkowe-gruczolu-sutkowego.1 = tt. międzyżebrowe          // trzy źródła
    < galezie-sutkowe-gruczolu-sutkowego.2 = t. piersiowa boczna
    < galezie-sutkowe-gruczolu-sutkowego.3 = t. piersiowa wewnętrzna
    galezie-sutkowe-gruczolu-sutkowego = gg. sutkowe > gruczoł, brodawka i otoczka
    splot-zylny-otoczki-brodawkowej = splot żylny otoczki [zyl]
    < drogi-odplywu-chlonki-z-sutka.1 = do węzłów pachowych               // cztery drogi; pierwsza główna
    < drogi-odplywu-chlonki-z-sutka.2 = do węzłów międzyżebrowych
    < drogi-odplywu-chlonki-z-sutka.3 = do węzłów mostkowych
    < drogi-odplywu-chlonki-z-sutka.4 = do węzłów międzypiersiowych
    drogi-odplywu-chlonki-z-sutka = drogi chłonki
      splot-chlonny-skorny-sutka = splot chłonny skórny
      splot-chlonny-gruczolowy-sutka = splot chłonny gruczołowy
  `,
  bez: {
    'nerwy-nadobojczykowe': 'to nerwy, a drzewko naczyń rysuje krew i chłonkę – są na karcie gruczołu',
    'galezie-sutkowe-boczne': 'gałęzie nerwów, jak wyżej',
    'galezie-sutkowe-przysrodkowe': 'gałęzie nerwów, jak wyżej',
  },
  karty: {
    'gruczol-sutkowy': { opis: 'Skórę sutka czują gałęzie nerwów nadobojczykowych i międzyżebrowych.',
      wiersze: [{ znak: 'czucie', tytul: 'Nerwy skóry', lista: [['nerwy-nadobojczykowe', 'nerwy nadobojczykowe'], ['galezie-sutkowe-boczne', 'gałęzie sutkowe boczne'], ['galezie-sutkowe-przysrodkowe', 'gałęzie sutkowe przyśrodkowe']].map(([id, t]) => ({ id, t })), otwarte: true }] },
    'galezie-sutkowe-gruczolu-sutkowego': { opis: 'Do gruczołu i do brodawki z otoczką, z trzech źródeł.' },
    'drogi-odplywu-chlonki-z-sutka': { opis: 'Główna droga prowadzi do węzłów pachowych; z międzypiersiowych chłonka też trafia do pachowych.' },
  },
});
