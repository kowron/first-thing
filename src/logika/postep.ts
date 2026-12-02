import type { Preparat } from '../dane/typy';

export type Poziom = 0 | 1 | 2 | 3;
export const MAKS_POZIOM: Poziom = 3;

export type StanPreparatu = {
  /** 0 nowy, 1–2 w nauce, 3 opanowany. */
  poziom: Poziom;
  proby: number;
  bledy: number;
  /** Znacznik czasu ostatniej próby (ms od epoki). */
  ostatniaProba?: number;
  /** Czy ostatnia odpowiedź była błędna. */
  ostatniBlad: boolean;
  /** Z czym pomylono: id preparatu → liczba pomyłek. */
  pomylonoZ: Record<string, number>;
};

export type Postep = {
  wersja: 1;
  preparaty: Record<string, StanPreparatu>;
  rundy: number;
};

export const KLUCZ_POSTEPU = 'szkielko:v1';

export type Kategoria = 'nowy' | 'nauka' | 'opanowany';

export function pustyPostep(): Postep {
  return { wersja: 1, preparaty: {}, rundy: 0 };
}

export function nowyStan(): StanPreparatu {
  return { poziom: 0, proby: 0, bledy: 0, ostatniBlad: false, pomylonoZ: {} };
}

export function stanPreparatu(postep: Postep, id: string): StanPreparatu {
  return postep.preparaty[id] ?? nowyStan();
}

export function kategoria(poziom: Poziom): Kategoria {
  if (poziom >= 3) return 'opanowany';
  if (poziom >= 1) return 'nauka';
  return 'nowy';
}

/**
 * Dobra odpowiedź: poziom +1 (maks. 3).
 * Zła: spadek do 1, licznik błędów +1, zapamiętanie, z czym pomylono.
 */
export function zastosujOdpowiedz(
  stan: StanPreparatu,
  poprawna: boolean,
  pomylonoZ?: string,
  teraz: number = Date.now(),
): StanPreparatu {
  if (poprawna) {
    return {
      ...stan,
      poziom: Math.min(MAKS_POZIOM, stan.poziom + 1) as Poziom,
      proby: stan.proby + 1,
      ostatniaProba: teraz,
      ostatniBlad: false,
    };
  }
  const pomylone = { ...stan.pomylonoZ };
  if (pomylonoZ) pomylone[pomylonoZ] = (pomylone[pomylonoZ] ?? 0) + 1;
  return {
    ...stan,
    poziom: 1,
    proby: stan.proby + 1,
    bledy: stan.bledy + 1,
    ostatniaProba: teraz,
    ostatniBlad: true,
    pomylonoZ: pomylone,
  };
}

export function zapiszOdpowiedz(
  postep: Postep,
  id: string,
  poprawna: boolean,
  pomylonoZ?: string,
  teraz: number = Date.now(),
): Postep {
  return {
    ...postep,
    preparaty: {
      ...postep.preparaty,
      [id]: zastosujOdpowiedz(stanPreparatu(postep, id), poprawna, pomylonoZ, teraz),
    },
  };
}

export function zakonczRunde(postep: Postep): Postep {
  return { ...postep, rundy: postep.rundy + 1 };
}

// --- Odczyt i zapis --------------------------------------------------------

type Odczyt = Pick<Storage, 'getItem'>;
type Zapis = Pick<Storage, 'setItem'>;

const liczba = (x: unknown): number =>
  typeof x === 'number' && Number.isFinite(x) && x >= 0 ? Math.floor(x) : 0;

function oczyscStan(surowy: unknown): StanPreparatu | null {
  if (!surowy || typeof surowy !== 'object') return null;
  const s = surowy as Record<string, unknown>;
  const poziom = Math.min(MAKS_POZIOM, liczba(s.poziom)) as Poziom;
  const pomylonoZ: Record<string, number> = {};
  if (s.pomylonoZ && typeof s.pomylonoZ === 'object' && !Array.isArray(s.pomylonoZ)) {
    for (const [id, ile] of Object.entries(s.pomylonoZ as Record<string, unknown>)) {
      const n = liczba(ile);
      if (n > 0) pomylonoZ[id] = n;
    }
  }
  const stan: StanPreparatu = {
    poziom,
    proby: liczba(s.proby),
    bledy: liczba(s.bledy),
    ostatniBlad: s.ostatniBlad === true,
    pomylonoZ,
  };
  if (typeof s.ostatniaProba === 'number' && Number.isFinite(s.ostatniaProba)) {
    stan.ostatniaProba = s.ostatniaProba;
  }
  return stan;
}

/** Odczyt odporny na brak danych, uszkodzony JSON i nieznany format. */
export function wczytajPostep(pamiec: Odczyt | undefined | null): Postep {
  try {
    const tekst = pamiec?.getItem(KLUCZ_POSTEPU);
    if (!tekst) return pustyPostep();
    const dane: unknown = JSON.parse(tekst);
    if (!dane || typeof dane !== 'object') return pustyPostep();
    const d = dane as Record<string, unknown>;
    const wynik = pustyPostep();
    wynik.rundy = liczba(d.rundy);
    if (d.preparaty && typeof d.preparaty === 'object' && !Array.isArray(d.preparaty)) {
      for (const [id, surowy] of Object.entries(d.preparaty as Record<string, unknown>)) {
        const stan = oczyscStan(surowy);
        if (stan) wynik.preparaty[id] = stan;
      }
    }
    return wynik;
  } catch {
    return pustyPostep();
  }
}

export function zapiszPostep(pamiec: Zapis | undefined | null, postep: Postep): boolean {
  try {
    pamiec?.setItem(KLUCZ_POSTEPU, JSON.stringify(postep));
    return true;
  } catch {
    return false;
  }
}

// --- Statystyki --------------------------------------------------------------

export type Statystyki = {
  opanowane: number;
  wNauce: number;
  nowe: number;
  wszystkie: number;
  proby: number;
  bledy: number;
  /** 0–1 albo null, gdy nie było prób. */
  skutecznosc: number | null;
  rundy: number;
};

export function statystyki(postep: Postep, preparaty: readonly Preparat[]): Statystyki {
  let opanowane = 0;
  let wNauce = 0;
  let proby = 0;
  let bledy = 0;
  for (const p of preparaty) {
    const s = stanPreparatu(postep, p.id);
    const k = kategoria(s.poziom);
    if (k === 'opanowany') opanowane++;
    else if (k === 'nauka') wNauce++;
    proby += s.proby;
    bledy += s.bledy;
  }
  return {
    opanowane,
    wNauce,
    nowe: preparaty.length - opanowane - wNauce,
    wszystkie: preparaty.length,
    proby,
    bledy,
    skutecznosc: proby > 0 ? (proby - bledy) / proby : null,
    rundy: postep.rundy,
  };
}

/** Preparaty, na których ostatnio popełniono błąd. */
export function idZBledem(postep: Postep, preparaty: readonly Preparat[]): string[] {
  return preparaty.filter((p) => stanPreparatu(postep, p.id).ostatniBlad).map((p) => p.id);
}

export type Mylony = { preparat: Preparat; bledy: number; zCzym: Preparat[] };

export function najczesciejMylone(
  postep: Postep,
  preparaty: readonly Preparat[],
  limit = 8,
): Mylony[] {
  const poId = new Map(preparaty.map((p) => [p.id, p]));
  return preparaty
    .map((preparat) => {
      const s = stanPreparatu(postep, preparat.id);
      const zCzym = Object.entries(s.pomylonoZ)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => poId.get(id))
        .filter((p): p is Preparat => p !== undefined);
      return { preparat, bledy: s.bledy, zCzym };
    })
    .filter((m) => m.bledy > 0)
    .sort((a, b) => b.bledy - a.bledy || a.preparat.nazwa.localeCompare(b.preparat.nazwa, 'pl'))
    .slice(0, limit);
}
