/**
 * Polska drobna typografia dla tekstów z danych:
 * — twarda spacja po jednoliterowych spójnikach i przyimkach (a, i, o, u, w, z),
 *   żeby nie zostawały na końcu wiersza;
 * — twarda spacja przed półpauzą, pauzą i kropką środkową, żeby znak nie zaczynał wiersza;
 * — skrót trzyma się liczby („Ryc. 12a”, „s. 65”);
 * — liczba rzymska trzyma się poprzedniego słowa („Układ pokarmowy II:”);
 * — złożenia z łącznikiem („Vatera-Pacciniego”, „ryc. 4-12”) nie łamią się na łączniku
 *   (w polskim składzie trzeba by go wtedy powtórzyć na początku wiersza);
 * — najdłuższe słowo w tytułach ma miękki łącznik, bo nie każda przeglądarka dzieli po polsku.
 */
const TWARDA = '\u00a0';
const LACZNIK = '\u2060';
const MIEKKI = '\u00ad';

/**
 * Mała pierwsza litera dla nazwy wstawionej w środek zdania („To nie krew żaby.”).
 * Reszta zostaje bez zmian, więc nazwiska („Vatera-Pacciniego”) i skróty („PAS”) przetrwają.
 */
export function malaPierwsza(tekst: string): string {
  const pierwszeSlowo = tekst.split(/\s/, 1)[0] ?? '';
  if (pierwszeSlowo.length > 1 && pierwszeSlowo === pierwszeSlowo.toLocaleUpperCase('pl')) return tekst;
  return tekst.charAt(0).toLocaleLowerCase('pl') + tekst.slice(1);
}

export function sierotki(tekst: string): string {
  return wWaskiejKolumnie(tekst).replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, `$1-${LACZNIK}`);
}

/** Jak `sierotki`, ale złożenie może się złamać na łączniku: pod małym szkiełkiem nie ma innego wyjścia. */
export function wWaskiejKolumnie(tekst: string): string {
  return tekst
    .replace(/(?<=^|[\s(„])([aiouwzAIOUWZ]) /g, `$1${TWARDA}`)
    .replace(/ ([–—·])/g, `${TWARDA}$1`)
    .replace(/(?<=(?:^|\s)\p{L}{1,4}\.) (?=\d)/gu, TWARDA)
    .replace(/(?<=\p{L}) (?=[IVX]+[:.,)]?(?:\s|$))/gu, TWARDA)
    .replace(/wewnątrz(?=wydziel)/g, `wewnątrz${MIEKKI}`);
}

/** Ile liter ma najdłuższy kawałek, którego nie da się złamać; od tego zależy wielkość pisma w wąskich miejscach. */
export function najdluzszeSlowo(tekst: string, dzieli: RegExp = /\s+/): number {
  return Math.max(8, ...tekst.split(dzieli).map((s) => s.length));
}
