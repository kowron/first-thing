/**
 * Geometria kalejdoskopu. Wzór powstaje z jednego trójkątnego wycinka zdjęcia („klina”),
 * odbijanego w lustrach ustawionych co 30°. Tu jest sama matematyka, bez rysowania.
 */

export type Punkt = readonly [x: number, y: number];

/** Wycinek zdjęcia, z którego składa się wzór. Współrzędne w pikselach oryginału. */
export type Klin = {
  /** Punkt zdjęcia, w którym schodzą się lustra (środek rozety). */
  x: number;
  y: number;
  /** Obrót tuby w stopniach. */
  kat: number;
  /** Jak daleko od środka sięga klin (do krawędzi sześciokąta). */
  zasieg: number;
};

/** Prostokąt na zdjęciu: lewo, góra, prawo, dół. */
export type Prostokat = readonly [x0: number, y0: number, x1: number, y1: number];

/** Wysokość sześciokąta stojącego na wierzchołku względem jego szerokości. */
export const PROPORCJA_SZKIELKA = 2 / Math.sqrt(3);

const radiany = (stopnie: number) => (stopnie * Math.PI) / 180;

/** Trzy wierzchołki klina na zdjęciu. */
export function wierzcholkiKlina(k: Klin): [Punkt, Punkt, Punkt] {
  const c = Math.cos(radiany(k.kat));
  const s = Math.sin(radiany(k.kat));
  const b = k.zasieg * Math.tan(Math.PI / 6);
  return [
    [k.x, k.y],
    [k.x + k.zasieg * c, k.y + k.zasieg * s],
    [k.x + k.zasieg * c - b * s, k.y + k.zasieg * s + b * c],
  ];
}

export function wProstokacie(p: Punkt, [x0, y0, x1, y1]: Prostokat): boolean {
  return p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1;
}

/** Czy cały klin leży w którymś z podanych prostokątów. */
export function klinWKadrze(k: Klin, kadry: readonly Prostokat[]): boolean {
  const w = wierzcholkiKlina(k);
  return kadry.some((r) => w.every((p) => wProstokacie(p, r)));
}

/** Generator liczb pseudolosowych z ziarna (mulberry32) — ten sam klucz daje zawsze ten sam wzór. */
export function generator(klucz: string): () => number {
  let a = 2166136261;
  for (let i = 0; i < klucz.length; i++) a = Math.imul(a ^ klucz.charCodeAt(i), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Losuje klin mieszczący się w czystych kadrach zdjęcia (bez nadrukowanych podpisów).
 * Losowanie zależy tylko od klucza, więc karta ma swój wzór na stałe.
 */
export function losujKlin(klucz: string, kadry: readonly Prostokat[], zasieg: readonly [od: number, do_: number]): Klin {
  const los = generator(klucz);
  let zapas: Klin | null = null;
  for (let i = 0; i < 400; i++) {
    const [x0, y0, x1, y1] = kadry[Math.floor(los() * kadry.length)];
    const k: Klin = {
      x: Math.round(x0 + los() * (x1 - x0)),
      y: Math.round(y0 + los() * (y1 - y0)),
      kat: Math.round(los() * 360),
      zasieg: Math.round(zasieg[0] + los() * (zasieg[1] - zasieg[0])),
    };
    if (klinWKadrze(k, kadry)) return k;
    zapas ??= {
      x: Math.round((x0 + x1) / 2),
      y: Math.round((y0 + y1) / 2),
      kat: 0,
      zasieg: Math.min(x1 - x0, y1 - y0) / 2.4,
    };
  }
  return zapas!;
}
