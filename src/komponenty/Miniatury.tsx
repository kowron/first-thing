import { adresObrazu, podpisZrodla } from '../dane/indeks';
import type { Preparat } from '../dane/typy';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

/** Miniatury wszystkich wersji zdjęcia; kliknięcie wybiera wersję w podglądzie. */
export function Miniatury({ prep, wybrany, onWybor }: { prep: Preparat; wybrany: number; onWybor: (i: number) => void }) {
  return (
    <ul className="miniatury">
      {prep.obrazy.map((o, i) => (
        <li key={o.plik}>
          <button
            type="button"
            className={`miniatura${i === wybrany ? ' miniatura--wybrana' : ''}`}
            onClick={() => onWybor(i)}
            aria-pressed={i === wybrany}
            aria-label={`Wersja ${i + 1}: ${podpisZrodla(o)}`}
            title={podpisZrodla(o)}
          >
            <ZdjeciePreparatu src={adresObrazu(o)} alt="" loading="lazy" maly />
            <span className="miniatura__litera" aria-hidden="true">
              {String.fromCharCode(97 + i)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
