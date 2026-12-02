import type { DlugoscRundy } from './pytania';

export type Tryb = 'wybor' | 'wpisz';

export type Ustawienia = {
  tryb: Tryb;
  dlugosc: DlugoscRundy;
  wybraneZajecia: number[];
};

export const KLUCZ_USTAWIEN = 'szkielko:ustawienia:v1';

export const DOMYSLNE_USTAWIENIA: Ustawienia = { tryb: 'wybor', dlugosc: 10, wybraneZajecia: [] };

export function wczytajUstawienia(pamiec: Pick<Storage, 'getItem'> | undefined | null): Ustawienia {
  try {
    const tekst = pamiec?.getItem(KLUCZ_USTAWIEN);
    if (!tekst) return { ...DOMYSLNE_USTAWIENIA };
    const d = JSON.parse(tekst) as Record<string, unknown>;
    return {
      tryb: d.tryb === 'wpisz' ? 'wpisz' : 'wybor',
      dlugosc: d.dlugosc === 20 || d.dlugosc === 'wszystkie' ? d.dlugosc : 10,
      wybraneZajecia: Array.isArray(d.wybraneZajecia)
        ? d.wybraneZajecia.filter((n): n is number => Number.isInteger(n))
        : [],
    };
  } catch {
    return { ...DOMYSLNE_USTAWIENIA };
  }
}

export function zapiszUstawienia(pamiec: Pick<Storage, 'setItem'> | undefined | null, u: Ustawienia): void {
  try {
    pamiec?.setItem(KLUCZ_USTAWIEN, JSON.stringify(u));
  } catch {
    /* brak miejsca lub zablokowana pamięć — trudno */
  }
}
