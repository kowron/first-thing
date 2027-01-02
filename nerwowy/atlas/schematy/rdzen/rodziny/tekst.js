// DANE ROZGAŁĘZIEŃ jako tekst: jeden wiersz = jedna struktura, wcięcie = „odchodzi od”. Kolejność wierszy = kolejność odchodzenia.
//
//   < splot-ledzwiowy                                          skąd się zaczyna (może być kilka takich wierszy; dotyczą pnia, który stoi pod nimi)
//       otwor-wielki                                           wcięte pod „<”: otwór na drodze tego, co stąd przychodzi (przy kilku początkach)
//   nerw-zaslonowy                                             pień
//     kanal-zaslonowy                                          otwór, kanał, bruzda – nerw przez nie przechodzi (rozpoznawane z rejestru)
//     galaz-przednia-… = g. przednia                           = własny, krótszy napis
//       galezie-miesniowe-… > przywodziciele długi i krótki    > dokąd dochodzi (napis przy końcu)
//       galaz-skorna-… > skóra uda [^ skora c3]                [uwagi] – patrz niżej; // komentarz
//
// Uwagi: ^ w górę · v w dół · pien – biegnie dalej prosto · 2 – nazwa dopiero po dotknięciu · 1 – od razu · r3 c2 s1 p1 w1 – ile nici: ruch, czucie, smak, przywspółczulne, współczulne
//        miesien skora gruczol staw nerw zwoj – znak na końcu · miejsce, zwoj, galaz – czym jest struktura, gdy rejestr mówi co innego · ~ – za zwojem (nić kreskowana)
const WIERSZ = /^(<\s*)?([a-z0-9][a-z0-9.#-]*)\s*(?:=\s*([^>[]+?))?\s*(?:>\s*([^[]+?))?\s*(?:\[([^\]]*)\])?$/;
export function czytaj(t) {
  const poczatki = [], pnie = [], idy = [], stos = [];
  for (const [nr, w0] of String(t).split('\n').entries()) {
    const w = w0.replace(/(^|\s)\/\/.*$/, '').replace(/\t/g, '  ').trimEnd(); if (!w.trim()) continue; const gl = w.length - w.trimStart().length, m = WIERSZ.exec(w.trim()); if (!m) throw new Error(`Drzewko, wiersz ${nr + 1}: nie rozumiem „${w.trim()}”.`);
    const q = { id: m[2], n: m[3]?.trim(), cel: m[4]?.trim(), fl: new Set((m[5] || '').split(/[\s,]+/).filter(Boolean)), gl, dz: [] }; idy.push(q.id);
    if (m[1]) { q.przed = pnie.length; poczatki.push(q); stos.length = 0; stos.push(q); continue; } /* wcięte pod „<”: otwór, przez który przechodzi to, co stąd przychodzi */ while (stos.length && stos[stos.length - 1].gl >= gl) stos.pop(); const nad = stos[stos.length - 1]; if (nad) { nad.dz.push(q); q.nad = nad; } else pnie.push(q); stos.push(q);
  }
  if (!pnie.length) throw new Error('Drzewko: brakuje pnia (pierwszego wiersza bez „<”).'); return { poczatki, pnie, idy };
}
