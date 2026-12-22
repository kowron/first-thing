import { malaPierwsza } from '../komponenty/typografia';
import { odmiana } from '../logika/tekst';
import { ileUmiem, kartyDoPowtorki, type Odsylacz, type PostepFiszek } from './postep';
import { adresNauki, type Karta, type Poziom, type Talia } from './talie';

/** Stan grupy kart: wszystko liczy się z list „umiem” i „jeszcze nie”. */
export type Bilans = {
  umiem: number;
  /** Ostatnio „jeszcze nie”; te karty też są w `zostalo`. */
  nie: number;
  /** Wszystkie karty, których jeszcze nie umiesz. */
  zostalo: number;
  wszystkie: number;
};

export function bilans(postep: PostepFiszek, karty: readonly Odsylacz[]): Bilans {
  const umiem = ileUmiem(postep, karty);
  return { umiem, nie: kartyDoPowtorki(postep, karty).length, zostalo: karty.length - umiem, wszystkie: karty.length };
}

/** Części paska postępu: poziomy talii, a gdy ich nie ma (zdjęcia) — cała talia. */
export function czesciTalii(t: Talia): (readonly Karta[])[] {
  return t.rodzaj === 'tekst' && t.poziomy.length > 0 ? t.poziomy.map((p) => p.karty) : [t.karty];
}

export type PoziomTeraz = { poziom: Poziom; nr: number; ile: number; zostalo: number };

/** Poziom, od którego zacznie się dalsza nauka: pierwszy, w którym zostały karty. */
export function poziomTeraz(postep: PostepFiszek, t: Talia): PoziomTeraz | undefined {
  if (t.rodzaj !== 'tekst') return undefined;
  for (const [i, poziom] of t.poziomy.entries()) {
    const { zostalo } = bilans(postep, poziom.karty);
    if (zostalo > 0) return { poziom, nr: i + 1, ile: t.poziomy.length, zostalo };
  }
  return undefined;
}

/** Prosto do nauki tego, co zostało: karty z obecnego poziomu, a gdy umiesz wszystko — przegląd całej talii. */
export function adresDalej(postep: PostepFiszek, t: Talia): string {
  if (t.rodzaj === 'zdjecia') return `/fiszki/${t.id}`;
  return adresNauki(t, { poziom: poziomTeraz(postep, t)?.poziom.kod });
}

/** Do kart „jeszcze nie”. Talia zdjęć nie ma osobnej powtórki: otwiera wszystko, czego w niej nie umiesz. */
export function adresPowtorki(t: Talia): string {
  return t.rodzaj === 'zdjecia' ? `/fiszki/${t.id}` : adresNauki(t, { powtorka: true });
}

/** Kiedy ostatnio była nauka tej talii (całe kolokwium: najświeższy z rozdziałów). */
export function ostatniaNauka(postep: PostepFiszek, t: Talia): number | undefined {
  const czasy = [...new Set<string>(t.karty.map((k) => k.taliaId))].flatMap((id) => postep.talie[id]?.ostatnio ?? []);
  return czasy.length ? Math.max(...czasy) : undefined;
}

/** Różnica dni w kalendarzu, nie w dobach: wczoraj o 23 to już wczoraj. */
export function ileDniTemu(kiedy: number, teraz: number = Date.now()): number {
  const polnoc = (t: number) => new Date(t).setHours(0, 0, 0, 0);
  return Math.max(0, Math.round((polnoc(teraz) - polnoc(kiedy)) / 86_400_000));
}

export function opisDni(dni: number): string {
  if (dni === 0) return 'dzisiaj';
  if (dni === 1) return 'wczoraj';
  return `${dni}\u00a0${odmiana(dni, 'dzień', 'dni', 'dni')} temu`;
}

/** Po tylu dniach bez nauki przypominamy o talii, z której coś już umiesz. */
export const DAWNO_DNI = 7;

export type DoPowrotu = {
  talia: Talia;
  /** „nie” — czekają karty „jeszcze nie”; „dawno” — od dawna nic z niej nie było. */
  powod: 'nie' | 'dawno';
  nie: number;
  dni?: number;
  /** Tematy, w których jest najwięcej kart „jeszcze nie” (najwyżej dwa). */
  tematy: string[];
};

/** Do czego wrócić: najpierw talie z kartami „jeszcze nie” (od największej liczby), potem najdawniej ruszane. */
export function doPowrotu(postep: PostepFiszek, talie: readonly Talia[], teraz: number = Date.now()): DoPowrotu[] {
  const wynik = talie.flatMap((talia): DoPowrotu[] => {
    const kiedy = ostatniaNauka(postep, talia);
    const dni = kiedy === undefined ? undefined : ileDniTemu(kiedy, teraz);
    const nie = kartyDoPowtorki<Karta>(postep, talia.karty);
    if (nie.length > 0) return [{ talia, powod: 'nie', nie: nie.length, dni, tematy: najczestszeTematy(nie) }];
    if (dni !== undefined && dni >= DAWNO_DNI && ileUmiem(postep, talia.karty) > 0) {
      return [{ talia, powod: 'dawno', nie: 0, dni, tematy: [] }];
    }
    return [];
  });
  return wynik.sort((a, b) => b.nie - a.nie || (b.dni ?? 0) - (a.dni ?? 0));
}

/** Małą literą, bo stoją w zdaniu. „Podsumowanie · barwienie” to temat „barwienie”. */
function najczestszeTematy(karty: readonly Karta[]): string[] {
  const ile = new Map<string, number>();
  for (const k of karty) {
    if (k.rodzaj !== 'tekst') continue;
    const temat = malaPierwsza(k.temat.replace(/^.*·\s*/, ''));
    if (temat) ile.set(temat, (ile.get(temat) ?? 0) + 1);
  }
  return [...ile].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([t]) => t);
}
