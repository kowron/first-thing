import {
  DAWNE_TALIE,
  KOD_BEZ_POZIOMU,
  KOLOKWIA,
  OPISY_POZIOMOW_TALII,
  TALIE_ROZDZIALOW,
  type Kolokwium,
  type OpisPoziomu,
  type SurowaKarta,
  type TaliaRozdzialu,
} from '../dane/fiszki';
import { KARTY } from '../dane/fiszki-karty';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { tekstHtml } from './html';
import { ileUmiem, kolejkaNauki, type PostepFiszek } from './postep';

/** Karta ze zdjęciem preparatu: zdjęcie z przodu, nazwa i narząd z tyłu. */
export type KartaZdjecie = {
  rodzaj: 'zdjecie';
  id: string;
  /** Talia, w której zapisuje się postęp karty. */
  taliaId: string;
  preparatId: string;
  obrazIndex: number;
};

/** Karta z pytaniem (Junqueira). Pytanie i odpowiedź mogą mieć prosty HTML (zob. html.ts). */
export type KartaTekst = {
  rodzaj: 'tekst';
  /** Klucz karty z pliku źródłowego jako tekst — po nim zapisuje się postęp. */
  id: string;
  /** Talia rozdziału, z którego jest karta (także wtedy, gdy uczysz się całego kolokwium). */
  taliaId: string;
  przod: string;
  tyl: string;
  temat: string;
  rozdzial: number;
  /** Kod poziomu z danych (0 = bez poziomu). */
  poziom: number;
  kliniczna: boolean;
};

export type Karta = KartaZdjecie | KartaTekst;

export type Poziom = {
  kod: number;
  /** „Poziom 2”; karty bez kodu: „Bez poziomu”. */
  nazwa: string;
  /** Numer na karcie. */
  znak: string;
  /** Tytuł poziomu, np. „Jak nerka robi mocz”. Całe kolokwium ma go tylko wtedy, gdy jest wspólny dla rozdziałów. */
  tytul?: string;
  /** Jedno zdanie, co w nim jest. */
  opis?: string;
  /** Całe kolokwium: jak nazywa się ten poziom w kolejnych rozdziałach. */
  wRozdzialach?: { talia: TaliaTekstu; tytul: string }[];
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
  /** „Rozdz. 12” albo „Kolokwium 3”. */
  etykieta: string;
  /** Kolokwium, do którego należy rozdział (albo które jest tą talią). Brak = jeszcze bez kolokwium. */
  kolokwium?: Kolokwium;
  /** Całe kolokwium: rozdziały, z których się składa. Zwykły rozdział ma tu pustą listę. */
  rozdzialy: TaliaTekstu[];
  /** Karty w kolejności nauki: poziom po poziomie, w poziomie jak w pliku. */
  karty: KartaTekst[];
  /** Pusta lista, gdy rozdział nie ma poziomów. */
  poziomy: Poziom[];
};

export type Talia = TaliaZdjec | TaliaTekstu;

export const PREFIKS_TALII_ZDJEC = 'preparaty-';

/** Talia ze zdjęć: jedna karta na każde zdjęcie preparatów z danego ćwiczenia. */
function taliaZdjec(nr: number): TaliaZdjec {
  const id = `${PREFIKS_TALII_ZDJEC}${nr}`;
  const karty: KartaZdjecie[] = PREPARATY.filter((p) => p.zajecia === nr).flatMap((p) =>
    p.obrazy.map((o, i) => ({ rodzaj: 'zdjecie' as const, id: o.plik, taliaId: id, preparatId: p.id, obrazIndex: i })),
  );
  return { id, tytul: 'Preparaty', zajecia: nr, rodzaj: 'zdjecia', karty };
}

/** Podpisy poziomów jednej talii (kod → podpis). */
type Podpisy = Record<number, OpisPoziomu>;

/**
 * Dzieli karty na poziomy według kodów: od ogółu do szczegółu, na końcu karty bez kodu. Gdy żadna
 * karta nie ma poziomu, listy poziomów nie ma.
 */
function podzielNaPoziomy(karty: KartaTekst[], podpisy: Podpisy = {}): Pick<TaliaTekstu, 'karty' | 'poziomy'> {
  const kody = [...new Set(karty.map((k) => k.poziom))].sort((a, b) => (a || Infinity) - (b || Infinity));
  if (kody.length === 0 || (kody.length === 1 && kody[0] === KOD_BEZ_POZIOMU)) return { karty, poziomy: [] };
  const poziomy = kody.map((kod, i): Poziom => {
    const numer = String(i + 1);
    const nazwa = kod === KOD_BEZ_POZIOMU ? 'Bez poziomu' : `Poziom ${numer}`;
    return { kod, nazwa, znak: numer, ...podpisy[kod], karty: karty.filter((k) => k.poziom === kod) };
  });
  return { karty: poziomy.flatMap((p) => p.karty), poziomy };
}

function taliaRozdzialu(
  meta: TaliaRozdzialu,
  surowe: readonly SurowaKarta[],
  podpisy: Podpisy | undefined,
  kolokwium?: Kolokwium,
): TaliaTekstu {
  const karty: KartaTekst[] = surowe
    .filter((k) => meta.rozdzialy.includes(k[1]))
    .map(([klucz, rozdzial, temat, przod, tyl, poziom, kliniczna]) => ({
      rodzaj: 'tekst',
      id: String(klucz),
      taliaId: meta.id,
      przod,
      tyl,
      temat,
      rozdzial,
      poziom,
      kliniczna: kliniczna === 1,
    }));
  return {
    rodzaj: 'tekst',
    id: meta.id,
    tytul: meta.tytul,
    etykieta: meta.etykieta,
    kolokwium,
    rozdzialy: [],
    ...podzielNaPoziomy(karty, podpisy),
  };
}

/**
 * Całe kolokwium jako jedna talia: najpierw pierwszy poziom każdego rozdziału, potem drugi i tak
 * dalej, więc całe idzie od ogółu do szczegółu. Poziom wymienia tytuły, które ma w rozdziałach.
 */
function taliaKolokwium(kolokwium: Kolokwium, rozdzialy: TaliaTekstu[]): TaliaTekstu {
  const { karty, poziomy } = podzielNaPoziomy(rozdzialy.flatMap((r) => r.karty));
  const wRozdzialach = (kod: number) =>
    rozdzialy.flatMap((r) => {
      const tytul = r.poziomy.find((p) => p.kod === kod)?.tytul;
      return tytul ? [{ talia: r, tytul }] : [];
    });
  return {
    rodzaj: 'tekst',
    id: kolokwium.id,
    tytul: kolokwium.temat,
    etykieta: kolokwium.nazwa,
    kolokwium,
    rozdzialy,
    karty,
    poziomy: poziomy.map((p) => {
      const w = wRozdzialach(p.kod);
      const wspolny = w.every((r) => r.tytul === w[0].tytul);
      return { ...p, tytul: wspolny ? w[0]?.tytul : undefined, wRozdzialach: w };
    }),
  };
}

export type KolokwiumZTaliami = {
  kolokwium: Kolokwium;
  /** Rozdziały, które mają karty; pusta lista = „Brak fiszek”. */
  rozdzialy: TaliaTekstu[];
  /** Nauka całego kolokwium naraz; tylko gdy rozdziałów jest więcej niż jeden. */
  calosc?: TaliaTekstu;
};

/** Układa rozdziały według kolokwiów. Rozdziały bez kart pomija wszędzie. */
export function ulozTalie(
  surowe: readonly SurowaKarta[],
  rozdzialy: readonly TaliaRozdzialu[] = TALIE_ROZDZIALOW,
  kolokwia: readonly Kolokwium[] = KOLOKWIA,
  podpisy: Record<string, Podpisy> = OPISY_POZIOMOW_TALII,
): { kolokwia: KolokwiumZTaliami[]; pozostale: TaliaTekstu[] } {
  const metaPoId = new Map(rozdzialy.map((r) => [r.id, r]));
  const ulozone = kolokwia.map((kolokwium): KolokwiumZTaliami => {
    const zKartami = kolokwium.talie
      .flatMap((id) => metaPoId.get(id) ?? [])
      .map((meta) => taliaRozdzialu(meta, surowe, podpisy[meta.id], kolokwium))
      .filter((t) => t.karty.length > 0);
    return {
      kolokwium,
      rozdzialy: zKartami,
      calosc: zKartami.length > 1 ? taliaKolokwium(kolokwium, zKartami) : undefined,
    };
  });
  const przydzielone = new Set(kolokwia.flatMap((k) => k.talie));
  const pozostale = rozdzialy
    .filter((r) => !przydzielone.has(r.id))
    .sort((a, b) => a.rozdzialy[0] - b.rozdzialy[0])
    .map((meta) => taliaRozdzialu(meta, surowe, podpisy[meta.id]))
    .filter((t) => t.karty.length > 0);
  return { kolokwia: ulozone, pozostale };
}

const ULOZONE = ulozTalie(KARTY);

export const TALIE_ZDJEC: TaliaZdjec[] = ZAJECIA.map((z) => taliaZdjec(z.nr)).filter((t) => t.karty.length > 0);

/** Kolokwia w kolejności z metadanych, każde ze swoimi rozdziałami. */
export const KOLOKWIA_Z_TALIAMI: KolokwiumZTaliami[] = ULOZONE.kolokwia;

/** Rozdziały, które nie mają jeszcze kolokwium, według numerów. */
export const POZOSTALE_ROZDZIALY: TaliaTekstu[] = ULOZONE.pozostale;

/** Rozdziały z kartami: najpierw według kolokwiów, potem pozostałe. */
export const TALIE_TEKSTU: TaliaTekstu[] = [...KOLOKWIA_Z_TALIAMI.flatMap((k) => k.rozdzialy), ...POZOSTALE_ROZDZIALY];

/** Talie w kolejności nauki: rozdziały, potem zdjęcia według ćwiczeń. Bez nauki całych kolokwiów. */
export const TALIE_PO_KOLEI: Talia[] = [...TALIE_TEKSTU, ...TALIE_ZDJEC];

const PO_ID = new Map<string, Talia>(TALIE_PO_KOLEI.map((t) => [t.id, t]));
// Adres kolokwium (/fiszki/kol-3) prowadzi do nauki całości, a gdy ma ono jeden rozdział — do niego.
for (const { kolokwium, calosc, rozdzialy } of KOLOKWIA_Z_TALIAMI) {
  const t = calosc ?? rozdzialy[0];
  if (t) PO_ID.set(kolokwium.id, t);
}

/** Do której talii należy dziś karta (klucze kart są niepowtarzalne w całym zbiorze). */
export const TALIA_KARTY: ReadonlyMap<string, string> = new Map(
  TALIE_PO_KOLEI.flatMap((t) => t.karty.map((k) => [k.id, k.taliaId] as const)),
);

/** Talia o tym id: rozdział, ćwiczenie albo całe kolokwium. Rozumie też dawne identyfikatory. */
export function talia(id: string): Talia | undefined {
  return PO_ID.get(id) ?? PO_ID.get(DAWNE_TALIE[id] ?? '');
}

/** Rozdział albo ćwiczenie, z którego jest karta: jej numer w rogu, barwnik i wzór. */
export function taliaKarty(k: Karta): Talia {
  return PO_ID.get(k.taliaId)!;
}

/** Id talii, w których zapisuje się postęp tej talii: ona sama albo rozdziały kolokwium. */
export function taliePodspodem(t: Talia): string[] {
  return [...new Set<string>(t.karty.map((k) => k.taliaId))];
}

export function taliaZdjecZajec(nr: number): TaliaZdjec | undefined {
  const t = PO_ID.get(`${PREFIKS_TALII_ZDJEC}${nr}`);
  return t?.rodzaj === 'zdjecia' ? t : undefined;
}

/**
 * Talia do „Ucz się dalej”: ostatnio używana (także całe kolokwium), jeśli zostały w niej karty
 * do nauki; inaczej pierwsza w kolejności z kartami do nauki; inaczej pierwsza w ogóle.
 */
export function taliaDoNauki(p: PostepFiszek): Talia | undefined {
  const niepelna = (t: Talia) => ileUmiem(p, t.karty) < t.karty.length;
  const ostatnia = p.ostatniaTalia ? talia(p.ostatniaTalia) : undefined;
  if (ostatnia && niepelna(ostatnia)) return ostatnia;
  return TALIE_PO_KOLEI.find(niepelna) ?? TALIE_PO_KOLEI[0];
}

/** Mieści się na małej karcie na Starcie. Zmierzone na wszystkich kartach, od 211 × 295 px (telefon 360 px). */
const miesciSieNaMalej = (k: Karta) =>
  k.rodzaj === 'zdjecie' || (tekstHtml(k.przod).length <= 70 && tekstHtml(k.tyl).length <= 90);

/** Karta na wierzch talii na Starcie: następna krótka do nauki, a gdy zostały same długie — krótka z tej talii. */
export function kartaNaStart(p: PostepFiszek, t: Talia): Karta | undefined {
  const kolejka = kolejkaNauki<Karta>(p, t.karty);
  return kolejka.find(miesciSieNaMalej) ?? t.karty.find(miesciSieNaMalej) ?? kolejka[0];
}

// --- Sesja z talii z pytaniami --------------------------------------------

export type WyborKart = {
  /** Kod poziomu; brak = cały rozdział albo całe kolokwium. */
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
 * Czy adres to nauka (tryb skupienia, bez nawigacji). Widok rozdziału (/fiszki/rozdz-12) i całego
 * kolokwium (/fiszki/kol-3) to zwykłe strony z nawigacją; nauka z talii zdjęć (/fiszki/preparaty-3)
 * i z pytań (/fiszki/rozdz-12/nauka) — skupienie. Nieznana talia zostawia nawigację.
 */
export function czyAdresNauki(sciezka: string): boolean {
  const m = /^\/fiszki\/([^/]+)(\/nauka)?\/?$/.exec(sciezka);
  if (!m) return false;
  const t = talia(decodeURIComponent(m[1]));
  return t !== undefined && (m[2] !== undefined || t.rodzaj !== 'tekst');
}
