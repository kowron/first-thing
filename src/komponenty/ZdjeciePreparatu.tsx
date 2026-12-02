import { useEffect, useState, type CSSProperties } from 'react';

/** Mała ikona szkiełka w obrysie — używana w pustym stanie. */
function IkonaZdjecia({ rozmiar }: { rozmiar: number }) {
  return (
    <svg width={rozmiar} height={rozmiar} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="M4 17l4.5-4.5 3.5 3.5 2.5-2.5L20 18" />
    </svg>
  );
}

type PustyProps = { maly?: boolean; className?: string };

/**
 * Spokojny pusty stan w miejscu brakującego zdjęcia:
 * płaskie tło, przerywana ramka, ikona i (w dużym wariancie) napis.
 */
export function PustyObraz({ maly = false, className = '' }: PustyProps) {
  return (
    <div
      className={`pusty-obraz${maly ? ' pusty-obraz--maly' : ''} ${className}`}
      role="img"
      aria-label="Miejsce na zdjęcie preparatu"
    >
      <span className="pusty-obraz__ikona">
        <IkonaZdjecia rozmiar={maly ? 20 : 32} />
      </span>
      {!maly && <span className="pusty-obraz__tekst">Miejsce na zdjęcie preparatu</span>}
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
