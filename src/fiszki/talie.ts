import { TALIE_FISZEK, type TaliaFiszek } from '../dane/fiszki';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { ileUmiem, type PostepFiszek } from './postep';

/** Karta ze zdjęciem preparatu: zdjęcie z przodu, nazwa i narząd z tyłu. */
export type KartaZdjecie = {
  rodzaj: 'zdjecie';
  id: string;
  preparatId: string;
  obrazIndex: number;
};

/** Karta tekstowa z pliku dane/fiszki.ts. */
export type KartaTekst = {
  rodzaj: 'tekst';
  id: string;
  przod: string;
  tyl: string;
  /** Ścieżka względem public/preparaty/. */
  obraz?: string;
  zajecia: number;
};

export type Karta = KartaZdjecie | KartaTekst;

export type Talia = {
  id: string;
  tytul: string;
  zajecia: number;
  rodzaj: 'zdjecia' | 'tekst';
  karty: Karta[];
};

export const PREFIKS_TALII_ZDJEC = 'preparaty-';

/** Talia ze zdjęć: jedna karta na każde zdjęcie preparatów z danego ćwiczenia. */
function taliaZdjec(nr: number): Talia {
  const karty: KartaZdjecie[] = PREPARATY.filter((p) => p.zajecia === nr).flatMap((p) =>
    p.obrazy.map((o, i) => ({ rodzaj: 'zdjecie' as const, id: o.plik, preparatId: p.id, obrazIndex: i })),
  );
  return { id: `${PREFIKS_TALII_ZDJEC}${nr}`, tytul: 'Preparaty', zajecia: nr, rodzaj: 'zdjecia', karty };
}

/** Krótki, stały skrót tekstu (djb2) — identyfikator karty niezależny od kolejności w talii. */
function skrot(tekst: string): string {
  let h = 5381;
  for (let i = 0; i < tekst.length; i++) h = ((h << 5) + h + tekst.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function taliaTekstu(t: TaliaFiszek): Talia {
  const uzyte = new Map<string, number>();
  const karty: KartaTekst[] = t.karty.map((k) => {
    const baza = skrot(k.przod.trim());
    const n = uzyte.get(baza) ?? 0;
    uzyte.set(baza, n + 1);
    return {
      rodzaj: 'tekst',
      id: n === 0 ? baza : `${baza}-${n}`,
      przod: k.przod,
      tyl: k.tyl,
      obraz: k.obraz,
      zajecia: k.zajecia,
    };
  });
  return { id: t.id, tytul: t.tytul, zajecia: t.zajecia, rodzaj: 'tekst', karty };
}

export const TALIE_ZDJEC: Talia[] = ZAJECIA.map((z) => taliaZdjec(z.nr)).filter((t) => t.karty.length > 0);
export const TALIE_TEKSTU: Talia[] = TALIE_FISZEK.map(taliaTekstu);
export const WSZYSTKIE_TALIE: Talia[] = [...TALIE_ZDJEC, ...TALIE_TEKSTU];

const PO_ID = new Map(WSZYSTKIE_TALIE.map((t) => [t.id, t]));

export function talia(id: string): Talia | undefined {
  return PO_ID.get(id);
}

export function idsKart(t: Talia): string[] {
  return t.karty.map((k) => k.id);
}

/** Talie tekstowe przypisane do danego ćwiczenia. */
export function talieTekstuZajec(nr: number): Talia[] {
  return TALIE_TEKSTU.filter((t) => t.zajecia === nr);
}

export function taliaZdjecZajec(nr: number): Talia | undefined {
  return PO_ID.get(`${PREFIKS_TALII_ZDJEC}${nr}`);
}

/** Talie w kolejności ćwiczeń: przy każdym ćwiczeniu najpierw zdjęcia, potem pytania. */
export const TALIE_PO_KOLEI: Talia[] = [...WSZYSTKIE_TALIE].sort(
  (a, b) => a.zajecia - b.zajecia || (a.rodzaj === b.rodzaj ? 0 : a.rodzaj === 'zdjecia' ? -1 : 1),
);

/**
 * Talia do „Ucz się dalej”: ostatnio używana, jeśli zostały w niej karty do nauki;
 * inaczej pierwsza (w kolejności ćwiczeń) z kartami do nauki; inaczej pierwsza w ogóle.
 */
export function taliaDoNauki(p: PostepFiszek): Talia | undefined {
  const niepelna = (t: Talia) => t.karty.length > 0 && ileUmiem(p, t.id, idsKart(t)) < t.karty.length;
  const ostatnia = p.ostatniaTalia ? talia(p.ostatniaTalia) : undefined;
  if (ostatnia && niepelna(ostatnia)) return ostatnia;
  return TALIE_PO_KOLEI.find(niepelna) ?? TALIE_PO_KOLEI.find((t) => t.karty.length > 0);
}
