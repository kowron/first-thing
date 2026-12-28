// Opis schematu: sprawdza to, bez czego nie da się go pokazać.
const RODZINY = ['drzewko', 'splot', 'droga', 'przekroj', 'narzad', 'polaczenia', 'naczynia', 'obieg', 'mapa-skory'];
export function schemat(s) {
  for (const p of ['id', 'rodzina', 'tytul']) if (!s[p]) throw new Error(`Schemat ${s.id || ''}: brakuje pola „${p}”.`);
  if (!RODZINY.includes(s.rodzina)) throw new Error(`Schemat ${s.id}: nieznana rodzina „${s.rodzina}”. Są: ${RODZINY.join(', ')}.`);
  if (!s.rysuj && !s.pietra && !s.przekroj) throw new Error(`Schemat ${s.id}: brakuje „rysuj”, „pietra” albo „przekroj”.`);
  return s;
}
