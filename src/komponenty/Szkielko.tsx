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
 * Mały znacznik stanu: szkiełko podstawowe 3:1 z matową etykietą, szkiełkiem
 * nakrywkowym i okrągłą plamką atramentu w kolorze opanowania.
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
      <rect x="0.6" y="0.6" width="58.8" height="18.8" rx="1.4" fill="var(--papier-jasny)" stroke="var(--tusz-3)" strokeWidth="0.9" />
      <rect x="2.6" y="2.6" width="14" height="14.8" rx="0.6" fill="var(--papier-3)" />
      <path d="M4.6 6.6h10M4.6 9.6h7M4.6 12.6h9" stroke="var(--linia-mocna)" strokeWidth="0.8" />
      <rect x="25" y="2.4" width="26" height="15.2" fill="none" stroke="var(--linia)" strokeWidth="0.7" />
      <circle
        cx="38"
        cy="10"
        r="5.4"
        fill={KOLOR_PLAMKI[stan]}
        stroke={stan === 'nowy' ? 'var(--tusz-3)' : 'none'}
        strokeWidth="0.8"
        strokeDasharray={stan === 'nowy' ? '1.5 1.5' : undefined}
      />
      {blad && <circle cx="54.6" cy="5.2" r="2.6" fill="var(--karmin)" stroke="var(--papier-jasny)" strokeWidth="0.8" />}
    </svg>
  );
}

/** Podziałka mikrometru okularowego: dziewięć kresek, co czwarta najdłuższa. */
const MIKROMETR =
  'M6.4 16h19.2' +
  Array.from({ length: 9 }, (_, i) => `M${(7 + i * 2.25).toFixed(2)} 16v-${i % 4 === 0 ? 3.4 : i % 2 === 0 ? 2.3 : 1.4}`).join('');

/** Znak: pole widzenia okularu z mikrometrem — obrót o ćwierć przy najechaniu. */
export function ZnakOkularu({ rozmiar = 30 }: { rozmiar?: number }) {
  return (
    <svg className="logo__znak" width={rozmiar} height={rozmiar} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14.6" fill="var(--karmin-mgla)" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="11.6" fill="var(--papier-jasny)" stroke="currentColor" strokeWidth="0.6" />
      <path d={MIKROMETR} stroke="var(--tusz)" strokeWidth="0.75" strokeLinecap="round" fill="none" />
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
