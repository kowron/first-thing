import type { Preparat } from '../dane/typy';
import { normalizuj } from './odpowiedzi';
import { przetasuj, type Rng } from './losowanie';

/**
 * Dobiera fałszywe odpowiedzi w kolejności:
 * 1. preparaty wskazane jako „mylone”,
 * 2. z tej samej grupy tkanek,
 * 3. z tych samych zajęć,
 * 4. pozostałe, losowo.
 * W obrębie każdego poziomu kolejność jest losowa. Bez duplikatów
 * (także o tej samej nazwie) i nigdy z poprawną odpowiedzią.
 */
export function wybierzDystraktory(
  poprawny: Preparat,
  wszystkie: readonly Preparat[],
  ile = 3,
  rng: Rng = Math.random,
): Preparat[] {
  const poId = new Map(wszystkie.map((p) => [p.id, p]));
  const inne = wszystkie.filter((p) => p.id !== poprawny.id);

  const mylone = (poprawny.mylone ?? [])
    .map((id) => poId.get(id))
    .filter((p): p is Preparat => p !== undefined && p.id !== poprawny.id);

  const poziomy: Preparat[][] = [
    przetasuj(mylone, rng),
    przetasuj(inne.filter((p) => p.grupa === poprawny.grupa), rng),
    przetasuj(inne.filter((p) => p.zajecia === poprawny.zajecia), rng),
    przetasuj(inne, rng),
  ];

  const wynik: Preparat[] = [];
  const uzyteId = new Set([poprawny.id]);
  const uzyteNazwy = new Set([normalizuj(poprawny.nazwa)]);
  for (const poziom of poziomy) {
    for (const p of poziom) {
      if (wynik.length >= ile) return wynik;
      const nazwa = normalizuj(p.nazwa);
      if (uzyteId.has(p.id) || uzyteNazwy.has(nazwa)) continue;
      uzyteId.add(p.id);
      uzyteNazwy.add(nazwa);
      wynik.push(p);
    }
  }
  return wynik;
}
