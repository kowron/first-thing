/** Po ilu innych kartach wraca karta oznaczona „jeszcze nie”. */
export const POWROT_MIN = 4;
export const POWROT_MAKS = 8;

/**
 * Kolejka rundy po odpowiedzi na pierwszą kartę. „Umiem” zdejmuje kartę z rundy, „jeszcze nie”
 * wkłada ją z powrotem po 4–8 innych, a gdy zostało ich mniej — na koniec. Runda trwa, dopóki
 * kolejka nie jest pusta, więc kończy się dopiero wtedy, gdy każda karta dostała „umiem”.
 */
export function poOdpowiedzi<K>(kolejka: readonly K[], umiem: boolean, los: () => number = Math.random): K[] {
  const [pierwsza, ...reszta] = kolejka;
  if (umiem || kolejka.length === 0) return reszta;
  const odstep = POWROT_MIN + Math.floor(los() * (POWROT_MAKS - POWROT_MIN + 1));
  const miejsce = Math.min(odstep, reszta.length);
  return [...reszta.slice(0, miejsce), pierwsza, ...reszta.slice(miejsce)];
}
