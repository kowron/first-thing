import { ZRODLA } from '../dane/zrodla';
import './Zrodla.css';

/** Zwijana notka ze źródłami na samym dole Startu. */
export function Zrodla() {
  const { fiszki, zdjecia } = ZRODLA;
  return (
    <footer className="zrodla">
      <details>
        <summary>Źródła</summary>
        <div className="zrodla__tresc">
          <p>
            <strong>Fiszki:</strong> na podstawie {fiszki.pelny}.
          </p>
          <p>
            <strong>Zdjęcia preparatów:</strong> {zdjecia.pelny}, licencja{' '}
            <a href={zdjecia.licencja.adres} target="_blank" rel="noreferrer">
              {zdjecia.licencja.nazwa}
            </a>
            . Wzory i&nbsp;wersje bez podpisów to przeróbki tych zdjęć.
          </p>
          <p>Strona do nauki zrobiona przez studenta, niezwiązana z&nbsp;autorami ani wydawcami tych książek.</p>
        </div>
      </details>
    </footer>
  );
}
