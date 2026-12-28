// Droga łez – z gruczołu do nosa (t. V, s. 219, 563–568)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-droga-lez', tytul: 'Droga łez', la: 'apparatus lacrimalis', temat: ['narzad-lzowy', 'lzy'],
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
