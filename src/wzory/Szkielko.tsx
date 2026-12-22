import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { adresObrazu } from '../dane/indeks';
import type { Preparat } from '../dane/typy';
import type { Poziom } from '../logika/postep';
import { szkielkoCzesciowe, szkielkoNieznane, type Wzor as OpisWzoru } from './katalog';
import { Wzor } from './Wzor';

/** Sześciokąt z pełną rozetą: znak ćwiczenia. */
export function Szkielko({ wzor, kreci, className = '' }: { wzor: OpisWzoru; kreci?: boolean; className?: string }) {
  return (
    <span className={`szkielko ${className}`} aria-hidden="true">
      <Wzor wzor={wzor} kreci={kreci} />
    </span>
  );
}

type Props = { prep: Preparat; poziom: Poziom; dopieroNaEkranie?: boolean; className?: string };

/**
 * Szkiełko preparatu. Im pewniej go rozpoznajesz, tym mniej luster: pełny wzór, trzy lustra,
 * jedno lustro, a na końcu samo zdjęcie. Obok zawsze stoi liczba albo słowo.
 */
export function SzkielkoPreparatu({ prep, poziom, dopieroNaEkranie, className = '' }: Props) {
  return (
    <span className={`szkielko ${className}`} data-poziom={poziom} aria-hidden="true">
      {poziom === 0 ? (
        <Wzor wzor={szkielkoNieznane(prep)} kreci dopieroNaEkranie={dopieroNaEkranie} />
      ) : poziom === 3 ? (
        <ZdjeciePreparatu src={adresObrazu(prep.obrazy[0])} alt="" loading="lazy" dopieroNaEkranie={dopieroNaEkranie} maly />
      ) : (
        <Wzor wzor={szkielkoCzesciowe(prep.id)} lustra={poziom === 1 ? 3 : 1} dopieroNaEkranie={dopieroNaEkranie} />
      )}
    </span>
  );
}
