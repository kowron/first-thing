import { describe, expect, it } from 'vitest';
import { KOLOKWIA, OPISY_POZIOMOW_TALII, TALIE_ROZDZIALOW, type Kolokwium, type SurowaKarta } from '../dane/fiszki';
import { KARTY } from '../dane/fiszki-karty';
import { tekstHtml } from './html';
import { oznaczKarte, pustyPostepFiszek } from './postep';
import {
  czyAdresNauki,
  kartaNaStart,
  KOLOKWIA_Z_TALIAMI,
  POZOSTALE_ROZDZIALY,
  talia,
  TALIA_KARTY,
  taliaDoNauki,
  taliePodspodem,
  TALIE_PO_KOLEI,
  TALIE_TEKSTU,
  ulozTalie,
  type TaliaTekstu,
} from './talie';

const karta = (klucz: number, rozdzial: number, poziom: number): SurowaKarta => [klucz, rozdzial, 'T', 'P?', 'O', poziom, 0];
const kolokwium = (id: string, talie: string[]): Kolokwium => ({ id, nazwa: id, temat: id, talie });

describe('układ rozdziałów', () => {
  const surowe = [karta(1, 5, 1), karta(2, 5, 11), karta(3, 6, 1), karta(4, 6, 11), karta(5, 15, 1), karta(6, 12, 1)];

  it('rozdział bez kart nigdzie się nie pokazuje, a kolokwium bez kart zostaje puste', () => {
    const u = ulozTalie(surowe, TALIE_ROZDZIALOW, [
      kolokwium('kol-3', ['rozdz-5', 'rozdz-6']),
      kolokwium('kol-4', ['rozdz-7']),
    ]);
    expect(u.kolokwia.map((k) => k.rozdzialy.map((r) => r.id))).toEqual([['rozdz-5', 'rozdz-6'], []]);
    expect(u.pozostale.map((r) => r.id)).toEqual(['rozdz-12', 'rozdz-15']);
  });

  it('przeniesienie rozdziału to dopisanie go do jednego kolokwium', () => {
    const u = ulozTalie(surowe, TALIE_ROZDZIALOW, [kolokwium('kol-3', ['rozdz-5']), kolokwium('kol-9', ['rozdz-12'])]);
    expect(u.kolokwia[1].rozdzialy.map((r) => r.id)).toEqual(['rozdz-12']);
    expect(u.pozostale.map((r) => r.id)).toEqual(['rozdz-6', 'rozdz-15']);
  });

  it('całe kolokwium idzie poziomami przez wszystkie rozdziały, a karty pamiętają swój', () => {
    const u = ulozTalie(surowe, TALIE_ROZDZIALOW, [kolokwium('kol-3', ['rozdz-5', 'rozdz-6'])], {});
    const calosc = u.kolokwia[0].calosc!;
    expect(calosc.karty.map((k) => k.id)).toEqual(['1', '3', '2', '4']);
    expect(calosc.poziomy.map((p) => p.nazwa)).toEqual(['Poziom 1', 'Poziom 2']);
    expect(taliePodspodem(calosc)).toEqual(['rozdz-5', 'rozdz-6']);
  });

  it('poziom ma tytuł i opis z metadanych, a całe kolokwium wymienia tytuły ze swoich rozdziałów', () => {
    const podpisy = {
      'rozdz-5': { 1: { tytul: 'Z czego jest tkanka łączna', opis: 'Komórki i włókna.' }, 11: { tytul: 'Kolagen' } },
      'rozdz-6': { 1: { tytul: 'Tłuszcz żółty i brunatny' }, 11: { tytul: 'Termogeneza' } },
    };
    const u = ulozTalie(surowe, TALIE_ROZDZIALOW, [kolokwium('kol-3', ['rozdz-5', 'rozdz-6'])], podpisy);
    const { rozdzialy, calosc } = u.kolokwia[0];
    expect(rozdzialy[0].poziomy.map((p) => [p.znak, p.nazwa, p.tytul, p.opis])).toEqual([
      ['1', 'Poziom 1', 'Z czego jest tkanka łączna', 'Komórki i włókna.'],
      ['2', 'Poziom 2', 'Kolagen', undefined],
    ]);
    expect(calosc?.poziomy.map((p) => [p.znak, p.tytul])).toEqual([
      ['1', undefined],
      ['2', undefined],
    ]);
    expect(calosc?.poziomy[1].wRozdzialach?.map((r) => r.tytul)).toEqual(['Kolagen', 'Termogeneza']);
    // Wspólny tytuł („Podsumowanie”) albo jedyny rozdział na tym poziomie: tytuł przechodzi na całe kolokwium.
    const wspolne = {
      'rozdz-5': { 1: { tytul: 'Podsumowanie' }, 11: { tytul: 'Kolagen' } },
      'rozdz-6': { 1: { tytul: 'Podsumowanie' } },
    };
    const jeden = [karta(1, 5, 1), karta(2, 5, 11), karta(3, 6, 1)];
    const razem = ulozTalie(jeden, TALIE_ROZDZIALOW, [kolokwium('kol-3', ['rozdz-5', 'rozdz-6'])], wspolne).kolokwia[0]
      .calosc;
    expect(razem?.poziomy.map((p) => [p.tytul, p.wRozdzialach?.length])).toEqual([
      ['Podsumowanie', 2],
      ['Kolagen', 1],
    ]);
    // Bez wpisu w metadanych zostaje sam numer.
    expect(u.pozostale.map((r) => [r.poziomy[0].nazwa, r.poziomy[0].tytul])).toEqual([
      ['Poziom 1', undefined],
      ['Poziom 1', undefined],
    ]);
  });

  it('kolokwium z jednym rozdziałem nie ma osobnej nauki całości', () => {
    expect(ulozTalie(surowe, TALIE_ROZDZIALOW, [kolokwium('kol-3', ['rozdz-5'])]).kolokwia[0].calosc).toBeUndefined();
  });
});

describe('prawdziwe dane', () => {
  it('metadane są spójne: każdy rozdział raz, w kolokwiach tylko znane rozdziały, bez powtórzeń', () => {
    const id = TALIE_ROZDZIALOW.map((r) => r.id);
    expect(new Set(id).size).toBe(id.length);
    for (const r of TALIE_ROZDZIALOW) expect(r.id).toBe(`rozdz-${r.rozdzialy[0]}`);
    const przydzielone = KOLOKWIA.flatMap((k) => k.talie);
    expect(new Set(przydzielone).size).toBe(przydzielone.length);
    for (const x of przydzielone) expect(id).toContain(x);
  });

  it('każda karta jest dokładnie w jednej talii', () => {
    const wTaliach = TALIE_TEKSTU.flatMap((t) => t.karty.map((k) => k.id));
    expect(wTaliach).toHaveLength(KARTY.length);
    expect(new Set(wTaliach).size).toBe(KARTY.length);
    expect(TALIE_PO_KOLEI.every((t) => t.karty.length > 0)).toBe(true);
    for (const t of TALIE_TEKSTU) for (const k of t.karty) expect(TALIA_KARTY.get(k.id)).toBe(t.id);
  });

  it('każdy poziom każdego rozdziału ma tytuł i opis, a w metadanych nie ma podpisów bez kart', () => {
    for (const t of TALIE_TEKSTU.filter((x) => x.rozdzialy.length === 0)) {
      for (const p of t.poziomy) expect(p.tytul && p.opis, `${t.id}, kod ${p.kod}`).toBeTruthy();
      expect(Object.keys(OPISY_POZIOMOW_TALII[t.id]).map(Number), t.id).toEqual(t.poziomy.map((p) => p.kod));
    }
  });

  it('pozostałe rozdziały idą według numerów', () => {
    const nr = POZOSTALE_ROZDZIALY.map((t) => t.karty[0].rozdzial);
    expect(nr).toEqual([...nr].sort((a, b) => a - b));
  });

  it('stary adres cytologii prowadzi do tych samych kart: do całego Kolokwium 1', () => {
    const stara = talia('rozdz-2-3') as TaliaTekstu;
    expect(new Set(stara.karty.map((k) => k.rozdzial))).toEqual(new Set([2, 3]));
    expect(stara.poziomy.some((p) => p.kod === 1)).toBe(true);
    expect(taliaDoNauki({ wersja: 1, talie: {}, ostatniaTalia: 'rozdz-2-3' })).toBe(stara);
  });

  it('adres kolokwium działa także wtedy, gdy ma ono jeden rozdział', () => {
    for (const { kolokwium: k, calosc, rozdzialy } of KOLOKWIA_Z_TALIAMI) {
      if (rozdzialy.length > 0) expect(talia(k.id)).toBe(calosc ?? rozdzialy[0]);
    }
  });

  it('„Ucz się dalej” wraca do ostatniej talii, a po jej skończeniu do pierwszej niepełnej', () => {
    const [pierwsza, druga] = TALIE_TEKSTU;
    let p = oznaczKarte(pustyPostepFiszek(), druga.karty[0], true);
    expect(taliaDoNauki(p)).toBe(druga);
    for (const k of druga.karty) p = oznaczKarte(p, k, true);
    expect(taliaDoNauki(p)).toBe(pierwsza);
    expect(taliaDoNauki({ ...p, ostatniaTalia: 'nie-ma-takiej' })).toBe(pierwsza);
  });

  it('na Start idzie krótka karta z każdej talii, także gdy do nauki zostały same długie', () => {
    const dlugosc = (html: string) => tekstHtml(html).length;
    for (const t of TALIE_PO_KOLEI) {
      const k = kartaNaStart(pustyPostepFiszek(), t);
      expect(k && t.karty.includes(k as never), t.id).toBe(true);
      if (k?.rodzaj === 'tekst') expect(dlugosc(k.tyl), t.id).toBeLessThanOrEqual(90);
    }
    const t = talia('rozdz-23') as TaliaTekstu;
    const dlugie = t.karty.filter((k) => dlugosc(k.tyl) > 90);
    const umiane = t.karty.filter((k) => !dlugie.includes(k));
    const p = umiane.reduce((stan, k) => oznaczKarte(stan, k, true), pustyPostepFiszek());
    expect(umiane).toContain(kartaNaStart(p, t));
  });

  it('tryb skupienia tylko w nauce', () => {
    expect(czyAdresNauki('/fiszki/rozdz-14/nauka')).toBe(true);
    expect(czyAdresNauki('/fiszki/kol-1/nauka')).toBe(true);
    expect(czyAdresNauki('/fiszki/preparaty-3')).toBe(true);
    expect(czyAdresNauki('/fiszki/rozdz-14')).toBe(false);
    expect(czyAdresNauki('/fiszki/nie-ma')).toBe(false);
    expect(czyAdresNauki('/fiszki')).toBe(false);
  });
});
