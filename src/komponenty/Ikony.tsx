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
      strokeWidth={1.6}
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
export const IkonaGraj = (p: P) => (
  <Ikona {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="5" strokeWidth={1} />
    <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
  </Ikona>
);
export const IkonaAtlas = (p: P) => (
  <Ikona {...p}>
    <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
    <path d="M12 6.5v13" />
  </Ikona>
);
export const IkonaStrzalka = (p: P) => (
  <Ikona {...p}>
    <path d="M4 12h15M14 6.5l5.5 5.5-5.5 5.5" />
  </Ikona>
);
export const IkonaPostep = (p: P) => (
  <Ikona {...p}>
    <path d="M5 19V13M12 19V8M19 19V4.5" />
  </Ikona>
);
export const IkonaSeria = (p: P) => (
  <Ikona {...p}>
    <path
      d="M12 3.5l2.35 4.9 5.15.65-3.8 3.6.95 5.1L12 15.3l-4.65 2.45.95-5.1-3.8-3.6 5.15-.65z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.2}
    />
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
