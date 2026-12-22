import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Znak } from './Znak';

type PustyProps = { maly?: boolean; className?: string };

/** Pusty stan w miejscu brakującego zdjęcia. */
export function PustyObraz({ maly = false, className = '' }: PustyProps) {
  return (
    <div
      className={`pusty-obraz${maly ? ' pusty-obraz--maly' : ''} ${className}`}
      role="img"
      aria-label="Miejsce na zdjęcie preparatu"
    >
      <Znak rozmiar={maly ? 28 : 56} />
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
  /**
   * „lazy” — plik pobiera się dopiero blisko ekranu. Własny próg zamiast wbudowanego: zdjęcia mają
   * po ok. 0,4 MB, a przeglądarki zaczynają pobierać nawet dwa ekrany wcześniej.
   */
  loading?: 'lazy' | 'eager';
  /** Tylko z „lazy”: czekaj, aż zdjęcie naprawdę wejdzie na ekran. */
  dopieroNaEkranie?: boolean;
  /** Informuje rodzica, czy zdjęcia brakuje (plik nie istnieje lub nie dał się wczytać). */
  onBrak?: (brak: boolean) => void;
  /** Naturalne wymiary wczytanego zdjęcia (do dopasowania okna podglądu). */
  onWymiary?: (szerokosc: number, wysokosc: number) => void;
};

/** Zdjęcie preparatu z obsługą braku pliku (onError → pusty stan). */
export function ZdjeciePreparatu({ src, alt, maly, className, style, loading, dopieroNaEkranie, onBrak, onWymiary }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [brakSrc, setBrakSrc] = useState<string | null>(null);
  const [blisko, setBlisko] = useState(loading !== 'lazy');
  const brak = brakSrc === src;

  useEffect(() => {
    const el = ref.current;
    if (blisko || !el) return;
    const o = new IntersectionObserver((w) => w.some((x) => x.isIntersecting) && setBlisko(true), {
      rootMargin: dopieroNaEkranie ? '-40px 0px' : '300px 0px',
    });
    o.observe(el);
    return () => o.disconnect();
  }, [blisko, dopieroNaEkranie]);

  useEffect(() => {
    onBrak?.(brak);
  }, [brak, onBrak]);

  if (brak) return <PustyObraz maly={maly} />;
  return (
    <img
      ref={ref}
      className={className}
      style={style}
      src={blisko ? src : undefined}
      alt={alt}
      decoding="async"
      draggable={false}
      onLoad={(e) => onWymiary?.(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
      onError={() => setBrakSrc(src)}
    />
  );
}
