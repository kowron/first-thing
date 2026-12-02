/** Funkcja zwracająca liczbę z przedziału [0, 1) — jak Math.random. */
export type Rng = () => number;

/** Zwraca nową, przetasowaną kopię tablicy (Fisher–Yates). */
export function przetasuj<T>(tablica: readonly T[], rng: Rng = Math.random): T[] {
  const wynik = [...tablica];
  for (let i = wynik.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [wynik[i], wynik[j]] = [wynik[j], wynik[i]];
  }
  return wynik;
}

/** Deterministyczny generator (mulberry32) — przydatny w testach. */
export function rngZZiarna(ziarno: number): Rng {
  let a = ziarno >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Losuje `ile` różnych elementów, z prawdopodobieństwem proporcjonalnym do wagi
 * (losowanie bez zwracania).
 */
export function losujWazoneBezPowtorzen<T>(
  elementy: readonly T[],
  waga: (element: T) => number,
  ile: number,
  rng: Rng = Math.random,
): T[] {
  const pula = elementy.map((element) => ({ element, waga: Math.max(0, waga(element)) }));
  const wynik: T[] = [];
  while (wynik.length < ile && pula.length > 0) {
    const suma = pula.reduce((s, p) => s + p.waga, 0);
    let indeks = 0;
    if (suma <= 0) {
      indeks = Math.floor(rng() * pula.length);
    } else {
      let los = rng() * suma;
      indeks = pula.findIndex((p) => {
        los -= p.waga;
        return los < 0;
      });
      if (indeks === -1) indeks = pula.length - 1;
    }
    wynik.push(pula[indeks].element);
    pula.splice(indeks, 1);
  }
  return wynik;
}
