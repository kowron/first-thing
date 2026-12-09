const CYFRY: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

/** Liczba rzymska do numeracji tablic i rozdziałów (1 → I, 14 → XIV). */
export function rzymska(n: number): string {
  if (!Number.isInteger(n) || n <= 0) return String(n);
  let reszta = n;
  let wynik = '';
  for (const [wartosc, znak] of CYFRY) {
    while (reszta >= wartosc) {
      wynik += znak;
      reszta -= wartosc;
    }
  }
  return wynik;
}
