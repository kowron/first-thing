/**
 * Postęp nauki z fiszek: dla każdej talii (rozdziału albo ćwiczenia) karty oznaczone jako „umiem”
 * i „jeszcze nie”. Karta bez oznaczenia albo oznaczona „jeszcze nie” jest do nauki.
 * Zapis w localStorage pod osobnym kluczem, odczyt odporny na brak i uszkodzenie danych.
 */

export const KLUCZ_FISZEK = 'szkielko:fiszki:v1';

export type PostepTalii = {
  /** Identyfikatory kart, które student oznaczył jako „umiem”. */
  umiem: string[];
  /** Karty, przy których ostatnio wybrano „jeszcze nie” — do powtórki. Brak pola = pusta lista. */
  nie?: string[];
  /** Znacznik czasu ostatniego oznaczenia karty w tej talii (ms od epoki). */
  ostatnio?: number;
};

export type PostepFiszek = {
  wersja: 1;
  talie: Record<string, PostepTalii>;
  /** Talia, w której ostatnio oznaczono kartę — do „Ucz się dalej”. */
  ostatniaTalia?: string;
};

type Odczyt = Pick<Storage, 'getItem'>;
type Zapis = Pick<Storage, 'setItem'>;

export function pustyPostepFiszek(): PostepFiszek {
  return { wersja: 1, talie: {} };
}

export function postepTalii(postep: PostepFiszek, taliaId: string): PostepTalii {
  return postep.talie[taliaId] ?? { umiem: [] };
}

/**
 * Karta i talia, w której zapisuje się jej postęp (rozdział albo ćwiczenie). W nauce całego
 * kolokwium karty pochodzą z różnych rozdziałów, więc każda pamięta swój.
 */
export type Odsylacz = { id: string; taliaId: string };

/**
 * Oznacza kartę jako „umiem” albo „jeszcze nie”. Nie zmienia obiektu wejściowego.
 * `skad` to talia, z której teraz idzie nauka (rozdział albo całe kolokwium) — do „Ucz się dalej”.
 */
export function oznaczKarte(
  postep: PostepFiszek,
  karta: Odsylacz,
  umiem: boolean,
  skad: string = karta.taliaId,
  teraz: number = Date.now(),
): PostepFiszek {
  const obecny = postepTalii(postep, karta.taliaId);
  const bez = obecny.umiem.filter((id) => id !== karta.id);
  const nieBez = (obecny.nie ?? []).filter((id) => id !== karta.id);
  const nie = umiem ? nieBez : [...nieBez, karta.id];
  const talia: PostepTalii = { umiem: umiem ? [...bez, karta.id] : bez, ostatnio: teraz };
  if (nie.length) talia.nie = nie;
  return { ...postep, ostatniaTalia: skad, talie: { ...postep.talie, [karta.taliaId]: talia } };
}

/** Czy karta jest na liście („umiem” albo „nie”) swojej talii. Zbiory liczy raz na talię. */
function naLiscie(postep: PostepFiszek, lista: 'umiem' | 'nie'): (k: Odsylacz) => boolean {
  const zbiory = new Map<string, Set<string>>();
  return (k) => {
    let z = zbiory.get(k.taliaId);
    if (!z) zbiory.set(k.taliaId, (z = new Set(postepTalii(postep, k.taliaId)[lista] ?? [])));
    return z.has(k.id);
  };
}

/** Karty z podanej listy oznaczone jako „umiem”, w kolejności listy. */
export function umianeKarty<K extends Odsylacz>(postep: PostepFiszek, karty: readonly K[]): K[] {
  return karty.filter(naLiscie(postep, 'umiem'));
}

/** Karty z podanej listy, przy których ostatnio wybrano „jeszcze nie”, w kolejności listy. */
export function kartyDoPowtorki<K extends Odsylacz>(postep: PostepFiszek, karty: readonly K[]): K[] {
  return karty.filter(naLiscie(postep, 'nie'));
}

export function ileUmiem(postep: PostepFiszek, karty: readonly Odsylacz[]): number {
  return umianeKarty(postep, karty).length;
}

/**
 * Karty do nauki w kolejności listy: tylko te, których jeszcze nie umiesz.
 * Gdy umiesz już wszystkie, zwraca całą listę (powtórka).
 */
export function kolejkaNauki<K extends Odsylacz>(postep: PostepFiszek, karty: readonly K[]): K[] {
  const umiem = naLiscie(postep, 'umiem');
  const doNauki = karty.filter((k) => !umiem(k));
  return doNauki.length > 0 ? doNauki : [...karty];
}

/** Czy z którejś talii, z której są te karty, coś już było oznaczane. */
export function czyZaczeta(postep: PostepFiszek, karty: readonly Odsylacz[]): boolean {
  return karty.some((k) => postep.talie[k.taliaId] !== undefined);
}

/** Kasuje postęp podanych talii (rozdział albo wszystkie rozdziały kolokwium). */
export function wyzerujTalie(postep: PostepFiszek, idTalii: readonly string[]): PostepFiszek {
  const talie = { ...postep.talie };
  for (const id of idTalii) delete talie[id];
  const wynik: PostepFiszek = { ...postep, talie };
  if (wynik.ostatniaTalia && idTalii.includes(wynik.ostatniaTalia)) delete wynik.ostatniaTalia;
  return wynik;
}

/**
 * Układa zapisany postęp według obecnego podziału na talie. Karta, która jest dziś w innej talii
 * niż w chwili zapisu (np. gdy „Cytologia” podzieliła się na dwa rozdziały), zabiera ze sobą swoje
 * zaznaczenie. Karty nieznane zostają tam, gdzie były: mogą wrócić przy następnym imporcie.
 */
export function uporzadkujPostep(postep: PostepFiszek, taliaKarty: (kartaId: string) => string | undefined): PostepFiszek {
  const wpisy = Object.entries(postep.talie);
  const doPrzeniesienia = wpisy.some(([id, t]) => [...t.umiem, ...(t.nie ?? [])].some((k) => (taliaKarty(k) ?? id) !== id));
  if (!doPrzeniesienia) return postep;

  // Od najstarszego wpisu: gdy ta sama karta jest w dwóch miejscach, liczy się późniejsze zaznaczenie.
  const stan = new Map<string, { umiem: Map<string, boolean>; ostatnio?: number }>();
  for (const [id, t] of wpisy.sort(([, a], [, b]) => (a.ostatnio ?? 0) - (b.ostatnio ?? 0))) {
    for (const [lista, umiem] of [
      [t.umiem, true],
      [t.nie ?? [], false],
    ] as const) {
      for (const karta of lista) {
        const cel = taliaKarty(karta) ?? id;
        const w = stan.get(cel) ?? { umiem: new Map<string, boolean>() };
        w.umiem.delete(karta);
        w.umiem.set(karta, umiem);
        if (t.ostatnio !== undefined) w.ostatnio = Math.max(w.ostatnio ?? 0, t.ostatnio);
        stan.set(cel, w);
      }
    }
  }
  const talie: Record<string, PostepTalii> = {};
  for (const [id, { umiem, ostatnio }] of stan) {
    const wybierz = (co: boolean) => [...umiem].filter(([, u]) => u === co).map(([k]) => k);
    const talia: PostepTalii = { umiem: wybierz(true) };
    const nie = wybierz(false);
    if (nie.length) talia.nie = nie;
    if (ostatnio !== undefined) talia.ostatnio = ostatnio;
    talie[id] = talia;
  }
  return { ...postep, talie };
}

// --- Odczyt i zapis ----------------------------------------------------------

function oczyscTalie(surowa: unknown): PostepTalii | null {
  if (!surowa || typeof surowa !== 'object' || Array.isArray(surowa)) return null;
  const t = surowa as Record<string, unknown>;
  const umiem = Array.isArray(t.umiem)
    ? [...new Set(t.umiem.filter((id): id is string => typeof id === 'string' && id !== ''))]
    : [];
  const wynik: PostepTalii = { umiem };
  const zUmiem = new Set(umiem);
  const nie = Array.isArray(t.nie)
    ? [...new Set(t.nie.filter((id): id is string => typeof id === 'string' && id !== '' && !zUmiem.has(id)))]
    : [];
  if (nie.length) wynik.nie = nie;
  if (typeof t.ostatnio === 'number' && Number.isFinite(t.ostatnio) && t.ostatnio >= 0) wynik.ostatnio = t.ostatnio;
  return wynik;
}

export function wczytajPostepFiszek(pamiec: Odczyt | undefined | null): PostepFiszek {
  try {
    const tekst = pamiec?.getItem(KLUCZ_FISZEK);
    if (!tekst) return pustyPostepFiszek();
    const dane: unknown = JSON.parse(tekst);
    if (!dane || typeof dane !== 'object' || Array.isArray(dane)) return pustyPostepFiszek();
    const d = dane as Record<string, unknown>;
    const wynik = pustyPostepFiszek();
    if (d.talie && typeof d.talie === 'object' && !Array.isArray(d.talie)) {
      for (const [id, surowa] of Object.entries(d.talie as Record<string, unknown>)) {
        const talia = oczyscTalie(surowa);
        if (talia) wynik.talie[id] = talia;
      }
    }
    if (typeof d.ostatniaTalia === 'string' && d.ostatniaTalia) wynik.ostatniaTalia = d.ostatniaTalia;
    return wynik;
  } catch {
    return pustyPostepFiszek();
  }
}

export function zapiszPostepFiszek(pamiec: Zapis | undefined | null, postep: PostepFiszek): boolean {
  try {
    pamiec?.setItem(KLUCZ_FISZEK, JSON.stringify(postep));
    return true;
  } catch {
    return false;
  }
}
