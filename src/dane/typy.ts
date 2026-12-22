export type Zrodlo = 'junqueira' | 'zabrze' | 'zeszyt' | 'inne';

export type Obraz = {
  /** Ścieżka względem public/preparaty/, np. „nablonek-jednowarstwowy-plaski/1.webp”. */
  plik: string;
  zrodlo: Zrodlo;
  /** Np. „ryc. 4-12”. */
  opis?: string;
  /** Np. „400×”. */
  powiekszenie?: string;
};

export type Preparat = {
  /** Slug, np. „nablonek-jednowarstwowy-plaski”. Musi być taki sam jak nazwa folderu z obrazami. */
  id: string;
  nazwa: string;
  /** Inne akceptowane odpowiedzi w trybie wpisywania. */
  aliasy?: string[];
  /**
   * Narząd (miejsce), z którego pochodzi preparat, w mianowniku, małą literą, tak jak
   * podaje go przewodnik, np. „sznur pępowinowy”. Brak pola = przewodnik go nie podaje.
   */
  narzad?: string;
  /** Numer zajęć z pliku zajecia.ts. */
  zajecia: number;
  /** Np. „Tkanka nabłonkowa”. */
  grupa: string;
  /** Np. „HE”. */
  barwienie?: string;
  /** „Po czym poznać” — 2–4 krótkie punkty. */
  cechy?: string[];
  /** Id preparatów łatwych do pomylenia z tym. */
  mylone?: string[];
  /** 1–3 wersje zdjęcia. */
  obrazy: Obraz[];
  /** Pozycja demonstracyjna (dane przykładowe, bez zdjęć). */
  demo?: boolean;
};

export type Zajecia = {
  nr: number;
  tytul: string;
};

/** Podpis pod zdjęciem. Przy „zabrze” nazwiska muszą zostać: wymaga ich licencja CC BY 4.0 (pełna notka w Atlasie). */
export const NAZWY_ZRODEL: Record<Zrodlo, string> = {
  junqueira: 'Atlas Junqueiry',
  zabrze: 'Brzozowa-Zasada i in., Przewodnik',
  zeszyt: 'Zeszyt',
  inne: 'Inne źródło',
};
