import { NAZWY_ZRODEL, type Obraz } from '../dane/typy';

/** Źródło zdjęcia zwykłym zdaniem, np. „Brzozowa-Zasada i in., Przewodnik, Ryc. 4a, s. 25”. */
export function opisZdjecia(obraz: Obraz): string {
  return [NAZWY_ZRODEL[obraz.zrodlo], obraz.opis, obraz.powiekszenie].filter(Boolean).join(', ');
}

/** Litera wersji zdjęcia, jak w przewodniku: a, b, c… */
export function literaZdjecia(i: number): string {
  return String.fromCharCode(97 + i);
}
