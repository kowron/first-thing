import { useEffect, useState, type CSSProperties } from 'react';

/** Puste pole widzenia: okrąg z krzyżem nici i krótką skalą. */
function PolePuste({ maly }: { maly: boolean }) {
  const skala = Array.from({ length: maly ? 11 : 21 }, (_, i) => i);
  return (
    <svg className="pusty-obraz__pole" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="96" fill="var(--papier-jasny)" stroke="var(--linia-mocna)" strokeWidth={maly ? 2 : 1} />
      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--karmin)" strokeWidth={maly ? 1.6 : 0.8} opacity="0.75" />
      <g stroke="var(--tusz)" strokeWidth={maly ? 1.4 : 0.6} opacity="0.4">
        <line x1="100" y1="14" x2="100" y2="186" />
        <line x1="14" y1="100" x2="186" y2="100" />
      </g>
      {!maly && (
        <g stroke="var(--karmin)" opacity="0.8">
          {skala.map((s) => (
            <line key={s} x1={60 + s * 4} x2={60 + s * 4} y1={s % 10 === 0 ? 124 : s % 5 === 0 ? 127 : 129} y2="132" strokeWidth={s % 5 === 0 ? 0.9 : 0.6} />
          ))}
          <line x1="60" x2="140" y1="132" y2="132" strokeWidth="0.7" />
        </g>
      )}
    </svg>
  );
}

type PustyProps = { maly?: boolean; className?: string };

/**
 * Pusty stan w miejscu brakującego zdjęcia: oprawiona, czysta tablica
 * z pustym polem widzenia i podpisem, jak w atlasie czekającym na rycinę.
 */
export function PustyObraz({ maly = false, className = '' }: PustyProps) {
  return (
    <div
      className={`pusty-obraz${maly ? ' pusty-obraz--maly' : ''} ${className}`}
      role="img"
      aria-label="Miejsce na zdjęcie preparatu"
    >
      <PolePuste maly={maly} />
      {!maly && (
        <span className="pusty-obraz__tekst" aria-hidden="true">
          <span className="pusty-obraz__napis">Miejsce na zdjęcie preparatu</span>
          <span className="pusty-obraz__dopisek">pole widzenia czeka na rycinę</span>
        </span>
      )}
    </div>
  );
}

type Props = {
  src: string;
  alt: string;
  /** Miniatura: pusty stan bez napisu. */
  maly?: boolean;
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
  /** Informuje rodzica, czy zdjęcia brakuje (plik nie istnieje lub nie dał się wczytać). */
  onBrak?: (brak: boolean) => void;
};

/** Zdjęcie preparatu z obsługą braku pliku (onError → pusty stan). */
export function ZdjeciePreparatu({ src, alt, maly, className, style, loading, onBrak }: Props) {
  const [brakSrc, setBrakSrc] = useState<string | null>(null);
  const brak = brakSrc === src;

  useEffect(() => {
    onBrak?.(brak);
  }, [brak, onBrak]);

  if (brak) return <PustyObraz maly={maly} />;
  return (
    <img
      className={className}
      style={style}
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
      onError={() => setBrakSrc(src)}
    />
  );
}
