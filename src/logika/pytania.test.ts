import { describe, expect, it } from 'vitest';
import { PREPARATY } from '../dane/preparaty';
import { rngZZiarna, losujWazoneBezPowtorzen } from './losowanie';
import { pustyPostep, zapiszOdpowiedz } from './postep';
import { utworzPytania, wybierzPreparaty } from './pytania';

describe('dobór pytań', () => {
  it('nie powtarza preparatu w rundzie', () => {
    for (let ziarno = 0; ziarno < 30; ziarno++) {
      const pytania = utworzPytania(PREPARATY, PREPARATY, pustyPostep(), 10, rngZZiarna(ziarno));
      const ids = pytania.map((p) => p.preparatId);
      expect(ids).toHaveLength(10);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('„wszystkie” i runda dłuższa niż pula obejmują każdy preparat dokładnie raz', () => {
    const pula = PREPARATY.slice(0, 5);
    for (const dlugosc of ['wszystkie', 20] as const) {
      const ids = wybierzPreparaty(pula, pustyPostep(), dlugosc, rngZZiarna(3)).map((p) => p.id);
      expect(ids.sort()).toEqual(pula.map((p) => p.id).sort());
    }
  });

  it('pytanie ma 4 różne opcje z poprawną i poprawny indeks obrazu', () => {
    for (const pyt of utworzPytania(PREPARATY, PREPARATY, pustyPostep(), 'wszystkie', rngZZiarna(11))) {
      const prep = PREPARATY.find((p) => p.id === pyt.preparatId)!;
      expect(pyt.opcje).toHaveLength(4);
      expect(new Set(pyt.opcje).size).toBe(4);
      expect(pyt.opcje).toContain(pyt.preparatId);
      expect(pyt.obrazIndex).toBeGreaterThanOrEqual(0);
      expect(pyt.obrazIndex).toBeLessThan(prep.obrazy.length);
    }
  });

  it('częściej losuje słabo opanowane preparaty', () => {
    let postep = pustyPostep();
    const [opanowany, slaby] = PREPARATY;
    for (let i = 0; i < 3; i++) postep = zapiszOdpowiedz(postep, opanowany.id, true);
    postep = zapiszOdpowiedz(postep, slaby.id, false);
    const licznik = { opanowany: 0, slaby: 0 };
    const rng = rngZZiarna(5);
    for (let i = 0; i < 2000; i++) {
      const [pierwszy] = wybierzPreparaty([opanowany, slaby], postep, 10, rng);
      if (pierwszy.id === opanowany.id) licznik.opanowany++;
      else licznik.slaby++;
    }
    expect(licznik.slaby).toBeGreaterThan(licznik.opanowany * 3);
  });

  it('losowanie ważone nie zwraca duplikatów nawet przy zerowych wagach', () => {
    const wynik = losujWazoneBezPowtorzen([1, 2, 3, 4], () => 0, 4, rngZZiarna(1));
    expect(wynik.sort()).toEqual([1, 2, 3, 4]);
  });
});
