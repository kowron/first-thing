import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { malaPierwsza } from '../komponenty/typografia';
import { odmiana } from '../logika/tekst';
import { czyZaczeta, ileUmiem, type PostepFiszek } from './postep';
import type { Karta, Talia } from './talie';

export const kart = (n: number) => `${n} ${odmiana(n, 'karta', 'karty', 'kart')}`;

/** Nazwa talii w zdaniu: talie ze zdjęć mają wspólną nazwę, tekstowe — własny tytuł. */
export function nazwaTalii(t: Talia): string {
  return t.rodzaj === 'zdjecia' ? 'Zdjęcia preparatów' : t.tytul;
}

/** Skąd jest talia, w jednym wierszu: „Ćwiczenie 3: zdjęcia preparatów”, „Rozdz. 12: krew”, „Kolokwium 1: cytologia”. */
export function pelnaNazwaTalii(t: Talia): string {
  return t.rodzaj === 'zdjecia'
    ? `Ćwiczenie ${t.zajecia}: ${malaPierwsza(nazwaTalii(t))}`
    : `${t.etykieta}: ${malaPierwsza(t.tytul)}`;
}

/** Nagłówek talii w polu „Ucz się dalej”: ćwiczenie z tytułem albo rozdział z tytułem. */
export function naglowekTalii(t: Talia): string {
  return t.rodzaj === 'zdjecia'
    ? `Ćwiczenie ${t.zajecia}: ${tytulZajec(t.zajecia).toLocaleLowerCase('pl')}`
    : `${t.etykieta}: ${malaPierwsza(t.tytul)}`;
}

/** Ile kart z talii umiesz, małą literą; `zIlu` dopisuje „z N”. */
function umiesz(postep: PostepFiszek, t: Talia, zIlu: boolean): string {
  if (!czyZaczeta(postep, t.karty)) return 'jeszcze nie zaczęta';
  const umiem = ileUmiem(postep, t.karty);
  if (umiem === t.karty.length) return 'umiesz wszystkie';
  return zIlu ? `umiesz ${umiem} z\u00a0${t.karty.length}` : `umiesz ${umiem}`;
}

const wielka = (s: string) => s.charAt(0).toLocaleUpperCase('pl') + s.slice(1);

/** Sam stan nauki: „Jeszcze nie zaczęta”, „Umiesz 6 z 15”, „Umiesz wszystkie”. */
export function stanNauki(postep: PostepFiszek, t: Talia): string {
  if (t.karty.length === 0) return 'Na razie pusta';
  return wielka(umiesz(postep, t, true));
}

/** Liczba kart i stan nauki: „15 kart, umiesz 6”, „15 kart, jeszcze nie zaczęta”. */
export function stanTalii(postep: PostepFiszek, t: Talia): string {
  if (t.karty.length === 0) return 'Na razie pusta';
  return `${kart(t.karty.length)}, ${umiesz(postep, t, false)}`;
}

/** Adres zdjęcia karty (tylko karty ze zdjęciem preparatu). */
export function zdjecieKarty(k: Karta): string | undefined {
  if (k.rodzaj !== 'zdjecie') return undefined;
  const p = znajdz(k.preparatId);
  const o = p?.obrazy[k.obrazIndex] ?? p?.obrazy[0];
  return o ? adresObrazu(o) : undefined;
}

/** Numer na wierzchu talii i w rogu karty: rozdział („12”) albo ćwiczenie („3”). */
export function numerTalii(t: Talia): string {
  return t.rodzaj === 'tekst' ? t.etykieta.replace(/^\D+/, '') : String(t.zajecia);
}
