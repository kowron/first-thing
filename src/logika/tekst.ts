/** Polska odmiana rzeczownika po liczebniku: 1 preparat, 2 preparaty, 5 preparatów. */
export function odmiana(n: number, jeden: string, kilka: string, wiele: string): string {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = n % 100;
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return kilka;
  return wiele;
}

export const preparatow = (n: number) => `${n} ${odmiana(n, 'preparat', 'preparaty', 'preparatów')}`;
export const wersji = (n: number) => `${n} ${odmiana(n, 'wersja', 'wersje', 'wersji')}`;
export const rund = (n: number) => odmiana(n, 'runda', 'rundy', 'rund');

export function procent(x: number | null): string {
  return x === null ? '—' : `${Math.round(x * 100)}%`;
}
