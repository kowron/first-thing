/**
 * Postęp nauki z fiszek: dla każdej talii zbiór kart oznaczonych jako „umiem”.
 * Karta bez oznaczenia albo oznaczona „jeszcze nie” jest do nauki.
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

/** Oznacza kartę jako „umiem” albo „jeszcze nie”. Nie zmienia obiektu wejściowego. */
export function oznaczKarte(
  postep: PostepFiszek,
  taliaId: string,
  kartaId: string,
  umiem: boolean,
  teraz: number = Date.now(),
): PostepFiszek {
  const obecny = postepTalii(postep, taliaId);
  const bez = obecny.umiem.filter((id) => id !== kartaId);
  const nieBez = (obecny.nie ?? []).filter((id) => id !== kartaId);
  const nie = umiem ? nieBez : [...nieBez, kartaId];
  const talia: PostepTalii = { umiem: umiem ? [...bez, kartaId] : bez, ostatnio: teraz };
  if (nie.length) talia.nie = nie;
  return {
    ...postep,
    ostatniaTalia: taliaId,
    talie: { ...postep.talie, [taliaId]: talia },
  };
}

/** Karty z podanej listy, które są oznaczone jako „umiem” (pomija karty usunięte z talii). */
export function umianeKarty(postep: PostepFiszek, taliaId: string, idsKart: readonly string[]): string[] {
  const umiem = new Set(postepTalii(postep, taliaId).umiem);
  return idsKart.filter((id) => umiem.has(id));
}

/** Karty z podanej listy, przy których ostatnio wybrano „jeszcze nie” (w kolejności listy). */
export function kartyDoPowtorki(postep: PostepFiszek, taliaId: string, idsKart: readonly string[]): string[] {
  const nie = new Set(postepTalii(postep, taliaId).nie ?? []);
  return idsKart.filter((id) => nie.has(id));
}

export function ileUmiem(postep: PostepFiszek, taliaId: string, idsKart: readonly string[]): number {
  return umianeKarty(postep, taliaId, idsKart).length;
}

/**
 * Karty do nauki w kolejności talii: tylko te, których jeszcze nie umiesz.
 * Gdy umiesz już wszystkie, zwraca całą talię (powtórka).
 */
export function kolejkaNauki(postep: PostepFiszek, taliaId: string, idsKart: readonly string[]): string[] {
  const umiem = new Set(postepTalii(postep, taliaId).umiem);
  const doNauki = idsKart.filter((id) => !umiem.has(id));
  return doNauki.length > 0 ? doNauki : [...idsKart];
}

export function wyzerujTalie(postep: PostepFiszek, taliaId: string): PostepFiszek {
  const talie = { ...postep.talie };
  delete talie[taliaId];
  const wynik: PostepFiszek = { ...postep, talie };
  if (wynik.ostatniaTalia === taliaId) delete wynik.ostatniaTalia;
  return wynik;
}

// --- Odczyt i zapis ----------------------------------------------------------

function oczyscTalie(surowa: unknown): PostepTalii | null {
  if (!surowa || typeof surowa !== 'object' || Array.isArray(surowa)) return null;
  const t = surowa as Record<string, unknown>;
  const umiem = Array.isArray(t.umiem) ? [...new Set(t.umiem.filter((id): id is string => typeof id === 'string' && id !== ''))] : [];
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
