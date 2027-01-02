// Droga łez – z gruczołu do nosa (t. V, s. 219, 563–568)
import { obieg } from '../rdzen/klocki.js';
import LZY from '../plytki/drogi-lzowe.js';

export default obieg({
  id: 's-droga-lez', tytul: 'Droga łez', la: 'apparatus lacrimalis', temat: ['narzad-lzowy', 'lzy'],
  plansza: { plytka: LZY, margines: 300 }, gdzie: { 'gruczol-lzowy': [-104, -96, [15, 9], -25], 'worek-spojowkowy': [-76, -44, 0], 'korytko-lzowe': [-20, 12, 0], 'jeziorko-lzowe': [44, -17, 0], 'punkt-lzowy': [8, 12, 0], 'czesc-lzowa-miesnia-okreznego-oka': [76, -40, 0], 'woreczek-lzowy': [96, -36, 0], 'przewod-nosowy-dolny': [126, 122, 0] }, tory: { 'kanaliki-lzowe': [[10, 23], [36, 17], [76, -6]], 'przewod-nosowo-lzowy': [[96, 0], [91, 84], [102, 118]] },
  uklad: `
    gruczol-lzowy
    worek-spojowkowy
    korytko-lzowe | jeziorko-lzowe | punkt-lzowy
    czesc-lzowa-miesnia-okreznego-oka | woreczek-lzowy |
    | przewod-nosowy-dolny |
  `,
  polaczenia: `
    gruczol-lzowy -> worek-spojowkowy : przewodziki-odprowadzajace-gruczolu-lzowego [1]
    worek-spojowkowy -> korytko-lzowe
    korytko-lzowe -> jeziorko-lzowe
    jeziorko-lzowe -> punkt-lzowy
    punkt-lzowy -> woreczek-lzowy : kanaliki-lzowe [1]
    czesc-lzowa-miesnia-okreznego-oka -> woreczek-lzowy [ruch]
    woreczek-lzowy -> przewod-nosowy-dolny : przewod-nosowo-lzowy [1]
  `,
  karty: { 'czesc-lzowa-miesnia-okreznego-oka': { opis: 'Skurcz przy mruganiu pompuje łzy do przewodu nosowo-łzowego. Gdy mięsień jest porażony, oko łzawi.', zrodlo: 't. V, s. 219' } },
});
