/*
 * Przesuwanie fiszki palcem albo myszą: w prawo „umiem”, w lewo „jeszcze nie”. Tu są same decyzje,
 * bez przeglądarki, żeby dało się je sprawdzić testami. Kartą porusza `src/ekrany/usePrzesuwanie.ts`.
 */

/** Zanim ruch przekroczy tyle px, jest jeszcze dotknięciem, które odwraca kartę. */
export const LUZ = 8;
/** Machnięcie: tak szybko (px/ms)… */
const MACHNIECIE = 0.45;
/** …i przynajmniej tak daleko (px), żeby drgnięcie palca nie zaznaczyło karty. */
const MACHNIECIE_OD = 24;
/** Prędkość liczy się z tylu ostatnich ms. */
const OKNO = 100;

/** Od ilu px puszczona karta odlatuje: 28% jej szerokości, ale najwyżej 110 px. */
export function prog(szerokosc: number): number {
  return Math.min(110, szerokosc * 0.28);
}

/** Czym jest ruch: jeszcze dotknięciem, już przesuwaniem karty czy przewijaniem strony. */
export function rodzajRuchu(dx: number, dy: number): 'dotkniecie' | 'karta' | 'strona' {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < LUZ) return 'dotkniecie';
  return Math.abs(dx) > Math.abs(dy) ? 'karta' : 'strona';
}

/** Położenie karty w danej chwili (ms). */
export type Probka = { x: number; t: number };

/**
 * Prędkość przy puszczeniu, px/ms, w prawo dodatnia: droga z ostatnich 100 ms. Zdarzenia bywają rzadkie
 * (przeglądarka skleja je do jednego na klatkę), więc położenie sprzed 100 ms wylicza się też między nimi.
 */
export function predkosc(probki: readonly Probka[], teraz: number): number {
  const pierwsza = probki[0];
  const ostatnia = probki[probki.length - 1];
  if (!pierwsza || teraz <= pierwsza.t) return 0;
  const od = Math.max(teraz - OKNO, pierwsza.t);
  const nastepna = probki.findIndex((p) => p.t > od);
  // Od początku okna nic się nie ruszyło: palec stanął przed puszczeniem.
  if (nastepna < 0) return 0;
  const [a, b] = [probki[nastepna - 1] ?? pierwsza, probki[nastepna]];
  const x = b.t > a.t ? a.x + ((b.x - a.x) * (od - a.t)) / (b.t - a.t) : a.x;
  return (ostatnia.x - x) / (teraz - od);
}

/** Co zrobić z puszczoną kartą. `null`: wraca na miejsce. */
export function rozstrzygnij(dx: number, v: number, szerokosc: number): 'umiem' | 'nie' | null {
  const strona = dx > 0 ? 'umiem' : 'nie';
  const machnieta = Math.abs(v) >= MACHNIECIE;
  const wTeSama = Math.sign(v) === Math.sign(dx);
  // Karta za progiem, ale odrzucana z powrotem na środek, to rezygnacja.
  if (Math.abs(dx) >= prog(szerokosc)) return machnieta && !wTeSama ? null : strona;
  return machnieta && wTeSama && Math.abs(dx) >= MACHNIECIE_OD ? strona : null;
}

/** Ile ms leci karta, żeby po puszczeniu nie zwolniła i nie ciągnęła się w nieskończoność. */
export function czasLotu(odleglosc: number, v: number): number {
  return Math.round(Math.min(300, Math.max(170, Math.abs(odleglosc) / Math.max(1.6, Math.abs(v)))));
}
