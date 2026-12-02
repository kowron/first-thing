import { describe, expect, it } from 'vitest';
import type { Preparat } from '../dane/typy';
import { PREPARATY } from '../dane/preparaty';
import { wybierzDystraktory } from './dystraktory';
import { rngZZiarna } from './losowanie';

const p = (id: string, zajecia: number, grupa: string, mylone?: string[], nazwa = id): Preparat => ({
  id,
  nazwa,
  zajecia,
  grupa,
  mylone,
  obrazy: [{ plik: `${id}/1.svg`, zrodlo: 'inne' }],
});

const cel = p('cel', 1, 'A', ['m1', 'm2']);
const baza = [
  cel,
  p('m1', 3, 'C'),
  p('m2', 3, 'D'),
  p('g1', 2, 'A'),
  p('g2', 2, 'A'),
  p('z1', 1, 'B'),
  p('z2', 1, 'B'),
  p('r1', 4, 'E'),
  p('r2', 4, 'E'),
];

describe('wybierzDystraktory', () => {
  it('najpierw bierze preparaty „mylone”', () => {
    for (let ziarno = 0; ziarno < 20; ziarno++) {
      const ids = wybierzDystraktory(cel, baza, 3, rngZZiarna(ziarno)).map((d) => d.id);
      expect(ids.slice(0, 2).sort()).toEqual(['m1', 'm2']);
      expect(['g1', 'g2']).toContain(ids[2]);
    }
  });

  it('potem tę samą grupę, potem te same zajęcia, na końcu losowe', () => {
    const bezMylonych = { ...cel, mylone: undefined };
    for (let ziarno = 0; ziarno < 20; ziarno++) {
      const ids = wybierzDystraktory(bezMylonych, baza, 6, rngZZiarna(ziarno)).map((d) => d.id);
      expect(ids.slice(0, 2).sort()).toEqual(['g1', 'g2']);
      expect(ids.slice(2, 4).sort()).toEqual(['z1', 'z2']);
      ids.slice(4).forEach((id) => expect(['m1', 'm2', 'r1', 'r2']).toContain(id));
    }
  });

  it('nigdy nie zwraca poprawnej odpowiedzi ani duplikatów', () => {
    const zDuplikatem = [...baza, p('kopia', 1, 'A', undefined, 'g1'), { ...cel, id: 'cel-2' }];
    const celZPetla = { ...cel, mylone: ['cel', 'm1', 'm1', 'nie-istnieje'] };
    for (let ziarno = 0; ziarno < 50; ziarno++) {
      const d = wybierzDystraktory(celZPetla, zDuplikatem, 3, rngZZiarna(ziarno));
      const ids = d.map((x) => x.id);
      const nazwy = d.map((x) => x.nazwa);
      expect(d).toHaveLength(3);
      expect(ids).not.toContain('cel');
      expect(nazwy).not.toContain('cel');
      expect(new Set(ids).size).toBe(ids.length);
      expect(new Set(nazwy).size).toBe(nazwy.length);
    }
  });

  it('zwraca mniej, gdy brakuje preparatów', () => {
    expect(wybierzDystraktory(cel, [cel, p('x', 1, 'A')], 3)).toHaveLength(1);
  });

  it('dla danych demonstracyjnych zawsze daje 3 różne fałszywe odpowiedzi', () => {
    for (const prep of PREPARATY) {
      const d = wybierzDystraktory(prep, PREPARATY, 3, rngZZiarna(7));
      expect(d).toHaveLength(3);
      expect(d.map((x) => x.id)).not.toContain(prep.id);
    }
  });
});
