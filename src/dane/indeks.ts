import { PREPARATY } from './preparaty';
import { ZAJECIA } from './zajecia';
import type { Obraz, Preparat } from './typy';
import { NAZWY_ZRODEL } from './typy';

export const PREPARATY_PO_ID = new Map(PREPARATY.map((p) => [p.id, p]));

export function preparat(id: string): Preparat | undefined {
  return PREPARATY_PO_ID.get(id);
}

export function preparatyZajec(nr: number): Preparat[] {
  return PREPARATY.filter((p) => p.zajecia === nr);
}

export function tytulZajec(nr: number): string {
  return ZAJECIA.find((z) => z.nr === nr)?.tytul ?? '';
}

export const GRUPY = [...new Set(PREPARATY.map((p) => p.grupa))];

export const CZY_DEMO = PREPARATY.some((p) => p.demo);

/** Adres obrazu w public/preparaty/ — działa przy `base: './'`. */
export function adresObrazu(obraz: Obraz): string {
  return `${import.meta.env.BASE_URL}preparaty/${obraz.plik}`;
}

export function podpisZrodla(obraz: Obraz): string {
  return [NAZWY_ZRODEL[obraz.zrodlo], obraz.opis, obraz.powiekszenie].filter(Boolean).join(' · ');
}
