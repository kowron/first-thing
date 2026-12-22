import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { BOK_MINIATURY } from '../dane/wersje';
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
  /** Mniejszy plik tego samego zdjęcia. Użyty, gdy wystarcza na szerokość, w jakiej zdjęcie jest pokazane. */
  mini?: string;
  /** Zdjęcie, które zastąpi `src`, gdyby nie dało się go wczytać. */
  zapas?: string;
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

/** Miniaturę wolno lekko powiększyć: na tak małym obrazie tego nie widać. */
const wystarczyMini = (el: HTMLElement) =>
  el.clientWidth * Math.min(2, window.devicePixelRatio || 1) <= BOK_MINIATURY * 1.5;

/** Zdjęcie preparatu z obsługą braku pliku (onError → kolejna wersja, na końcu pusty stan). */
export function ZdjeciePreparatu({ src, mini, zapas, alt, maly, className, style, loading, dopieroNaEkranie, onBrak, onWymiary }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [zepsute, setZepsute] = useState<string[]>([]);
  // Z miniaturą adres wybiera się dopiero, gdy znana jest szerokość na stronie.
  const [blisko, setBlisko] = useState(loading !== 'lazy' && !mini);
  const [male, setMale] = useState(false);
  const adres = [male ? mini : undefined, src, zapas].find((a) => a && !zepsute.includes(a));
  const brak = adres === undefined;

  useLayoutEffect(() => {
    const el = ref.current;
    if (blisko || loading === 'lazy' || !el) return;
    setMale(wystarczyMini(el));
    setBlisko(true);
  }, [blisko, loading]);

  useEffect(() => {
    const el = ref.current;
    if (blisko || loading !== 'lazy' || !el) return;
    const o = new IntersectionObserver(
      (w) => {
        if (!w.some((x) => x.isIntersecting)) return;
        setMale(wystarczyMini(el));
        setBlisko(true);
      },
      { rootMargin: dopieroNaEkranie ? '-40px 0px' : '300px 0px' },
    );
    o.observe(el);
    return () => o.disconnect();
  }, [blisko, loading, dopieroNaEkranie]);

  useEffect(() => {
    onBrak?.(brak);
  }, [brak, onBrak]);

  if (brak) return <PustyObraz maly={maly} />;
  return (
    <img
      ref={ref}
      className={className}
      style={style}
      src={blisko ? adres : undefined}
      alt={alt}
      decoding="async"
      draggable={false}
      onLoad={(e) => onWymiary?.(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
      onError={() => adres && setZepsute((z) => (z.includes(adres) ? z : [...z, adres]))}
    />
  );
}
