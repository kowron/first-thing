import { describe, expect, it } from 'vitest';
import { TALIE_ROZDZIALOW, type SurowaKarta } from '../dane/fiszki';
import { adresDalej, adresPowtorki, bilans, czesciTalii, doPowrotu, ileDniTemu, opisDni, ostatniaNauka, poziomTeraz } from './bilans';
import { oznaczKarte, pustyPostepFiszek, type PostepFiszek } from './postep';
import { TALIE_ZDJEC, ulozTalie } from './talie';

const karta = (klucz: number, rozdzial: number, poziom: number, temat = 'T'): SurowaKarta => [klucz, rozdzial, temat, 'P?', 'O', poziom, 0];
const u = ulozTalie(
  [karta(1, 5, 1), karta(2, 5, 1), karta(3, 5, 2, 'Kolagen'), karta(4, 5, 2, 'Podsumowanie · kolagen'), karta(5, 6, 1), karta(6, 6, 2)],
  TALIE_ROZDZIALOW,
  [{ id: 'kol-3', nazwa: 'Kolokwium 3', temat: 'T', talie: ['rozdz-5', 'rozdz-6'] }],
  {},
);
const { rozdzialy, calosc } = u.kolokwia[0];
const [r5, r6] = rozdzialy;
const TERAZ = new Date(2026, 4, 20, 12).getTime();
const DZIEN = 86_400_000;

function nauka(umiem: number[], nie: number[] = [], kiedy = TERAZ): PostepFiszek {
  let p = pustyPostepFiszek();
  for (const [lista, tak] of [[umiem, true], [nie, false]] as const) {
    for (const id of lista) p = oznaczKarte(p, { id: String(id), taliaId: id < 5 ? 'rozdz-5' : 'rozdz-6' }, tak, undefined, kiedy);
  }
  return p;
}

describe('bilans talii', () => {
  it('karty „jeszcze nie” liczą się do tego, co zostało', () => {
    expect(bilans(nauka([1], [2]), r5.karty)).toEqual({ umiem: 1, nie: 1, zostalo: 3, wszystkie: 4 });
  });

  it('pasek dzieli rozdział na poziomy, a talię zdjęć zostawia w całości', () => {
    expect(czesciTalii(r5).map((c) => c.length)).toEqual([2, 2]);
    expect(czesciTalii(TALIE_ZDJEC[0])).toEqual([TALIE_ZDJEC[0].karty]);
  });
});

describe('gdzie jestem', () => {
  it('to pierwszy poziom, w którym coś zostało, także gdy dalszy jest już zaczęty', () => {
    expect(poziomTeraz(nauka([1, 3]), r5)).toMatchObject({ nr: 1, ile: 2, zostalo: 1 });
    expect(poziomTeraz(nauka([1, 2, 3]), r5)).toMatchObject({ nr: 2, zostalo: 1 });
    expect(poziomTeraz(nauka([1, 2, 3, 4]), r5)).toBeUndefined();
  });

  it('w kolokwium poziom liczy karty ze wszystkich rozdziałów', () => {
    expect(poziomTeraz(nauka([1, 2]), calosc!)).toMatchObject({ nr: 1, zostalo: 1 });
  });

  it('adres prowadzi do obecnego poziomu, a w umianej talii do przeglądu całości', () => {
    expect(adresDalej(nauka([1, 2]), r5)).toBe('/fiszki/rozdz-5/nauka?poziom=2');
    expect(adresDalej(nauka([1, 2, 3, 4]), r5)).toBe('/fiszki/rozdz-5/nauka');
    expect(adresPowtorki(r5)).toBe('/fiszki/rozdz-5/nauka?tryb=powtorka');
    expect(adresPowtorki(TALIE_ZDJEC[0])).toBe(`/fiszki/${TALIE_ZDJEC[0].id}`);
  });
});

describe('do czego wrócić', () => {
  it('najpierw karty „jeszcze nie” z tematami, potem talie dawno nieruszane', () => {
    const p = nauka([5], [3, 4], TERAZ - 8 * DZIEN);
    const w = doPowrotu(p, rozdzialy, TERAZ);
    expect(w.map((x) => [x.talia.id, x.powod, x.nie, x.dni])).toEqual([
      ['rozdz-5', 'nie', 2, 8],
      ['rozdz-6', 'dawno', 0, 8],
    ]);
    expect(w[0].tematy).toEqual(['kolagen']);
  });

  it('świeża talia bez pomyłek i niezaczęta nie zawracają głowy', () => {
    expect(doPowrotu(nauka([1], [], TERAZ - 2 * DZIEN), [r5, r6], TERAZ)).toEqual([]);
  });

  it('dni liczą się po kalendarzu, a kolokwium pamięta najświeższy rozdział', () => {
    expect(ileDniTemu(new Date(2026, 4, 19, 23, 50).getTime(), TERAZ)).toBe(1);
    expect(['dzisiaj', 'wczoraj', '12\u00a0dni temu']).toEqual([0, 1, 12].map(opisDni));
    const p = oznaczKarte(nauka([1], [], TERAZ - 5 * DZIEN), { id: '5', taliaId: 'rozdz-6' }, true, undefined, TERAZ);
    expect(ostatniaNauka(p, calosc!)).toBe(TERAZ);
    expect(ostatniaNauka(pustyPostepFiszek(), r5)).toBeUndefined();
  });
});
