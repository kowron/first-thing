import { describe, expect, it } from 'vitest';
import {
  KLUCZ_FISZEK,
  ileUmiem,
  kartyDoPowtorki,
  kolejkaNauki,
  oznaczKarte,
  pustyPostepFiszek,
  umianeKarty,
  wczytajPostepFiszek,
  wyzerujTalie,
  zapiszPostepFiszek,
} from './postep';

const pamiec = (wartosc: string | null) => ({ getItem: () => wartosc });
const KARTY = ['a', 'b', 'c', 'd'];

describe('oznaczanie kart', () => {
  it('„umiem” dodaje kartę raz, „jeszcze nie” ją usuwa', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, 't1', 'a', true, 10);
    p = oznaczKarte(p, 't1', 'a', true, 11);
    p = oznaczKarte(p, 't1', 'b', true, 12);
    expect(p.talie.t1).toEqual({ umiem: ['a', 'b'], ostatnio: 12 });
    p = oznaczKarte(p, 't1', 'a', false, 13);
    expect(p.talie.t1).toEqual({ umiem: ['b'], nie: ['a'], ostatnio: 13 });
    expect(p.ostatniaTalia).toBe('t1');
  });

  it('„jeszcze nie” trafia do powtórki, „umiem” ją z niej zdejmuje', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, 't1', 'a', false);
    p = oznaczKarte(p, 't1', 'c', false);
    p = oznaczKarte(p, 't1', 'a', false);
    expect(kartyDoPowtorki(p, 't1', KARTY)).toEqual(['a', 'c']);
    p = oznaczKarte(p, 't1', 'a', true);
    expect(kartyDoPowtorki(p, 't1', KARTY)).toEqual(['c']);
    p = oznaczKarte(p, 't1', 'c', true);
    expect(p.talie.t1.nie).toBeUndefined();
  });

  it('powtórka pomija karty usunięte z talii', () => {
    let p = pustyPostepFiszek();
    for (const id of ['b', 'usunieta']) p = oznaczKarte(p, 't1', id, false);
    expect(kartyDoPowtorki(p, 't1', KARTY)).toEqual(['b']);
    expect(kartyDoPowtorki(p, 'nieznana', KARTY)).toEqual([]);
  });

  it('nie zmienia poprzedniego obiektu i nie miesza talii', () => {
    const przed = pustyPostepFiszek();
    const po = oznaczKarte(przed, 't1', 'a', true);
    const inna = oznaczKarte(po, 't2', 'a', true);
    expect(przed.talie).toEqual({});
    expect(po.talie.t2).toBeUndefined();
    expect(inna.talie.t1.umiem).toEqual(['a']);
    expect(inna.talie.t2.umiem).toEqual(['a']);
    expect(inna.ostatniaTalia).toBe('t2');
  });

  it('liczy tylko karty, które są jeszcze w talii', () => {
    let p = pustyPostepFiszek();
    for (const id of ['a', 'c', 'usunieta']) p = oznaczKarte(p, 't1', id, true);
    expect(umianeKarty(p, 't1', KARTY)).toEqual(['a', 'c']);
    expect(ileUmiem(p, 't1', KARTY)).toBe(2);
    expect(ileUmiem(p, 'nieznana', KARTY)).toBe(0);
  });
});

describe('kolejka nauki', () => {
  it('zawiera karty, których jeszcze nie umiesz, w kolejności talii', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, 't1', 'b', true);
    p = oznaczKarte(p, 't1', 'd', true);
    expect(kolejkaNauki(p, 't1', KARTY)).toEqual(['a', 'c']);
  });

  it('gdy umiesz wszystko, zwraca całą talię do powtórki', () => {
    let p = pustyPostepFiszek();
    for (const id of KARTY) p = oznaczKarte(p, 't1', id, true);
    expect(kolejkaNauki(p, 't1', KARTY)).toEqual(KARTY);
  });

  it('pusta talia daje pustą kolejkę', () => {
    expect(kolejkaNauki(pustyPostepFiszek(), 't1', [])).toEqual([]);
  });
});

describe('zerowanie talii', () => {
  it('usuwa postęp tylko jednej talii', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, 't1', 'a', true);
    p = oznaczKarte(p, 't2', 'b', true);
    const po = wyzerujTalie(p, 't2');
    expect(po.talie.t2).toBeUndefined();
    expect(po.talie.t1.umiem).toEqual(['a']);
    expect(po.ostatniaTalia).toBeUndefined();
    expect(p.talie.t2.umiem).toEqual(['b']);
  });
});

describe('odczyt i zapis', () => {
  it('zwraca pusty postęp przy braku danych lub pamięci', () => {
    expect(wczytajPostepFiszek(pamiec(null))).toEqual(pustyPostepFiszek());
    expect(wczytajPostepFiszek(undefined)).toEqual(pustyPostepFiszek());
  });

  it('nie wywraca się na uszkodzonych danych ani wyjątku pamięci', () => {
    for (const zle of ['{nie json', '42', 'null', '[]', '"tekst"']) {
      expect(wczytajPostepFiszek(pamiec(zle))).toEqual(pustyPostepFiszek());
    }
    const rzuca = {
      getItem: () => {
        throw new Error('SecurityError');
      },
    };
    expect(wczytajPostepFiszek(rzuca)).toEqual(pustyPostepFiszek());
  });

  it('naprawia błędne pola i pomija śmieci', () => {
    const dane = {
      ostatniaTalia: 5,
      talie: {
        t1: { umiem: ['a', 'a', 3, '', null, 'b'], ostatnio: -1 },
        t2: 'śmieć',
        t3: [1, 2],
        t4: { umiem: 'a', ostatnio: 20 },
        t5: { umiem: ['a'], nie: ['a', 'b', 'b', 7, ''] },
      },
    };
    const p = wczytajPostepFiszek(pamiec(JSON.stringify(dane)));
    expect(p).toEqual({
      wersja: 1,
      talie: { t1: { umiem: ['a', 'b'] }, t4: { umiem: [], ostatnio: 20 }, t5: { umiem: ['a'], nie: ['b'] } },
    });
  });

  it('odczytuje to, co zapisano', () => {
    let zapisane = '';
    let p = oznaczKarte(pustyPostepFiszek(), 'preparaty-3', 'grasica/1.jpg', true, 123);
    p = oznaczKarte(p, 'preparaty-3', 'grasica/2.jpg', false, 124);
    expect(p.talie['preparaty-3'].nie).toEqual(['grasica/2.jpg']);
    const ok = zapiszPostepFiszek(
      {
        setItem: (k, v) => {
          expect(k).toBe(KLUCZ_FISZEK);
          zapisane = v;
        },
      },
      p,
    );
    expect(ok).toBe(true);
    expect(wczytajPostepFiszek(pamiec(zapisane))).toEqual(p);
  });

  it('zapis nie rzuca, gdy pamięć jest pełna', () => {
    const pelna = {
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    expect(zapiszPostepFiszek(pelna, pustyPostepFiszek())).toBe(false);
  });
});
