import type { CSSProperties } from 'react';
import { napisTalii } from '../fiszki/opis';
import type { Talia } from '../fiszki/talie';
import { barwaTalii, wzorKarty, wzorTalii, type Wzor as OpisWzoru } from '../wzory/katalog';
import { Szkielko } from '../wzory/Szkielko';
import { Wzor } from '../wzory/Wzor';
import './Karty.css';

/** Ile krawędzi kart widać pod wierzchnią: gruba talia wygląda na grubą. */
const grubosc = (kart: number) => Math.max(1, Math.min(8, Math.round(kart / 24)));

/** Krawędzie kart pod spodem jako kolejne cienie: ostre także wtedy, gdy talia leży krzywo. */
export function krawedzie(ile: number): CSSProperties {
  const cien = Array.from({ length: ile }, (_, i) => `0 ${i * 2 + 1.4}px #c3dfc9, 0 ${i * 2 + 2}px #fff`);
  return { '--krawedzie': cien.join(', ') || '0 0 transparent', '--g': `${ile * 2}px` } as CSSProperties;
}

type Props = {
  wzor: OpisWzoru;
  /** Napis na sześciokątnej tabliczce pośrodku. */
  numer?: string;
  /** Liczba kart w talii (0 — pojedyncza karta). */
  kart?: number;
  barwa?: string;
  /** Okres wzoru w px; bez niego z opisu wzoru. */
  okres?: number;
  kreci?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Rewers karty albo cała talia widziana z góry: wzór w białym obrzeżu, opcjonalnie z numerem. */
export function Rewers({ wzor, numer, kart = 0, barwa, okres, kreci, className = '', style }: Props) {
  return (
    <span
      className={`rewers${kart ? ' rewers--talia' : ''} ${className}`}
      style={
        { ...(kart ? krawedzie(grubosc(kart)) : null), ...(barwa ? { '--barwa': barwa } : null), ...style } as CSSProperties
      }
      aria-hidden="true"
    >
      <span className="rewers__lico">
        <span className="rewers__wzor">
          <Wzor wzor={wzor} okres={okres} kreci={kreci} />
        </span>
        {numer && <span className={`rewers__numer${numer.length > 2 ? ' rewers__numer--dlugi' : ''}`}>{numer}</span>}
      </span>
    </span>
  );
}

/**
 * Wierzch talii. Pytania leżą rewersem do góry (wzór i numer rozdziału), a talie zdjęć awersem,
 * jak as: jedno duże szkiełko na białej karcie i numer ćwiczenia w rogach.
 */
export function WierzchTalii({
  talia,
  className = '',
  kreci = true,
}: {
  talia: Talia;
  className?: string;
  kreci?: boolean;
}) {
  if (talia.rodzaj === 'tekst') {
    return (
      <Rewers
        wzor={wzorTalii(talia)}
        numer={napisTalii(talia)}
        kart={talia.karty.length}
        barwa={barwaTalii(talia)}
        kreci={kreci}
        className={className}
      />
    );
  }
  return (
    <span
      className={`rewers rewers--talia ${className}`}
      style={{ ...krawedzie(grubosc(talia.karty.length)), '--barwa': barwaTalii(talia) } as CSSProperties}
      aria-hidden="true"
    >
      <span className="rewers__lico as">
        <span className="as__numer">{talia.zajecia}</span>
        <Szkielko wzor={wzorTalii(talia)} kreci={kreci} />
        <span className="as__numer as__numer--dolny">{talia.zajecia}</span>
      </span>
    </span>
  );
}

const MIEJSCA = [-3, -2, -1, 0, 1, 2, 3];

/** Talia rozłożona w ręce: do siedmiu kart, każda ze swoim własnym wzorem. Sama ozdoba. */
export function Wachlarz({ talia, karty }: { talia: Talia; karty?: string[] }) {
  const ids = karty ?? MIEJSCA.map((i) => `wachlarz${i}`);
  const krok = Math.max(1, ids.length / MIEJSCA.length);
  const wybrane = MIEJSCA.map((_, i) => ids[Math.floor(i * krok)]).filter((id) => id !== undefined);
  return (
    <span className="wachlarz" aria-hidden="true">
      {wybrane.map((id, i) => (
        <Rewers
          key={id}
          wzor={wzorKarty(talia, id)}
          barwa={barwaTalii(talia)}
          className="wachlarz__karta"
          style={{ '--i': i - (wybrane.length - 1) / 2 } as CSSProperties}
        />
      ))}
    </span>
  );
}
