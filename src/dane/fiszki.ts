/*
 * Fiszki z pytaniami (Junqueira) — metadane pisane ręcznie.
 *
 * Same karty są w pliku fiszki-karty.ts, który generuje skrypt `npm run fiszki:import`
 * (skrypty/importuj-fiszki.mjs) z plików cards*.js. Tutaj jest to, czego w tamtych plikach
 * nie ma: tytuły rozdziałów, podział na kolokwia i podpisy poziomów. Skrypt importu czyta ten
 * plik (dlatego bez importów i tylko z typami, które da się po prostu wymazać), żeby odrzucić
 * karty z nieznanych rozdziałów.
 *
 * Każdy rozdział to osobna talia. Rozdział bez kart nigdzie się nie pokazuje, więc można go
 * wpisać z wyprzedzeniem. Rozdziały, których nie ma w żadnym kolokwium, same trafiają do części
 * „Pozostałe rozdziały”, ułożone według numerów.
 *
 * ŻEBY PRZENIEŚĆ ROZDZIAŁ DO KOLOKWIUM: dopisz jego id do listy `talie` tego kolokwium
 * w KOLOKWIA (albo dodaj tam nowe kolokwium). Nic więcej nie trzeba zmieniać.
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
  /** Rozdział Junqueiry, z którego są karty (lista, bo tak czyta ją skrypt importu). */
  rozdzialy: [number];
  /** Krótki opis źródła: „Rozdz. 12”. */
  etykieta: string;
  tytul: string;
};

export type Kolokwium = {
  /** Trafia do adresu nauki całego kolokwium (#/fiszki/kol-3). Nie zmieniać. */
  id: string;
  /** „Kolokwium 1”. */
  nazwa: string;
  temat: string;
  /** Rozdziały (id z TALIE_ROZDZIALOW) w kolejności nauki. */
  talie: string[];
};

const rozdzial = (nr: number, tytul: string): TaliaRozdzialu => ({
  id: `rozdz-${nr}`,
  rozdzialy: [nr],
  etykieta: `Rozdz. ${nr}`,
  tytul,
});

/** Wszystkie rozdziały podręcznika, według numerów. */
export const TALIE_ROZDZIALOW: TaliaRozdzialu[] = [
  rozdzial(1, 'Histologia i jej metody badawcze'),
  rozdzial(2, 'Cytoplazma'),
  rozdzial(3, 'Jądro'),
  rozdzial(4, 'Tkanka nabłonkowa'),
  rozdzial(5, 'Tkanka łączna'),
  rozdzial(6, 'Tkanka tłuszczowa'),
  rozdzial(7, 'Chrząstka'),
  rozdzial(8, 'Kości'),
  rozdzial(9, 'Tkanka nerwowa i układ nerwowy'),
  rozdzial(10, 'Tkanka mięśniowa'),
  rozdzial(11, 'Układ krążenia'),
  rozdzial(12, 'Krew'),
  rozdzial(13, 'Hemopoeza'),
  rozdzial(14, 'Układ odpornościowy i narządy limfatyczne'),
  rozdzial(15, 'Przewód pokarmowy'),
  rozdzial(16, 'Narządy związane z przewodem pokarmowym'),
  rozdzial(17, 'Układ oddechowy'),
  rozdzial(18, 'Skóra'),
  rozdzial(19, 'Układ moczowy'),
  rozdzial(20, 'Gruczoły wewnątrzwydzielnicze'),
  rozdzial(21, 'Męski układ rozrodczy'),
  rozdzial(22, 'Żeński układ rozrodczy'),
  rozdzial(23, 'Oko i ucho: specjalne narządy zmysłów'),
];

/** Kolokwia i ich rozdziały. Kolokwium, którego rozdziały nie mają jeszcze kart, pokazuje „Brak fiszek”. */
export const KOLOKWIA: Kolokwium[] = [
  { id: 'kol-1', nazwa: 'Kolokwium 1', temat: 'Cytologia', talie: ['rozdz-2', 'rozdz-3'] },
  { id: 'kol-2', nazwa: 'Kolokwium 2', temat: 'Nabłonki', talie: ['rozdz-4'] },
  { id: 'kol-3', nazwa: 'Kolokwium 3', temat: 'Tkanka łączna i tłuszczowa', talie: ['rozdz-5', 'rozdz-6'] },
  { id: 'kol-4', nazwa: 'Kolokwium 4', temat: 'Chrząstka i kości', talie: ['rozdz-7', 'rozdz-8'] },
  { id: 'kol-5', nazwa: 'Kolokwium 5', temat: 'Tkanka mięśniowa', talie: ['rozdz-10'] },
  { id: 'kol-6', nazwa: 'Kolokwium 6', temat: 'Układ krążenia', talie: ['rozdz-11'] },
  { id: 'kol-7', nazwa: 'Kolokwium 7', temat: 'Układ odpornościowy', talie: ['rozdz-14'] },
  { id: 'kol-8', nazwa: 'Kolokwium 8', temat: 'Układ nerwowy, oko i ucho', talie: ['rozdz-9', 'rozdz-23'] },
];

/**
 * Stare identyfikatory talii, które mogą jeszcze być w zakładkach albo w zapisanym postępie.
 * Cytologia była kiedyś jedną talią z rozdziałów 2 i 3; to samo jest teraz całym Kolokwium 1.
 */
export const DAWNE_TALIE: Record<string, string> = { 'rozdz-2-3': 'kol-1' };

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
