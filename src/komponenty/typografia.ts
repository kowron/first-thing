/**
 * Polska drobna typografia dla tekstów z danych:
 * — twarda spacja po jednoliterowych spójnikach i przyimkach (a, i, o, u, w, z),
 *   żeby nie zostawały na końcu wiersza;
 * — twarda spacja przed półpauzą i pauzą, żeby myślnik nie zaczynał wiersza;
 * — liczba rzymska trzyma się poprzedniego słowa („Układ pokarmowy II:”);
 * — złożenia z łącznikiem („Vatera-Pacciniego”) nie łamią się na łączniku
 *   (w polskim składzie trzeba by go wtedy powtórzyć na początku wiersza).
 */
export function sierotki(tekst: string): string {
  return tekst
    .replace(/(?<=^|[\s(„])([aiouwzAIOUWZ]) /g, '$1 ')
    .replace(/ ([–—])/g, ' $1')
    .replace(/(?<=\p{L}) (?=[IVX]+[:.,)]?(?:\s|$))/gu, ' ')
    .replace(/(\p{L})-(?=\p{L})/gu, '$1-⁠');
}
