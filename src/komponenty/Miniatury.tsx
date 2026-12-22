import { adresObrazu } from '../dane/indeks';
import type { Preparat } from '../dane/typy';
import { adresMiniatury } from '../dane/wersje';
import { literaZdjecia, opisZdjecia } from './opisy';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

/** Miniatury wszystkich zdjęć preparatu; kliknięcie wybiera zdjęcie w podglądzie. */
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
            aria-label={`Zdjęcie ${literaZdjecia(i)}: ${opisZdjecia(o)}`}
            title={opisZdjecia(o)}
          >
            <ZdjeciePreparatu src={adresObrazu(o)} mini={adresMiniatury(o)} alt="" loading="lazy" maly />
            <span className="miniatura__litera" aria-hidden="true">
              {literaZdjecia(i)}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
