/** Źródła treści i zdjęć. Jedyne miejsce z danymi bibliograficznymi: notka na Starcie i podpisy zdjęć biorą je stąd. */
export type OpisZrodla = {
  /** Krótka forma pod zdjęcie albo na kartę. */
  krotko: string;
  /** Pełny opis bibliograficzny, bez licencji i bez kropki na końcu. */
  pelny: string;
  licencja?: { nazwa: string; adres: string };
};

export const ZRODLA = {
  fiszki: {
    krotko: 'Junqueira, wyd.\u00a0XV',
    pelny:
      '„Junqueira. Histologia. Podręcznik i\u00a0atlas”, A.L.\u00a0Mescher, wyd.\u00a0XV, red. wyd. pol. Z.\u00a0Kmieć i\u00a0R.\u00a0Wiaderkiewicz, Edra Urban & Partner, Wrocław 2020',
  },
  zdjecia: {
    krotko: 'Brzozowa-Zasada i\u00a0in., 2023',
    pelny:
      'M.\u00a0Brzozowa-Zasada, M.\u00a0Michalski, Ł.\u00a0Mielańczyk, A.\u00a0Piecuch, „Przewodnik do ćwiczeń z\u00a0histologii. Semestr\u00a0I”, wyd.\u00a0I, Śląski Uniwersytet Medyczny w\u00a0Katowicach, Katowice 2023',
    licencja: { nazwa: 'CC\u00a0BY\u00a04.0', adres: 'https://creativecommons.org/licenses/by/4.0/deed.pl' },
  },
} satisfies Record<string, OpisZrodla>;
