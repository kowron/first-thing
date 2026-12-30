// Nerw bębenkowy i splot na wzgórku – trzy dopływy, gałęzie do jamy bębenkowej i trąbki, dalej nerw skalisty mniejszy (t. V, s. 225–227)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-splot-bebenkowy', tytul: 'Splot bębenkowy', la: 'plexus tympanicus', temat: ['splot-bebenkowy'],
  drzewo: `
    < nerw-bebenkowy = n. bębenkowy (IX) [c1 p1]
    < nerwy-szyjno-bebenkowe = nn. szyjno-bębenkowe [w1]
    < galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym = gałązka n. VII [p1]
    splot-bebenkowy
      galezie-bebenkowe > błona śluzowa jamy bębenkowej [c2 w1]
      galaz-trabkowa > trąbka słuchowa [c1]
      nerw-skalisty-mniejszy > zwój uszny [zwoj p3]
  `,
  grupy: { 'zwoj-dolny-nerwu-jezykowo-gardlowego': ['nerw-bebenkowy'], 'nerw-jezykowo-gardlowy': ['nerw-bebenkowy'], 'kanalik-bebenkowy': ['nerw-bebenkowy'], 'otwor-dolny-kanalika-bebenkowego': ['nerw-bebenkowy'],
    'wzgorek': ['splot-bebenkowy'], 'bruzda-wzgorka': ['splot-bebenkowy'], 'okienko-przedsionka': ['galezie-bebenkowe'], 'okienko-slimaka': ['galezie-bebenkowe'], 'jama-bebenkowa': ['galezie-bebenkowe'], 'warstwa-sluzowa-blony-bebenkowej': ['galezie-bebenkowe'],
    'trabka-sluchowa': ['galaz-trabkowa'], 'kanaliki-szyjno-bebenkowe': ['nerwy-szyjno-bebenkowe'], 'splot-szyjno-tetniczy-wewnetrzny': ['nerwy-szyjno-bebenkowe'], 'zwoj-kolanka': ['galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym'],
    'otwor-gorny-kanalika-bebenkowego': ['nerw-skalisty-mniejszy'], 'zwoj-uszny': ['nerw-skalisty-mniejszy'] },
  bez: { 'struna-bebenkowa': 'przechodzi przez jamę bębenkową, ale jej nie unerwia' },
  karty: {
    'nerw-bebenkowy': { opis: 'Od nerwu językowo-gardłowego. Prowadzi włókna czuciowe dla jamy bębenkowej i trąbki oraz wydzielnicze dla ślinianki przyusznej i gruczołów policzkowych; do jamy wchodzi kanalikiem bębenkowym.', zrodlo: 't. V, s. 226–227' },
    'nerwy-szyjno-bebenkowe': { opis: 'Dopływ współczulny: od splotu na tętnicy szyjnej wewnętrznej.', zrodlo: 't. V, s. 227' },
    'nerw-skalisty-mniejszy': { opis: 'Główne przedłużenie splotu. Przebija sklepienie jamy bębenkowej, wychodzi z czaszki przez szczelinę klinowo-skalistą i wstępuje do zwoju usznego; po drodze przyjmuje gałąź nerwu twarzowego.', zrodlo: 't. V, s. 227' },
  },
});
