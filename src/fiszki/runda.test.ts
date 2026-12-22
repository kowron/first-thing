import { describe, expect, it } from 'vitest';
import { poOdpowiedzi } from './runda';

const karty = (n: number) => Array.from({ length: n }, (_, i) => i);

describe('runda fiszek', () => {
  it('„umiem” zdejmuje kartę z rundy', () => {
    expect(poOdpowiedzi([1, 2, 3], true)).toEqual([2, 3]);
    expect(poOdpowiedzi([1], true)).toEqual([]);
  });

  it('„jeszcze nie” wraca po 4–8 innych kartach', () => {
    const miejsca = [0, 0.2, 0.4, 0.6, 0.8, 0.999].map((x) => poOdpowiedzi(karty(25), false, () => x).indexOf(0));
    expect(miejsca).toEqual([4, 5, 6, 7, 8, 8]);
  });

  it('gdy zostało mało kart, wraca na koniec, a sama jedna od razu', () => {
    expect(poOdpowiedzi([1, 2, 3], false)).toEqual([2, 3, 1]);
    expect(poOdpowiedzi([1], false)).toEqual([1]);
  });

  it('żadna karta nie ginie, a runda kończy się dopiero po „umiem” dla każdej', () => {
    let kolejka = karty(25);
    const bledy = new Map(kolejka.map((k) => [k, k % 4]));
    const umiane = new Set<number>();
    let krokow = 0;
    while (kolejka.length > 0 && krokow < 1000) {
      const k = kolejka[0];
      const zostalo = bledy.get(k)!;
      if (zostalo > 0) bledy.set(k, zostalo - 1);
      else umiane.add(k);
      const nowa = poOdpowiedzi(kolejka, zostalo === 0);
      if (nowa.length > 1) expect(nowa[0]).not.toBe(k);
      kolejka = nowa;
      krokow += 1;
    }
    expect(umiane.size).toBe(25);
    expect(krokow).toBe(25 + 36);
  });
});
