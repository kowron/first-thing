import type { Obraz } from './typy';

/**
 * Dwie dodatkowe wersje zdjęć, z tymi samymi ścieżkami co w public/preparaty/:
 *  - public/preparaty-pytania/ — te same wymiary, zamalowany tekst podpisów, które zdradzają odpowiedź;
 *  - public/preparaty-mini/ — wszystkie zdjęcia z podpisami, dłuższy bok 480 px.
 * Gdy pliku brakuje, ekran pokazuje oryginał.
 */

/** Dłuższy bok miniatury w px. */
export const BOK_MINIATURY = 480;

/** Zdjęcia, które mają wersję do pytania: id preparatu → numery plików. Reszta nie ma zdradzających podpisów. */
const Z_WERSJA_DO_PYTANIA: Record<string, readonly number[]> = {
  'aorta-wlokna-sprezyste': [1, 3],
  'cialko-blaszkowate-vatera-pacciniego': [1, 3],
  'grasica-inwolucyjna': [1, 2, 3],
  grasica: [1, 3],
  'kora-mozdzku': [1, 2, 3],
  'kora-mozgu': [1, 2, 3, 4],
  'kostnienie-na-podlozu-chrzestnym': [1, 2, 3],
  'kostnienie-na-podlozu-lacznotkankowym': [1, 3],
  'krew-czlowieka': [1, 3],
  'krew-zaby': [2, 3],
  migdalek: [1, 2, 3],
  'nablonek-jednowarstwowy-szescienny': [1, 3],
  'nablonek-jednowarstwowy-walcowaty': [1, 3],
  'nablonek-wielorzedowy': [1, 3],
  'nablonek-wielowarstwowy-plaski': [1, 3],
  'nablonek-wielowarstwowy-szescienny': [1, 3],
  oko: [1, 2, 3],
  'pien-nerwowy': [1, 2, 3],
  powieka: [1, 2, 3],
  'rdzen-kregowy': [1, 2, 3, 4, 5, 6],
  sledziona: [1, 2],
  'tkanka-chrzestna-szklista': [1, 2],
  'tkanka-embrionalna-dojrzala': [1, 2],
  'tkanka-kostna-szlif-podluzny': [1, 2],
  'tkanka-miesniowa-gladka': [1, 3],
  'tkanka-miesniowa-poprzecznie-prazkowana-serca': [1, 3],
  'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa': [1, 4, 5],
  'tkanka-tluszczowa-brunatna': [1, 2],
  'tkanka-tluszczowa-zolta': [1, 2],
  'uklad-bodzco-przewodzacy-serca': [1, 3],
  'wezel-chlonny': [1, 2, 3],
  'wrzeciono-miesniowe': [1, 3],
  'zyla-i-tetnica': [1, 3, 4],
};

export function maWersjeDoPytania(plik: string): boolean {
  const [id, nazwa = ''] = plik.split('/');
  return /^\d+\.jpg$/.test(nazwa) && (Z_WERSJA_DO_PYTANIA[id]?.includes(parseInt(nazwa, 10)) ?? false);
}

/** Zdjęcie bez zdradzających podpisów; `undefined`, gdy oryginał ich nie ma. */
export function adresDoPytania(obraz: Obraz): string | undefined {
  return maWersjeDoPytania(obraz.plik) ? `${import.meta.env.BASE_URL}preparaty-pytania/${obraz.plik}` : undefined;
}

export function adresMiniatury(obraz: Obraz): string {
  return `${import.meta.env.BASE_URL}preparaty-mini/${obraz.plik}`;
}
