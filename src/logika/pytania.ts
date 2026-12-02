import type { Preparat } from '../dane/typy';
import { wybierzDystraktory } from './dystraktory';
import { losujWazoneBezPowtorzen, przetasuj, type Rng } from './losowanie';
import { stanPreparatu, type Postep, type StanPreparatu } from './postep';

export type DlugoscRundy = 10 | 20 | 'wszystkie';

export type Pytanie = {
  preparatId: string;
  /** Indeks wylosowanej wersji zdjęcia. */
  obrazIndex: number;
  /** Id preparatów w kolejności wyświetlania (z poprawnym); w trybie wpisywania nieużywane. */
  opcje: string[];
};

/** Słabo opanowane preparaty mają większą szansę trafić do rundy. */
export function wagaPreparatu(stan: StanPreparatu): number {
  const bazowa = [3, 4, 2, 1][stan.poziom];
  return bazowa + (stan.ostatniBlad ? 2 : 0);
}

export function liczbaPytan(dlugosc: DlugoscRundy, dostepne: number): number {
  return dlugosc === 'wszystkie' ? dostepne : Math.min(dlugosc, dostepne);
}

/** Losuje preparaty do rundy — bez powtórzeń, z wagą zależną od opanowania. */
export function wybierzPreparaty(
  pula: readonly Preparat[],
  postep: Postep,
  dlugosc: DlugoscRundy,
  rng: Rng = Math.random,
): Preparat[] {
  return losujWazoneBezPowtorzen(
    pula,
    (p) => wagaPreparatu(stanPreparatu(postep, p.id)),
    liczbaPytan(dlugosc, pula.length),
    rng,
  );
}

export function utworzPytania(
  pula: readonly Preparat[],
  wszystkie: readonly Preparat[],
  postep: Postep,
  dlugosc: DlugoscRundy,
  rng: Rng = Math.random,
): Pytanie[] {
  return wybierzPreparaty(pula, postep, dlugosc, rng).map((p) => ({
    preparatId: p.id,
    obrazIndex: Math.floor(rng() * p.obrazy.length),
    opcje: przetasuj([p.id, ...wybierzDystraktory(p, wszystkie, 3, rng).map((d) => d.id)], rng),
  }));
}
