import type { Kategoria } from '../logika/postep';

const KOLOR_PLAMKI: Record<Kategoria, string> = {
  nowy: 'var(--linia)',
  nauka: 'var(--alcjan)',
  opanowany: 'var(--trichrom)',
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

/** Mały znacznik stanu: szkiełko 3:1 z matową etykietą i plamką w kolorze opanowania. */
export function Szkielko({ stan, blad, szerokosc = 42, etykieta }: Props) {
  const opis = etykieta ? `${etykieta} — ${OPIS_STANU[stan]}${blad ? ', ostatnio błąd' : ''}` : undefined;
  return (
    <svg
      className="szkielko"
      width={szerokosc}
      height={szerokosc / 3}
      viewBox="0 0 60 20"
      role={opis ? 'img' : undefined}
      aria-label={opis}
      aria-hidden={opis ? undefined : true}
    >
      {opis && <title>{opis}</title>}
      <rect x="0.75" y="0.75" width="58.5" height="18.5" rx="3" fill="#FFFFFF" stroke="#E2D8E0" strokeWidth="1.5" />
      <rect x="3" y="3" width="15" height="14" rx="1.6" fill="#F1EBF0" />
      <rect x="22" y="2.6" width="34.5" height="14.8" rx="1.2" fill="#FBF8FA" stroke="#EFE8EE" strokeWidth="0.8" />
      <ellipse
        cx="39.2"
        cy="10"
        rx="7.4"
        ry="5.6"
        fill={KOLOR_PLAMKI[stan]}
        stroke={stan === 'nowy' ? '#DDD2DA' : 'none'}
        strokeWidth="0.8"
      />
      {blad && <circle cx="53.2" cy="5.2" r="2.6" fill="var(--koral)" stroke="#FFFFFF" strokeWidth="1" />}
    </svg>
  );
}

/** Logo: szkiełko i napis „Szkiełko”. */
export function Logo() {
  return (
    <span className="logo">
      <svg width="46" height="16" viewBox="0 0 60 20" aria-hidden="true">
        <rect x="0.75" y="0.75" width="58.5" height="18.5" rx="3.5" fill="#FFFFFF" stroke="#D9CCE8" strokeWidth="1.5" />
        <rect x="3.2" y="3.2" width="14.5" height="13.6" rx="1.8" fill="#EFEBFB" />
        <ellipse cx="39" cy="10" rx="8.2" ry="6" fill="#F0709B" opacity="0.85" />
        <ellipse cx="41.5" cy="9" rx="4.6" ry="3.6" fill="#6A52C7" opacity="0.8" />
      </svg>
      <span className="logo__napis">Szkiełko</span>
    </span>
  );
}
