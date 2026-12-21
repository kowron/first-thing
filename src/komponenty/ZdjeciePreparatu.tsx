import { useEffect, useState, type CSSProperties } from 'react';
import { Znak } from './Znak';

type PustyProps = { maly?: boolean; className?: string };

/** Pusty stan w miejscu brakującego zdjęcia: puste szkiełko na stoliku. */
export function PustyObraz({ maly = false, className = '' }: PustyProps) {
  return (
    <div
      className={`pusty-obraz${maly ? ' pusty-obraz--maly' : ''} ${className}`}
      role="img"
      aria-label="Miejsce na zdjęcie preparatu"
    >
      <Znak szerokosc={maly ? 34 : 64} />
      {!maly && (
        <span className="pusty-obraz__tekst" aria-hidden="true">
          Miejsce na zdjęcie preparatu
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
  /** Naturalne wymiary wczytanego zdjęcia (do dopasowania okna podglądu). */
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
