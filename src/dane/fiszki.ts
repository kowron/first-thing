/*
 * Fiszki z pytaniami — miejsce na treść od właściciela.
 *
 * Lista jest na razie pusta. Fiszki ze zdjęciami preparatów (zdjęcie z przodu, nazwa
 * i narząd z tyłu) aplikacja tworzy sama z pliku preparaty.ts — tu dopisuje się tylko
 * fiszki tekstowe.
 *
 * Żeby dodać fiszkę, dopisz talię (albo kartę do istniejącej talii), np.:
 *
 *   {
 *     id: 'cw1-nablonki',          // krótki, unikalny; trafia do adresu strony
 *     tytul: 'Nabłonki',
 *     zajecia: 1,                  // numer ćwiczenia z pliku zajecia.ts
 *     karty: [
 *       { zajecia: 1, przod: 'Treść pytania', tyl: 'Odpowiedź' },
 *       { zajecia: 1, przod: 'Pytanie ze zdjęciem', tyl: 'Odpowiedź', obraz: 'nablonek-wielorzedowy/2.jpg' },
 *     ],
 *   },
 *
 * Pole obraz jest opcjonalne: ścieżka względem public/preparaty/, tak jak w preparaty.ts.
 * Postęp nauki zapamiętuje się po treści przodu karty, więc poprawka odpowiedzi (tyl)
 * go nie kasuje, a zmiana pytania (przod) — tak.
 */

export type Fiszka = {
  /** Przód karty — pytanie. */
  przod: string;
  /** Tył karty — odpowiedź. */
  tyl: string;
  /** Opcjonalne zdjęcie: ścieżka względem public/preparaty/, np. „grasica/1.jpg”. */
  obraz?: string;
  /** Numer ćwiczenia (zajęć), z którego jest karta. */
  zajecia: number;
};

export type TaliaFiszek = {
  /** Krótki identyfikator, np. „cw3-chrzastka”. Musi być unikalny. */
  id: string;
  tytul: string;
  /** Ćwiczenie, przy którym talia pojawia się w przeglądzie fiszek. */
  zajecia: number;
  karty: Fiszka[];
};

export const TALIE_FISZEK: TaliaFiszek[] = [];
