import { describe, expect, it } from 'vitest';
import {
  czyZaczeta,
  KLUCZ_FISZEK,
  ileUmiem,
  kartyDoPowtorki,
  kolejkaNauki,
  oznaczKarte,
  pustyPostepFiszek,
  umianeKarty,
  uporzadkujPostep,
  wczytajPostepFiszek,
  wyzerujTalie,
  zapiszPostepFiszek,
  type PostepFiszek,
} from './postep';

const pamiec = (wartosc: string | null) => ({ getItem: () => wartosc });
const k = (id: string, taliaId = 't1') => ({ id, taliaId });
const KARTY = [k('a'), k('b'), k('c'), k('d')];
const ids = (karty: { id: string }[]) => karty.map((x) => x.id);

describe('oznaczanie kart', () => {
  it('„umiem” dodaje kartę raz, „jeszcze nie” ją usuwa', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, k('a'), true, undefined, 10);
    p = oznaczKarte(p, k('a'), true, undefined, 11);
    p = oznaczKarte(p, k('b'), true, undefined, 12);
    expect(p.talie.t1).toEqual({ umiem: ['a', 'b'], ostatnio: 12 });
    p = oznaczKarte(p, k('a'), false, undefined, 13);
    expect(p.talie.t1).toEqual({ umiem: ['b'], nie: ['a'], ostatnio: 13 });
    expect(p.ostatniaTalia).toBe('t1');
  });

  it('„jeszcze nie” trafia do powtórki, „umiem” ją z niej zdejmuje', () => {
    let p = pustyPostepFiszek();
    for (const id of ['a', 'c', 'a']) p = oznaczKarte(p, k(id), false);
    expect(ids(kartyDoPowtorki(p, KARTY))).toEqual(['a', 'c']);
    p = oznaczKarte(p, k('a'), true);
    expect(ids(kartyDoPowtorki(p, KARTY))).toEqual(['c']);
    p = oznaczKarte(p, k('c'), true);
    expect(p.talie.t1.nie).toBeUndefined();
  });

  it('nie zmienia poprzedniego obiektu i nie miesza talii', () => {
    const przed = pustyPostepFiszek();
    const po = oznaczKarte(przed, k('a'), true);
    const inna = oznaczKarte(po, k('a', 't2'), true);
    expect(przed.talie).toEqual({});
    expect(po.talie.t2).toBeUndefined();
    expect(inna.talie.t1.umiem).toEqual(['a']);
    expect(inna.talie.t2.umiem).toEqual(['a']);
    expect(inna.ostatniaTalia).toBe('t2');
  });

  it('w nauce całego kolokwium karta zapisuje się w swoim rozdziale, a „Ucz się dalej” pamięta kolokwium', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, k('a', 'rozdz-5'), true, 'kol-3');
    p = oznaczKarte(p, k('x', 'rozdz-6'), false, 'kol-3');
    expect(p.talie['rozdz-5'].umiem).toEqual(['a']);
    expect(p.talie['rozdz-6'].nie).toEqual(['x']);
    expect(p.talie['kol-3']).toBeUndefined();
    expect(p.ostatniaTalia).toBe('kol-3');
  });

  it('liczy tylko podane karty, także z kilku talii naraz', () => {
    let p = pustyPostepFiszek();
    for (const id of ['a', 'c', 'usunieta']) p = oznaczKarte(p, k(id), true);
    p = oznaczKarte(p, k('x', 't2'), true);
    expect(ids(umianeKarty(p, KARTY))).toEqual(['a', 'c']);
    expect(ileUmiem(p, [...KARTY, k('x', 't2'), k('y', 't2')])).toBe(3);
    expect(ileUmiem(p, [k('a', 'nieznana')])).toBe(0);
    expect(czyZaczeta(p, [k('y', 't2')])).toBe(true);
    expect(czyZaczeta(p, [k('a', 'nieznana')])).toBe(false);
  });
});

describe('kolejka nauki', () => {
  it('zawiera karty, których jeszcze nie umiesz, w kolejności listy', () => {
    let p = pustyPostepFiszek();
    p = oznaczKarte(p, k('b'), true);
    p = oznaczKarte(p, k('d'), true);
    expect(ids(kolejkaNauki(p, KARTY))).toEqual(['a', 'c']);
  });

  it('gdy umiesz wszystko, zwraca całą listę do powtórki', () => {
    let p = pustyPostepFiszek();
    for (const x of KARTY) p = oznaczKarte(p, x, true);
    expect(kolejkaNauki(p, KARTY)).toEqual(KARTY);
  });

  it('pusta talia daje pustą kolejkę', () => {
    expect(kolejkaNauki(pustyPostepFiszek(), [])).toEqual([]);
  });
});

describe('zerowanie', () => {
  it('usuwa postęp tylko podanych talii', () => {
    let p = pustyPostepFiszek();
    for (const t of ['t1', 't2', 't3']) p = oznaczKarte(p, k('a', t), true, 'kol-1');
    const po = wyzerujTalie(p, ['kol-1', 't1', 't2']);
    expect(Object.keys(po.talie)).toEqual(['t3']);
    expect(po.ostatniaTalia).toBeUndefined();
    expect(Object.keys(p.talie)).toHaveLength(3);
  });
});

describe('zmiana podziału na talie', () => {
  const gdzie = (id: string) => ({ a: 'rozdz-2', b: 'rozdz-2', c: 'rozdz-3', d: 'rozdz-3' })[id];

  it('karty zabierają zaznaczenia do swoich nowych talii', () => {
    const stary: PostepFiszek = {
      wersja: 1,
      ostatniaTalia: 'rozdz-2-3',
      talie: { 'rozdz-2-3': { umiem: ['c', 'a'], nie: ['d'], ostatnio: 7 }, 'rozdz-4': { umiem: ['z'], ostatnio: 5 } },
    };
    expect(uporzadkujPostep(stary, gdzie)).toEqual({
      wersja: 1,
      ostatniaTalia: 'rozdz-2-3',
      talie: {
        'rozdz-2': { umiem: ['a'], ostatnio: 7 },
        'rozdz-3': { umiem: ['c'], nie: ['d'], ostatnio: 7 },
        'rozdz-4': { umiem: ['z'], ostatnio: 5 },
      },
    });
  });

  it('gdy ta sama karta jest w dwóch miejscach, liczy się późniejsze zaznaczenie', () => {
    const p: PostepFiszek = {
      wersja: 1,
      talie: { 'rozdz-2': { umiem: [], nie: ['a'], ostatnio: 9 }, 'rozdz-2-3': { umiem: ['a', 'b'], ostatnio: 3 } },
    };
    expect(uporzadkujPostep(p, gdzie).talie).toEqual({ 'rozdz-2': { umiem: ['b'], nie: ['a'], ostatnio: 9 } });
  });

  it('nieznane karty zostają na miejscu, a uporządkowany postęp się nie zmienia', () => {
    const p: PostepFiszek = { wersja: 1, talie: { 'rozdz-2-3': { umiem: ['a', 'dawna'] } } };
    const po = uporzadkujPostep(p, gdzie);
    expect(po.talie).toEqual({ 'rozdz-2': { umiem: ['a'] }, 'rozdz-2-3': { umiem: ['dawna'] } });
    expect(uporzadkujPostep(po, gdzie)).toBe(po);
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
    let p = oznaczKarte(pustyPostepFiszek(), k('grasica/1.jpg', 'preparaty-3'), true, undefined, 123);
    p = oznaczKarte(p, k('grasica/2.jpg', 'preparaty-3'), false, undefined, 124);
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
