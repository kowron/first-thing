import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { odmiana } from '../logika/tekst';
import { ileUmiem, type PostepFiszek } from './postep';
import { idsKart, type Karta, type Talia } from './talie';

export const kart = (n: number) => `${n} ${odmiana(n, 'karta', 'karty', 'kart')}`;

/** Nazwa talii w zdaniu: talie ze zdjęć mają wspólną nazwę, tekstowe — własny tytuł. */
export function nazwaTalii(t: Talia): string {
  return t.rodzaj === 'zdjecia' ? 'Zdjęcia preparatów' : t.tytul;
}

/** Ile kart z talii umiesz, małą literą; `zIlu` dopisuje „z N”. */
function umiesz(postep: PostepFiszek, t: Talia, zIlu: boolean): string {
  if (!postep.talie[t.id]) return 'jeszcze nie zaczęta';
  const umiem = ileUmiem(postep, t.id, idsKart(t));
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

/** Adres zdjęcia karty (zdjęcie preparatu albo obrazek karty tekstowej). */
export function zdjecieKarty(k: Karta): string | undefined {
  if (k.rodzaj === 'zdjecie') {
    const p = znajdz(k.preparatId);
    const o = p?.obrazy[k.obrazIndex] ?? p?.obrazy[0];
    return o ? adresObrazu(o) : undefined;
  }
  return k.obraz ? `${import.meta.env.BASE_URL}preparaty/${k.obraz}` : undefined;
}

/** Zdjęcie na wierzch talii: pierwsza karta, która ma zdjęcie. */
export function okladkaTalii(t: Talia): string | undefined {
  for (const k of t.karty) {
    const src = zdjecieKarty(k);
    if (src) return src;
  }
  return undefined;
}
