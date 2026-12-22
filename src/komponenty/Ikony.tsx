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

/** Rozpoznawanie: sześciokątne szkiełko z punktem, na który patrzysz. */
export const IkonaRozpoznawanie = (p: P) => (
  <Ikona {...p}>
    <path d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z" />
    <circle cx="12" cy="12" r="2.7" fill="currentColor" stroke="none" />
  </Ikona>
);

/** Fiszki: karta na karcie. */
export const IkonaFiszki = (p: P) => (
  <Ikona {...p}>
    <rect x="4" y="6.5" width="10.5" height="14" rx="2" transform="rotate(-8 9 13)" />
    <path d="M12.5 3.9l5.6 1.3a2 2 0 011.5 2.4l-2.3 9.9a2 2 0 01-1 1.3" />
  </Ikona>
);

/** Atlas: zdjęcia w rzędach. */
export const IkonaAtlas = (p: P) => (
  <Ikona {...p}>
    <rect x="3.5" y="4.5" width="17" height="8" rx="1.8" />
    <rect x="3.5" y="15.5" width="7.2" height="4.5" rx="1.4" />
    <rect x="13.3" y="15.5" width="7.2" height="4.5" rx="1.4" />
  </Ikona>
);

/** Postęp: szkiełka, które przybywają. */
export const IkonaPostep = (p: P) => (
  <Ikona {...p}>
    <path d="M12 3.4l4.1 2.4v4.7L12 12.9l-4.1-2.4V5.8zM7.9 10.5l4.1 2.4v4.7L7.9 20l-4.1-2.4v-4.7z" fill="currentColor" stroke="none" opacity=".95" />
    <path d="M16.1 10.9l3.8 2.2v4.3l-3.8 2.2-3.8-2.2v-4.3z" />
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
