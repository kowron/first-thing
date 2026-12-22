import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { liczbaPytan } from '../logika/pytania';
import { odmiana } from '../logika/tekst';
import type { Ustawienia } from '../logika/ustawienia';

/** „1, 3 i 5”. */
export function wyliczenie(elementy: (string | number)[]): string {
  const t = elementy.map(String);
  return t.length <= 1 ? (t[0] ?? '') : `${t.slice(0, -1).join(', ')}\u00a0i\u00a0${t[t.length - 1]}`;
}

/** Zajęcia wybrane w ustawieniach, które naprawdę istnieją. */
export function wybraneZajecia(u: Ustawienia): number[] {
  return u.wybraneZajecia.filter((nr) => ZAJECIA.some((z) => z.nr === nr));
}

/** Preparaty, z których będzie losowana runda (bez wyboru albo przy pustym wyborze — wszystkie). */
export function pulaRundy(u: Ustawienia) {
  const wybrane = wybraneZajecia(u);
  const pula = wybrane.length ? PREPARATY.filter((p) => wybrane.includes(p.zajecia)) : PREPARATY;
  return pula.length ? pula : PREPARATY;
}

export function opisZakresu(wybrane: number[]): string {
  if (wybrane.length === 0) return 'wszystkie ćwiczenia';
  return `${wybrane.length === 1 ? 'ćwiczenie' : 'ćwiczenia'} ${wyliczenie(wybrane)}`;
}

/** Np. „10 pytań, wybór z czterech, ćwiczenia 1 i 3”. */
export function opisRundy(u: Ustawienia): string {
  const n = liczbaPytan(u.dlugosc, pulaRundy(u).length);
  const tryb = u.tryb === 'wybor' ? 'wybór z czterech' : 'wpisywanie nazwy';
  return `${n} ${odmiana(n, 'pytanie', 'pytania', 'pytań')}, ${tryb}, ${opisZakresu(wybraneZajecia(u))}`;
}
