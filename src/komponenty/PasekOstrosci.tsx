import type { CSSProperties } from 'react';
import { adresObrazu, preparatyZajec } from '../dane/indeks';
import { ZAJECIA } from '../dane/zajecia';
import { stanPreparatu, type Postep } from '../logika/postep';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

type Props = {
  postep: Postep;
  /** Tylko te ćwiczenia (domyślnie wszystkie). */
  zajecia?: number[];
  /** Numer ćwiczenia pod każdą grupą. */
  numery?: boolean;
  className?: string;
};

/**
 * Pasek ostrości: jeden wąski wycinek zdjęcia na każdy preparat, pogrupowane według ćwiczeń.
 * Ostrość wycinka to poziom opanowania (0 — rozmyty, 3 — ostry). Dekoracyjny dla czytnika
 * ekranu — obok zawsze stoi zdanie z liczbami.
 */
export function PasekOstrosci({ postep, zajecia, numery = false, className = '' }: Props) {
  const grupy = ZAJECIA.filter((z) => !zajecia || zajecia.includes(z.nr))
    .map((z) => ({ nr: z.nr, prep: preparatyZajec(z.nr) }))
    .filter((g) => g.prep.length > 0);

  return (
    <div className={`pasek-ostrosci ${className}`} aria-hidden="true">
      {grupy.map((g) => (
        <span
          key={g.nr}
          className="pasek-ostrosci__grupa"
          style={{ flexGrow: g.prep.length, '--n': g.prep.length } as CSSProperties}
        >
          <span className="pasek-ostrosci__plastry">
            {g.prep.map((p) => (
              <span key={p.id} className="ostrosc pasek-ostrosci__plaster" data-poziom={stanPreparatu(postep, p.id).poziom}>
                <ZdjeciePreparatu src={adresObrazu(p.obrazy[0])} alt="" loading="lazy" maly />
              </span>
            ))}
          </span>
          {numery && <span className="pasek-ostrosci__nr">{g.nr}</span>}
        </span>
      ))}
    </div>
  );
}
