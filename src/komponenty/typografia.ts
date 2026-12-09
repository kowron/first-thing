/**
 * Polska drobna typografia dla tekstów z danych: twarda spacja po jednoliterowych
 * spójnikach i przyimkach (a, i, o, u, w, z), żeby nie zostawały na końcu wiersza.
 */
export function sierotki(tekst: string): string {
  return tekst.replace(/(?<=^|[\s(„])([aiouwzAIOUWZ]) /g, '$1 ');
}
