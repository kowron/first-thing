import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { rozmiar?: number };

function Ikona({ rozmiar = 20, children, ...reszta }: P) {
  return (
    <svg
      width={rozmiar}
      height={rozmiar}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...reszta}
    >
      {children}
    </svg>
  );
}

/** Rozpoznawanie: narożniki kadru z punktem ostrości. */
export const IkonaRozpoznawanie = (p: P) => (
  <Ikona {...p}>
    <path d="M4 8.5V5.5A1.5 1.5 0 015.5 4h3M15.5 4h3A1.5 1.5 0 0120 5.5v3M20 15.5v3a1.5 1.5 0 01-1.5 1.5h-3M8.5 20h-3A1.5 1.5 0 014 18.5v-3" />
    <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
  </Ikona>
);

/** Fiszki: dwie karty, jedna na drugiej. */
export const IkonaFiszki = (p: P) => (
  <Ikona {...p}>
    <rect x="3.5" y="7.5" width="13" height="12" rx="1.5" />
    <path d="M7.5 4.5h11a2 2 0 012 2v9" />
  </Ikona>
);

/** Atlas: siatka preparatów. */
export const IkonaAtlas = (p: P) => (
  <Ikona {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1" />
    <rect x="13" y="4" width="7" height="7" rx="1" />
    <rect x="4" y="13" width="7" height="7" rx="1" />
    <rect x="13" y="13" width="7" height="7" rx="1" />
  </Ikona>
);

/** Postęp: trzy kreski rosnące jak ostrość. */
export const IkonaPostep = (p: P) => (
  <Ikona {...p}>
    <path d="M5 19.5v-5M12 19.5V9.5M19 19.5V4.5" />
  </Ikona>
);

export const IkonaZamknij = (p: P) => (
  <Ikona {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Ikona>
);
export const IkonaPtaszek = (p: P) => (
  <Ikona {...p}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </Ikona>
);
export const IkonaPlus = (p: P) => (
  <Ikona {...p}>
    <path d="M12 5v14M5 12h14" />
  </Ikona>
);
export const IkonaMinus = (p: P) => (
  <Ikona {...p}>
    <path d="M5 12h14" />
  </Ikona>
);
export const IkonaDopasuj = (p: P) => (
  <Ikona {...p}>
    <path d="M4 9V5.5A1.5 1.5 0 015.5 4H9M15 4h3.5A1.5 1.5 0 0120 5.5V9M20 15v3.5a1.5 1.5 0 01-1.5 1.5H15M9 20H5.5A1.5 1.5 0 014 18.5V15" />
  </Ikona>
);
export const IkonaSzukaj = (p: P) => (
  <Ikona {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2" />
  </Ikona>
);
export const IkonaWstecz = (p: P) => (
  <Ikona {...p}>
    <path d="M14.5 6l-6 6 6 6" />
  </Ikona>
);
export const IkonaDalej = (p: P) => (
  <Ikona {...p}>
    <path d="M9.5 6l6 6-6 6" />
  </Ikona>
);
export const IkonaPowtorz = (p: P) => (
  <Ikona {...p}>
    <path d="M4.5 12a7.5 7.5 0 0113-5.1L19.5 9M19.5 4.5V9H15" />
    <path d="M19.5 12a7.5 7.5 0 01-13 5.1L4.5 15M4.5 19.5V15H9" />
  </Ikona>
);
export const IkonaOko = (p: P) => (
  <Ikona {...p}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </Ikona>
);
/** Odwracanie karty: łuk ze strzałką. */
export const IkonaObroc = (p: P) => (
  <Ikona {...p}>
    <path d="M4.5 13.5a7.5 7.5 0 0012.9 3.4M19.5 10.5A7.5 7.5 0 006.6 7.1" />
    <path d="M17.6 20.6l-.2-3.7 3.7-.2M6.4 3.4l.2 3.7-3.7.2" />
  </Ikona>
);
