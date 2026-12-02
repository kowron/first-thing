import type { Preparat } from '../dane/typy';

/**
 * Sprowadza nazwę do postaci porównywalnej: małe litery, bez polskich znaków,
 * bez myślników, interpunkcji i nadmiarowych spacji.
 */
export function normalizuj(tekst: string): string {
  return tekst
    .toLocaleLowerCase('pl')
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[-‐‑‒–—_/]+/g, ' ')
    .replace(/[^\p{L}\p{N} ]+/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Odległość edycyjna Levenshteina. */
export function odlegloscEdycyjna(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  let poprzedni = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const biezacy = [i];
    for (let j = 1; j <= b.length; j++) {
      const koszt = a[i - 1] === b[j - 1] ? 0 : 1;
      biezacy[j] = Math.min(poprzedni[j] + 1, biezacy[j - 1] + 1, poprzedni[j - 1] + koszt);
    }
    poprzedni = biezacy;
  }
  return poprzedni[b.length];
}

/** Wszystkie akceptowane nazwy preparatu po normalizacji. */
export function nazwyPreparatu(preparat: Preparat): string[] {
  return [preparat.nazwa, ...(preparat.aliasy ?? [])].map(normalizuj).filter(Boolean);
}

export const MIN_DLUGOSC_DLA_LITEROWEK = 8;
export const MAKS_LITEROWEK = 2;

function pasuje(wpis: string, nazwa: string): boolean {
  if (wpis === nazwa) return true;
  if (nazwa.length < MIN_DLUGOSC_DLA_LITEROWEK) return false;
  return odlegloscEdycyjna(wpis, nazwa) <= MAKS_LITEROWEK;
}

export type WynikSprawdzenia = {
  poprawna: boolean;
  /** Id innego preparatu, jeśli wpisana nazwa dokładnie mu odpowiada. */
  rozpoznanoJako?: string;
};

/**
 * Sprawdza odpowiedź wpisaną w trybie „Wpisz nazwę”.
 * Jeśli wpis dokładnie odpowiada nazwie innego preparatu, odpowiedź jest błędna,
 * nawet gdy mieści się w tolerancji literówek dla poprawnego.
 */
export function sprawdzWpisanaOdpowiedz(
  wpis: string,
  preparat: Preparat,
  wszystkie: readonly Preparat[] = [],
): WynikSprawdzenia {
  const n = normalizuj(wpis);
  if (!n) return { poprawna: false };
  const poprawne = nazwyPreparatu(preparat);
  if (poprawne.includes(n)) return { poprawna: true };

  const inny = wszystkie.find((p) => p.id !== preparat.id && nazwyPreparatu(p).includes(n));
  if (inny) return { poprawna: false, rozpoznanoJako: inny.id };

  return { poprawna: poprawne.some((nazwa) => pasuje(n, nazwa)) };
}
