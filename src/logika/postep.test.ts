import { describe, expect, it } from 'vitest';
import { PREPARATY } from '../dane/preparaty';
import {
  KLUCZ_POSTEPU,
  kategoria,
  najczesciejMylone,
  nowyStan,
  pustyPostep,
  statystyki,
  wczytajPostep,
  zapiszOdpowiedz,
  zapiszPostep,
  zastosujOdpowiedz,
  type StanPreparatu,
} from './postep';
import { wczytajUstawienia } from './ustawienia';

const pamiec = (wartosc: string | null) => ({ getItem: () => wartosc });

describe('poziomy opanowania', () => {
  it('dobra odpowiedź podnosi poziom o 1, maksymalnie do 3', () => {
    let s = nowyStan();
    const poziomy = [];
    for (let i = 0; i < 5; i++) {
      s = zastosujOdpowiedz(s, true, undefined, 1000 + i);
      poziomy.push(s.poziom);
    }
    expect(poziomy).toEqual([1, 2, 3, 3, 3]);
    expect(s.proby).toBe(5);
    expect(s.bledy).toBe(0);
    expect(s.ostatniaProba).toBe(1004);
  });

  it('zła odpowiedź obniża do 1, liczy błąd i zapamiętuje pomyłkę', () => {
    let s: StanPreparatu = { ...nowyStan(), poziom: 3 };
    s = zastosujOdpowiedz(s, false, 'inny', 50);
    expect(s).toMatchObject({ poziom: 1, bledy: 1, proby: 1, ostatniBlad: true, ostatniaProba: 50 });
    expect(s.pomylonoZ).toEqual({ inny: 1 });
    s = zastosujOdpowiedz(s, false, 'inny');
    expect(s.pomylonoZ).toEqual({ inny: 2 });
    s = zastosujOdpowiedz(s, true);
    expect(s).toMatchObject({ poziom: 2, ostatniBlad: false, bledy: 2 });
  });

  it('zła odpowiedź przy nowym preparacie daje poziom 1', () => {
    expect(zastosujOdpowiedz(nowyStan(), false).poziom).toBe(1);
  });

  it('kategorie stanów', () => {
    expect([0, 1, 2, 3].map((p) => kategoria(p as 0 | 1 | 2 | 3))).toEqual([
      'nowy',
      'nauka',
      'nauka',
      'opanowany',
    ]);
  });

  it('nie modyfikuje poprzedniego obiektu postępu', () => {
    const przed = pustyPostep();
    const po = zapiszOdpowiedz(przed, 'a', true);
    expect(przed.preparaty).toEqual({});
    expect(po.preparaty.a.poziom).toBe(1);
  });
});

describe('wczytajPostep', () => {
  it('zwraca pusty postęp przy braku danych lub pamięci', () => {
    expect(wczytajPostep(pamiec(null))).toEqual(pustyPostep());
    expect(wczytajPostep(undefined)).toEqual(pustyPostep());
  });

  it('nie wywraca się na uszkodzonym JSON-ie ani wyjątku pamięci', () => {
    expect(wczytajPostep(pamiec('{nie json'))).toEqual(pustyPostep());
    expect(wczytajPostep(pamiec('42'))).toEqual(pustyPostep());
    expect(wczytajPostep(pamiec('null'))).toEqual(pustyPostep());
    const rzuca = {
      getItem: () => {
        throw new Error('SecurityError');
      },
    };
    expect(wczytajPostep(rzuca)).toEqual(pustyPostep());
  });

  it('naprawia błędne pola i pomija śmieci', () => {
    const dane = {
      rundy: -3,
      preparaty: {
        a: { poziom: 9, proby: '5', bledy: 2.7, ostatniBlad: 'tak', pomylonoZ: { b: 2, c: 'x', d: -1 } },
        b: 'śmieć',
        c: null,
      },
    };
    const p = wczytajPostep(pamiec(JSON.stringify(dane)));
    expect(p.rundy).toBe(0);
    expect(Object.keys(p.preparaty)).toEqual(['a']);
    expect(p.preparaty.a).toEqual({ poziom: 3, proby: 0, bledy: 2, ostatniBlad: false, pomylonoZ: { b: 2 } });
  });

  it('odczytuje to, co zapisano', () => {
    let zapisane = '';
    let p = zapiszOdpowiedz(pustyPostep(), 'x', false, 'y', 123);
    p = { ...p, rundy: 4 };
    zapiszPostep({ setItem: (k, v) => { expect(k).toBe(KLUCZ_POSTEPU); zapisane = v; } }, p);
    expect(wczytajPostep(pamiec(zapisane))).toEqual(p);
  });

  it('zapis nie rzuca, gdy pamięć jest pełna', () => {
    const pelna = { setItem: () => { throw new Error('QuotaExceededError'); } };
    expect(zapiszPostep(pelna, pustyPostep())).toBe(false);
  });

  it('ustawienia też są odczytywane odpornie', () => {
    expect(wczytajUstawienia(pamiec('[]'))).toEqual({ tryb: 'wybor', dlugosc: 10, wybraneZajecia: [] });
    expect(wczytajUstawienia(pamiec('{zepsute'))).toEqual({ tryb: 'wybor', dlugosc: 10, wybraneZajecia: [] });
    expect(
      wczytajUstawienia(pamiec(JSON.stringify({ tryb: 'wpisz', dlugosc: 'wszystkie', wybraneZajecia: [1, 'x', 3] }))),
    ).toEqual({ tryb: 'wpisz', dlugosc: 'wszystkie', wybraneZajecia: [1, 3] });
  });
});

describe('statystyki', () => {
  it('liczy kategorie, skuteczność i najczęściej mylone', () => {
    const [a, b, c] = PREPARATY;
    let p = pustyPostep();
    for (let i = 0; i < 3; i++) p = zapiszOdpowiedz(p, a.id, true);
    p = zapiszOdpowiedz(p, b.id, false, c.id);
    p = zapiszOdpowiedz(p, b.id, false, c.id);
    p = zapiszOdpowiedz(p, c.id, false, b.id);
    const s = statystyki(p, PREPARATY);
    expect(s).toMatchObject({ opanowane: 1, wNauce: 2, nowe: PREPARATY.length - 3, proby: 6, bledy: 3 });
    expect(s.skutecznosc).toBeCloseTo(0.5);
    const mylone = najczesciejMylone(p, PREPARATY);
    expect(mylone.map((m) => m.preparat.id)).toEqual([b.id, c.id]);
    expect(mylone[0].zCzym.map((x) => x.id)).toEqual([c.id]);
    expect(statystyki(pustyPostep(), PREPARATY).skutecznosc).toBeNull();
  });
});
