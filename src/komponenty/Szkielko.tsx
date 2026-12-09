import type { Kategoria } from '../logika/postep';

const KOLOR_PLAMKI: Record<Kategoria, string> = {
  nowy: 'transparent',
  nauka: 'var(--zloto)',
  opanowany: 'var(--zielen)',
};

const OPIS_STANU: Record<Kategoria, string> = {
  nowy: 'nowy',
  nauka: 'w nauce',
  opanowany: 'opanowany',
};

type Props = {
  stan: Kategoria;
  blad?: boolean;
  /** Szerokość w px (proporcje 3:1). */
  szerokosc?: number;
  /** Tekst dla czytników ekranu; bez niego szkiełko jest dekoracyjne. */
  etykieta?: string;
};

/**
 * Mały znacznik stanu rysowany cienką kreską: szkiełko 3:1 z etykietą
 * i okrągłą plamką atramentu w kolorze opanowania.
 */
export function Szkielko({ stan, blad, szerokosc = 42, etykieta }: Props) {
  const opis = etykieta ? `${etykieta} — ${OPIS_STANU[stan]}${blad ? ', ostatnio błąd' : ''}` : undefined;
  return (
    <svg
      className={`szkielko szkielko--${stan}`}
      width={szerokosc}
      height={szerokosc / 3}
      viewBox="0 0 60 20"
      role={opis ? 'img' : undefined}
      aria-label={opis}
      aria-hidden={opis ? undefined : true}
    >
      {opis && <title>{opis}</title>}
      <rect x="0.6" y="0.6" width="58.8" height="18.8" fill="var(--papier-jasny)" stroke="var(--linia-mocna)" strokeWidth="1.2" />
      <rect x="3" y="3" width="13" height="14" fill="var(--papier-3)" />
      <path d="M5 7h9M5 10h6M5 13h8" stroke="var(--linia-mocna)" strokeWidth="0.9" />
      <circle
        cx="38"
        cy="10"
        r="5.6"
        fill={KOLOR_PLAMKI[stan]}
        stroke={stan === 'nowy' ? 'var(--linia-mocna)' : 'none'}
        strokeWidth="0.9"
        strokeDasharray={stan === 'nowy' ? '1.6 1.4' : undefined}
      />
      {blad && <circle cx="53.5" cy="5.6" r="2.7" fill="var(--karmin)" />}
    </svg>
  );
}

/** Znak okularu: okrąg z krzyżem nici. */
export function ZnakOkularu({ rozmiar = 26 }: { rozmiar?: number }) {
  return (
    <svg className="logo__znak" width={rozmiar} height={rozmiar} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="0.8" />
      <path d="M16 6.5v19M6.5 16h19" stroke="var(--tusz)" strokeWidth="0.8" />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Logo: znak okularu i napis „Szkiełko” kursywą. */
export function Logo() {
  return (
    <span className="logo">
      <ZnakOkularu />
      <span className="logo__napis">Szkiełko</span>
    </span>
  );
}
