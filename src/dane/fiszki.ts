/*
 * Fiszki z pytaniami (Junqueira) — metadane pisane ręcznie.
 *
 * Same karty są w pliku fiszki-karty.ts, który generuje skrypt `npm run fiszki:import`
 * (skrypty/importuj-fiszki.mjs) z plików cards*.js. Tutaj jest to, czego w tamtych plikach
 * nie ma: które rozdziały tworzą talię, do którego kolokwium należy talia i jak nazywają
 * się poziomy. Skrypt importu czyta ten plik (dlatego bez importów i tylko z typami,
 * które da się po prostu wymazać), żeby odrzucić karty z nieznanych rozdziałów.
 *
 * Ile poziomów ma rozdział, wynika z danych: każdy kod poziomu, który występuje w kartach
 * talii, staje się jednym poziomem. Kod 1 to podsumowanie, kod 0 (brak pola) — rozdział
 * bez poziomów, pozostałe kody idą rosnąco i dostają numery „Poziom 1”, „Poziom 2”…
 */

/** Karta tak, jak zapisuje ją plik wygenerowany: [klucz, rozdział, temat, pytanie, odpowiedź, poziom, kliniczna]. */
export type SurowaKarta = readonly [
  klucz: number,
  rozdzial: number,
  temat: string,
  pytanie: string,
  odpowiedz: string,
  poziom: number,
  kliniczna: 0 | 1,
];

export type TaliaRozdzialu = {
  /** Identyfikator talii; trafia do adresu (#/fiszki/rozdz-12) i do zapisu postępu. Nie zmieniać. */
  id: string;
  /** Rozdziały Junqueiry, z których są karty tej talii. */
  rozdzialy: number[];
  /** Krótki opis źródła: „Rozdz. 12”, „Rozdz. 2–3”. */
  etykieta: string;
  tytul: string;
};

export type Kolokwium = {
  id: string;
  /** „Kolokwium 1” albo „Na przyszłe kolokwia”. */
  nazwa: string;
  /** Krótki znacznik obok nazwy: „Kol. 1”, „Później”. */
  znak: string;
  temat: string;
  /** Talie (id z TALIE_ROZDZIALOW) w kolejności nauki. Pusta lista = do tego kolokwium nie ma fiszek. */
  talie: string[];
};

export const TALIE_ROZDZIALOW: TaliaRozdzialu[] = [
  { id: 'rozdz-2-3', rozdzialy: [2, 3], etykieta: 'Rozdz. 2–3', tytul: 'Cytologia: cytoplazma i jądro' },
  { id: 'rozdz-4', rozdzialy: [4], etykieta: 'Rozdz. 4', tytul: 'Tkanka nabłonkowa' },
  { id: 'rozdz-5', rozdzialy: [5], etykieta: 'Rozdz. 5', tytul: 'Tkanka łączna' },
  { id: 'rozdz-6', rozdzialy: [6], etykieta: 'Rozdz. 6', tytul: 'Tkanka tłuszczowa' },
  { id: 'rozdz-11', rozdzialy: [11], etykieta: 'Rozdz. 11', tytul: 'Układ krążenia' },
  { id: 'rozdz-14', rozdzialy: [14], etykieta: 'Rozdz. 14', tytul: 'Układ odpornościowy i narządy limfatyczne' },
  { id: 'rozdz-9', rozdzialy: [9], etykieta: 'Rozdz. 9', tytul: 'Tkanka nerwowa i układ nerwowy' },
  { id: 'rozdz-23', rozdzialy: [23], etykieta: 'Rozdz. 23', tytul: 'Oko i ucho: specjalne narządy zmysłów' },
  { id: 'rozdz-12', rozdzialy: [12], etykieta: 'Rozdz. 12', tytul: 'Krew' },
  { id: 'rozdz-13', rozdzialy: [13], etykieta: 'Rozdz. 13', tytul: 'Hemopoeza' },
  { id: 'rozdz-15', rozdzialy: [15], etykieta: 'Rozdz. 15', tytul: 'Przewód pokarmowy' },
  { id: 'rozdz-16', rozdzialy: [16], etykieta: 'Rozdz. 16', tytul: 'Narządy związane z przewodem pokarmowym' },
];

export const KOLOKWIA: Kolokwium[] = [
  { id: 'kol-1', nazwa: 'Kolokwium 1', znak: 'Kol. 1', temat: 'Cytologia', talie: ['rozdz-2-3'] },
  { id: 'kol-2', nazwa: 'Kolokwium 2', znak: 'Kol. 2', temat: 'Nabłonki', talie: ['rozdz-4'] },
  { id: 'kol-3', nazwa: 'Kolokwium 3', znak: 'Kol. 3', temat: 'Tkanka łączna i tłuszczowa', talie: ['rozdz-5', 'rozdz-6'] },
  { id: 'kol-4', nazwa: 'Kolokwium 4', znak: 'Kol. 4', temat: 'Chrząstka i kości', talie: [] },
  { id: 'kol-5', nazwa: 'Kolokwium 5', znak: 'Kol. 5', temat: 'Tkanka mięśniowa', talie: [] },
  { id: 'kol-6', nazwa: 'Kolokwium 6', znak: 'Kol. 6', temat: 'Układ krążenia', talie: ['rozdz-11'] },
  { id: 'kol-7', nazwa: 'Kolokwium 7', znak: 'Kol. 7', temat: 'Układ odpornościowy', talie: ['rozdz-14'] },
  { id: 'kol-8', nazwa: 'Kolokwium 8', znak: 'Kol. 8', temat: 'Układ nerwowy, oko i ucho', talie: ['rozdz-9', 'rozdz-23'] },
  {
    id: 'przyszle',
    nazwa: 'Na przyszłe kolokwia',
    znak: 'Później',
    temat: 'Jeszcze nie wiadomo, na które',
    talie: ['rozdz-12', 'rozdz-13', 'rozdz-15', 'rozdz-16'],
  },
];

/** Kod poziomu „podsumowanie” (zawsze pierwszy w rozdziale). */
export const KOD_PODSUMOWANIA = 1;
/** Kod karty bez poziomu (plik bez pola „poziom”). */
export const KOD_BEZ_POZIOMU = 0;

export type OpisPoziomu = { szansa?: string; opis?: string };

/** Podpis poziomu według kodu w danych. Brak wpisu = sam „Poziom N”. */
export const OPISY_POZIOMOW: Record<number, OpisPoziomu> = {
  1: { opis: 'Podsumowanie rozdziału zdanie po zdaniu i pojęcia na start' },
  11: { szansa: 'największa szansa', opis: 'Kluczowe fakty, tabele, liczby i ramki kliniczne' },
  12: { szansa: 'bardzo duża szansa', opis: 'Ważne fakty z tekstu i tabel' },
  13: { szansa: 'duża szansa', opis: 'Fakty z tekstu' },
  14: { szansa: 'średnia szansa', opis: 'Szczegóły z tekstu' },
  15: { szansa: 'mniejsza szansa', opis: 'Drobniejsze szczegóły' },
  16: { szansa: 'najmniejsza szansa', opis: 'Detale z rycin i przypisów' },
  21: { szansa: 'liceum i Junqueira', opis: 'To, co było w liceum i jest w podręczniku — powtórka' },
  22: { szansa: 'największa szansa', opis: 'Szczegóły spoza liceum' },
  23: { szansa: 'duża szansa', opis: 'Szczegóły z tekstu' },
  24: { szansa: 'mniejsza szansa', opis: 'Drobniejsze szczegóły' },
  25: { szansa: 'najmniejsza szansa', opis: 'Detale z rycin i przypisów' },
};

/** Wyjątki dla pojedynczych talii (id talii → kod → podpis). */
export const OPISY_POZIOMOW_TALII: Record<string, Record<number, OpisPoziomu>> = {
  // Nabłonki mają tylko dwa poziomy szczegółów, więc drugi z nich jest ostatnim.
  'rozdz-4': { 23: { szansa: 'mniejsza szansa', opis: 'Typy nabłonków, gruczoły i detale z rycin' } },
};

/** Temat, który zawsze liczy się jako karta kliniczna (pliki bez pola „kliniczna”). */
export const TEMAT_KLINICZNY = 'Aspekty kliniczne';
