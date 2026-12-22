import { describe, expect, it } from 'vitest';
import { TALIE_ROZDZIALOW } from '../dane/fiszki';
import { PREPARATY } from '../dane/preparaty';
import type { Preparat } from '../dane/typy';
import { TALIE_PO_KOLEI, TALIE_TEKSTU } from '../fiszki/talie';
import { klinWKadrze, losujKlin, PROPORCJA_SZKIELKA, wierzcholkiKlina, type Klin } from './geometria';
import {
  barwaTalii,
  DO_TESTOW,
  szkielkoCwiczenia,
  szkielkoNieznane,
  szkielkoPreparatu,
  wzorKarty,
  wzorTalii,
} from './katalog';

const { MATERIALY, ROZDZIALY, CWICZENIA, START } = DO_TESTOW;
const pliki = new Set(PREPARATY.flatMap((p) => p.obrazy.map((o) => o.plik)));
const klin = ([x, y, kat, zasieg]: readonly [number, number, number, number]): Klin => ({ x, y, kat, zasieg });

/** Kontrast względem bieli (WCAG). */
function kontrastNaBieli(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

describe('geometria klina', () => {
  it('ma kąt 30° i sięga do krawędzi sześciokąta', () => {
    const [a, b, c] = wierzcholkiKlina({ x: 0, y: 0, kat: 0, zasieg: 100 });
    expect(a).toEqual([0, 0]);
    expect(b[0]).toBeCloseTo(100);
    expect(Math.atan2(c[1], c[0])).toBeCloseTo(Math.PI / 6);
    expect(Math.hypot(c[0], c[1])).toBeCloseTo(100 * PROPORCJA_SZKIELKA);
  });

  it('losuje ten sam klin dla tego samego klucza, zawsze w kadrze', () => {
    const kadry = [[100, 50, 900, 700]] as const;
    for (let i = 0; i < 200; i++) {
      const k = losujKlin(`k${i}`, kadry, [120, 220]);
      expect(losujKlin(`k${i}`, kadry, [120, 220])).toEqual(k);
      expect(klinWKadrze(k, kadry)).toBe(true);
    }
    expect(losujKlin('a', kadry, [120, 220])).not.toEqual(losujKlin('b', kadry, [120, 220]));
  });
});

describe('katalog wzorów', () => {
  it('używa tylko istniejących zdjęć, każdego u jego preparatu', () => {
    for (const [id, m] of Object.entries(MATERIALY)) {
      expect(m.plik.startsWith(`${id}/`), id).toBe(true);
      expect(pliki.has(m.plik), m.plik).toBe(true);
    }
  });

  it('nie sięga poza miejsca bez nadrukowanych podpisów', () => {
    // Zdjęcie bez napisów jest czyste całe (wszystkie mają co najmniej 1700 × 560 px).
    const bezPodpisow = (id: string) =>
      MATERIALY[id].calyCzysty ? ([[-30, -30, 1830, 1220]] as const) : MATERIALY[id].czyste;
    for (const [id, m] of Object.entries(MATERIALY)) expect(klinWKadrze(klin(m.szkielko), bezPodpisow(id)), id).toBe(true);
    for (const [id, r] of Object.entries(ROZDZIALY)) expect(klinWKadrze(klin(r.klin), bezPodpisow(r.z)), id).toBe(true);
  });

  it('na Start trafiają tylko zdjęcia bez żadnych napisów', () => {
    for (const [id] of START) expect(MATERIALY[id].calyCzysty, id).toBe(true);
  });

  it('każdy rozdział (także jeszcze bez kart), talia i preparat ma swój wzór', () => {
    for (const r of TALIE_ROZDZIALOW) expect(ROZDZIALY[r.id], r.id).toBeDefined();
    const okladki = Object.values(ROZDZIALY).map((r) => `${r.z}/${r.klin.join()}`);
    expect(new Set(okladki).size).toBe(okladki.length);
    for (const c of Object.values(CWICZENIA)) expect(MATERIALY[c.z], c.z).toBeDefined();
    for (const [id] of START) expect(MATERIALY[id], id).toBeDefined();
    for (const t of TALIE_PO_KOLEI) expect(pliki.has(wzorTalii(t).plik)).toBe(true);
    for (const p of PREPARATY) {
      expect(pliki.has(szkielkoPreparatu(p.id).plik)).toBe(true);
      expect(pliki.has(szkielkoNieznane(p).plik)).toBe(true);
    }
  });

  it('nowy preparat, ćwiczenie i rozdział bez wpisu w katalogu niczego nie psują', () => {
    const nowy: Preparat = {
      id: 'nowy',
      nazwa: 'Nowy',
      zajecia: 99,
      grupa: 'x',
      obrazy: [{ plik: 'nowy/1.jpg', zrodlo: 'inne' }],
    };
    expect(szkielkoNieznane(nowy).klin.zasieg).toBeGreaterThan(0);
    expect(szkielkoCwiczenia(99).plik).toBe('');
    const obcy = { ...TALIE_TEKSTU[0], id: 'rozdz-99' };
    expect(pliki.has(wzorTalii(obcy).plik)).toBe(true);
    expect(wzorTalii(obcy)).toEqual(wzorTalii(obcy));
  });

  it('karty jednego rozdziału mają różne wzory z tego samego zdjęcia', () => {
    const t = TALIE_TEKSTU[0];
    const wzory = t.karty.map(wzorKarty);
    expect(new Set(wzory.map((w) => w.plik)).size).toBe(1);
    expect(new Set(wzory.map((w) => JSON.stringify(w.klin))).size).toBe(t.karty.length);
  });

  it('barwniki są czytelne na białej karcie', () => {
    for (const t of TALIE_PO_KOLEI) expect(kontrastNaBieli(barwaTalii(t)), t.id).toBeGreaterThanOrEqual(4.5);
    for (const [id, r] of Object.entries(ROZDZIALY)) expect(kontrastNaBieli(r.barwa), id).toBeGreaterThanOrEqual(4.5);
  });
});
