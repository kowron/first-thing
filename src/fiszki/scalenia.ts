import type { PostepFiszek, PostepTalii } from './postep';

/**
 * Przenosi postęp ze starych kart na karty, które je zastąpiły. Scalona karta jest umiana tylko
 * wtedy, gdy umiane były wszystkie jej części; gdy choć przy jednej było „jeszcze nie”, też jest
 * „jeszcze nie”. Stare klucze znikają, więc drugie wywołanie niczego już nie zmienia.
 */
export function przeniesScalone(
  postep: PostepFiszek,
  scalenia: readonly (readonly [number, readonly number[]])[],
): PostepFiszek {
  const umiane = new Set(Object.values(postep.talie).flatMap((t) => t.umiem));
  const nie = new Set(Object.values(postep.talie).flatMap((t) => t.nie ?? []));
  if (umiane.size === 0 && nie.size === 0) return postep;
  /** Stary klucz → nowy klucz i to, na której liście ma stanąć (brak = karta do nauki od nowa). */
  const zamiana = new Map<string, { nowy: string; lista?: 'umiem' | 'nie' }>();
  for (const [nowyKlucz, stareKlucze] of scalenia) {
    const nowy = String(nowyKlucz);
    const stare = stareKlucze.map(String);
    if (!stare.some((k) => umiane.has(k) || nie.has(k))) continue;
    const lista = umiane.has(nowy) || nie.has(nowy) ? undefined
      : stare.every((k) => umiane.has(k)) ? 'umiem'
      : stare.some((k) => nie.has(k)) ? 'nie'
      : undefined;
    for (const k of stare) zamiana.set(k, { nowy, lista });
  }
  if (zamiana.size === 0) return postep;
  const talie: Record<string, PostepTalii> = {};
  for (const [id, t] of Object.entries(postep.talie)) {
    const wszystkie = [...t.umiem, ...(t.nie ?? [])];
    const przeniesione = (lista: 'umiem' | 'nie') =>
      wszystkie.flatMap((k) => (zamiana.get(k)?.lista === lista ? [zamiana.get(k)!.nowy] : []));
    const zostaja = (klucze: readonly string[]) => klucze.filter((k) => !zamiana.has(k));
    const nowa: PostepTalii = { umiem: [...new Set([...zostaja(t.umiem), ...przeniesione('umiem')])] };
    const noweNie = [...new Set([...zostaja(t.nie ?? []), ...przeniesione('nie')])];
    if (noweNie.length) nowa.nie = noweNie;
    if (t.ostatnio !== undefined) nowa.ostatnio = t.ostatnio;
    talie[id] = nowa;
  }
  return { ...postep, talie };
}

/**
 * Odwrotny kierunek: karta, którą później znów rozdzielono. Kto umiał całą, umie jej części
 * („jeszcze nie” też przechodzi na wszystkie). Wywołuj przed `przeniesScalone`.
 */
export function przeniesRozlaczone(
  postep: PostepFiszek,
  rozlaczone: readonly (readonly [number, readonly number[]])[],
): PostepFiszek {
  const czesci = new Map(rozlaczone.map(([stary, nowe]) => [String(stary), nowe.map(String)]));
  const dotyczy = (klucze: readonly string[] | undefined) => (klucze ?? []).some((k) => czesci.has(k));
  if (!Object.values(postep.talie).some((t) => dotyczy(t.umiem) || dotyczy(t.nie))) return postep;
  const talie: Record<string, PostepTalii> = {};
  for (const [id, t] of Object.entries(postep.talie)) {
    const rozwin = (klucze: readonly string[]) => klucze.flatMap((k) => czesci.get(k) ?? [k]);
    const nie = [...new Set(rozwin(t.nie ?? []))];
    const zbiorNie = new Set(nie);
    const nowa: PostepTalii = { umiem: [...new Set(rozwin(t.umiem))].filter((k) => !zbiorNie.has(k)) };
    if (nie.length) nowa.nie = nie;
    if (t.ostatnio !== undefined) nowa.ostatnio = t.ostatnio;
    talie[id] = nowa;
  }
  return { ...postep, talie };
}
