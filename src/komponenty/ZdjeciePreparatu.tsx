import { useEffect, useState, type CSSProperties } from 'react';

/** Puste pole widzenia: krąg z cienką obwódką i krótką podziałką okularu. */
function PolePuste({ maly }: { maly: boolean }) {
  const skala = Array.from({ length: 21 }, (_, i) => i);
  return (
    <svg className="pusty-obraz__pole" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="97" fill="none" stroke="var(--linia-mocna)" strokeWidth={maly ? 2.2 : 1} />
      <circle cx="100" cy="100" r="91" fill="none" stroke="var(--karmin)" strokeWidth={maly ? 1.8 : 0.7} opacity="0.55" />
      {!maly && (
        <g stroke="var(--karmin)" opacity="0.75">
          {skala.map((s) => (
            <line
              key={s}
              x1={60 + s * 4}
              x2={60 + s * 4}
              y1={s % 10 === 0 ? 92 : s % 5 === 0 ? 95 : 97}
              y2="100"
              strokeWidth={s % 5 === 0 ? 0.9 : 0.6}
            />
          ))}
          <line x1="60" x2="140" y1="100" y2="100" strokeWidth="0.7" />
        </g>
      )}
    </svg>
  );
}

type PustyProps = { maly?: boolean; className?: string };

/**
 * Pusty stan w miejscu brakującego zdjęcia: krąg światła na matowym papierze,
 * jak pole widzenia przed włożeniem preparatu.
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
  /** Naturalne wymiary wczytanego zdjęcia (do dopasowania okna tablicy). */
  onWymiary?: (szerokosc: number, wysokosc: number) => void;
};

/** Zdjęcie preparatu z obsługą braku pliku (onError → pusty stan). */
export function ZdjeciePreparatu({ src, alt, maly, className, style, loading, onBrak, onWymiary }: Props) {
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
      decoding="async"
      draggable={false}
      onLoad={(e) => onWymiary?.(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
      onError={() => setBrakSrc(src)}
    />
  );
}
