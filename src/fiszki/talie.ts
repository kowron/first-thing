import {
  KOD_BEZ_POZIOMU,
  KOD_PODSUMOWANIA,
  KOLOKWIA,
  OPISY_POZIOMOW,
  OPISY_POZIOMOW_TALII,
  TALIE_ROZDZIALOW,
  type Kolokwium,
  type TaliaRozdzialu,
} from '../dane/fiszki';
import { KARTY } from '../dane/fiszki-karty';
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

/** Karta z pytaniem (Junqueira). Pytanie i odpowiedź mogą mieć prosty HTML (zob. html.ts). */
export type KartaTekst = {
  rodzaj: 'tekst';
  /** Klucz karty z pliku źródłowego jako tekst — po nim zapisuje się postęp. */
  id: string;
  przod: string;
  tyl: string;
  temat: string;
  rozdzial: number;
  /** Kod poziomu z danych (1 = podsumowanie, 0 = bez poziomu). */
  poziom: number;
  kliniczna: boolean;
};

export type Karta = KartaZdjecie | KartaTekst;

export type Poziom = {
  kod: number;
  /** „Podsumowanie”, „Poziom 2”, „Bez poziomu”. */
  nazwa: string;
  /** Krótki znak na liście: „P” albo numer poziomu. */
  znak: string;
  szansa?: string;
  opis?: string;
  karty: KartaTekst[];
};

export type TaliaZdjec = {
  rodzaj: 'zdjecia';
  id: string;
  tytul: string;
  zajecia: number;
  karty: KartaZdjecie[];
};

export type TaliaTekstu = {
  rodzaj: 'tekst';
  id: string;
  tytul: string;
  /** „Rozdz. 12”. */
  etykieta: string;
  kolokwium: Kolokwium;
  /** Karty w kolejności nauki: poziom po poziomie, w poziomie jak w pliku. */
  karty: KartaTekst[];
  /** Pusta lista, gdy rozdział nie ma poziomów. */
  poziomy: Poziom[];
};

export type Talia = TaliaZdjec | TaliaTekstu;

export const PREFIKS_TALII_ZDJEC = 'preparaty-';

/** Talia ze zdjęć: jedna karta na każde zdjęcie preparatów z danego ćwiczenia. */
function taliaZdjec(nr: number): TaliaZdjec {
  const karty: KartaZdjecie[] = PREPARATY.filter((p) => p.zajecia === nr).flatMap((p) =>
    p.obrazy.map((o, i) => ({ rodzaj: 'zdjecie' as const, id: o.plik, preparatId: p.id, obrazIndex: i })),
  );
  return { id: `${PREFIKS_TALII_ZDJEC}${nr}`, tytul: 'Preparaty', zajecia: nr, rodzaj: 'zdjecia', karty };
}

/** Kolejność kodów: podsumowanie, potem poziomy rosnąco, na końcu karty bez poziomu. */
function rangaKodu(kod: number): number {
  if (kod === KOD_PODSUMOWANIA) return -1;
  if (kod === KOD_BEZ_POZIOMU) return Number.MAX_SAFE_INTEGER;
  return kod;
}

function taliaTekstu(meta: TaliaRozdzialu, kolokwium: Kolokwium): TaliaTekstu {
  const wszystkie: KartaTekst[] = KARTY.filter((k) => meta.rozdzialy.includes(k[1])).map(
    ([klucz, rozdzial, temat, przod, tyl, poziom, kliniczna]) => ({
      rodzaj: 'tekst',
      id: String(klucz),
      przod,
      tyl,
      temat,
      rozdzial,
      poziom,
      kliniczna: kliniczna === 1,
    }),
  );
  const kody = [...new Set(wszystkie.map((k) => k.poziom))].sort((a, b) => rangaKodu(a) - rangaKodu(b));
  // Rozdział, w którym żadna karta nie ma poziomu, nie ma też listy poziomów.
  const bezPoziomow = kody.length === 1 && kody[0] === KOD_BEZ_POZIOMU;
  let numer = 0;
  const poziomy: Poziom[] = bezPoziomow
    ? []
    : kody.map((kod) => {
        const opis = { ...OPISY_POZIOMOW[kod], ...OPISY_POZIOMOW_TALII[meta.id]?.[kod] };
        const karty = wszystkie.filter((k) => k.poziom === kod);
        if (kod === KOD_PODSUMOWANIA) return { kod, nazwa: 'Podsumowanie', znak: 'P', opis: opis.opis, karty };
        if (kod === KOD_BEZ_POZIOMU) return { kod, nazwa: 'Bez poziomu', znak: '·', karty };
        numer += 1;
        return { kod, nazwa: `Poziom ${numer}`, znak: String(numer), szansa: opis.szansa, opis: opis.opis, karty };
      });
  const karty = bezPoziomow ? wszystkie : poziomy.flatMap((p) => p.karty);
  return { rodzaj: 'tekst', id: meta.id, tytul: meta.tytul, etykieta: meta.etykieta, kolokwium, karty, poziomy };
}

const META_PO_ID = new Map(TALIE_ROZDZIALOW.map((t) => [t.id, t]));

export const TALIE_ZDJEC: TaliaZdjec[] = ZAJECIA.map((z) => taliaZdjec(z.nr)).filter((t) => t.karty.length > 0);

/** Kolokwia z gotowymi taliami, w kolejności z metadanych. */
export const KOLOKWIA_Z_TALIAMI: { kolokwium: Kolokwium; talie: TaliaTekstu[] }[] = KOLOKWIA.map((kolokwium) => ({
  kolokwium,
  talie: kolokwium.talie.flatMap((id) => {
    const meta = META_PO_ID.get(id);
    return meta ? [taliaTekstu(meta, kolokwium)] : [];
  }),
}));

export const TALIE_TEKSTU: TaliaTekstu[] = KOLOKWIA_Z_TALIAMI.flatMap((k) => k.talie);
export const WSZYSTKIE_TALIE: Talia[] = [...TALIE_ZDJEC, ...TALIE_TEKSTU];

const PO_ID = new Map<string, Talia>(WSZYSTKIE_TALIE.map((t) => [t.id, t]));

export function talia(id: string): Talia | undefined {
  return PO_ID.get(id);
}

export function idsKart(t: Talia | { karty: readonly { id: string }[] }): string[] {
  return t.karty.map((k) => k.id);
}

export function taliaZdjecZajec(nr: number): TaliaZdjec | undefined {
  const t = PO_ID.get(`${PREFIKS_TALII_ZDJEC}${nr}`);
  return t?.rodzaj === 'zdjecia' ? t : undefined;
}

/** Talie w kolejności: zdjęcia według ćwiczeń, potem pytania według kolokwiów. */
export const TALIE_PO_KOLEI: Talia[] = WSZYSTKIE_TALIE;

/**
 * Talia do „Ucz się dalej”: ostatnio używana, jeśli zostały w niej karty do nauki;
 * inaczej pierwsza (w kolejności) z kartami do nauki; inaczej pierwsza w ogóle.
 */
export function taliaDoNauki(p: PostepFiszek): Talia | undefined {
  const niepelna = (t: Talia) => t.karty.length > 0 && ileUmiem(p, t.id, idsKart(t)) < t.karty.length;
  const ostatnia = p.ostatniaTalia ? talia(p.ostatniaTalia) : undefined;
  if (ostatnia && niepelna(ostatnia)) return ostatnia;
  return TALIE_PO_KOLEI.find(niepelna) ?? TALIE_PO_KOLEI.find((t) => t.karty.length > 0);
}

// --- Sesja z talii z pytaniami --------------------------------------------

export type WyborKart = {
  /** Kod poziomu; brak = cały rozdział. */
  poziom?: number;
  /** Tylko karty kliniczne. */
  kliniczne?: boolean;
};

export function kartyWyboru(t: TaliaTekstu, w: WyborKart): KartaTekst[] {
  const z = w.poziom === undefined ? t.karty : (t.poziomy.find((p) => p.kod === w.poziom)?.karty ?? []);
  return w.kliniczne ? z.filter((k) => k.kliniczna) : z;
}

export function poziomTalii(t: TaliaTekstu, kod: number | undefined): Poziom | undefined {
  return kod === undefined ? undefined : t.poziomy.find((p) => p.kod === kod);
}

/** Adres nauki z talii z pytaniami. */
export function adresNauki(t: TaliaTekstu, w: WyborKart & { powtorka?: boolean }): string {
  const q = new URLSearchParams();
  if (w.poziom !== undefined) q.set('poziom', String(w.poziom));
  if (w.kliniczne) q.set('kliniczne', '1');
  if (w.powtorka) q.set('tryb', 'powtorka');
  const s = q.toString();
  return `/fiszki/${t.id}/nauka${s ? `?${s}` : ''}`;
}

/**
 * Czy adres to nauka (tryb skupienia, bez nawigacji). Widok rozdziału (/fiszki/rozdz-12)
 * jest zwykłą stroną z nawigacją; nauka talii zdjęć (/fiszki/preparaty-3) i rozdziału
 * (/fiszki/rozdz-12/nauka) — skupieniem.
 */
export function czyAdresNauki(sciezka: string): boolean {
  const m = /^\/fiszki\/([^/]+)(\/nauka)?\/?$/.exec(sciezka);
  if (!m) return false;
  return m[2] !== undefined || talia(decodeURIComponent(m[1]))?.rodzaj !== 'tekst';
}
