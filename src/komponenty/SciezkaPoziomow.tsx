import { Link } from 'react-router';
import { ileUmiem, type PostepFiszek } from '../fiszki/postep';
import { adresNauki, kartyWyboru, type Poziom, type TaliaTekstu } from '../fiszki/talie';
import { IkonaPtaszek } from './Ikony';
import './SciezkaPoziomow.css';

type Props = { talia: TaliaTekstu; teraz?: Poziom; postep: PostepFiszek; kliniczne?: boolean };

/** Poziomy talii jako kolejne kroki: umiane mają ptaszek, a ten, od którego teraz zacząć, jest pełny. */
export function SciezkaPoziomow({ talia, teraz, postep, kliniczne = false }: Props) {
  return (
    <ol className="sciezka" aria-label="Poziomy">
      {talia.poziomy.map((p) => {
        const tu = p.kod === teraz?.kod;
        const karty = kartyWyboru(talia, { poziom: p.kod, kliniczne });
        const umiany = ileUmiem(postep, karty) === karty.length;
        // Przy samych klinicznych poziom bywa pusty: zostaje na swoim miejscu, ale nie ma dokąd prowadzić.
        if (karty.length === 0) {
          return (
            <li key={p.kod} className="sciezka__krok">
              <span className="sciezka__link sciezka__link--pusty">{p.znak}</span>
            </li>
          );
        }
        return (
          <li key={p.kod} className="sciezka__krok">
            <Link
              to={adresNauki(talia, { poziom: p.kod, kliniczne })}
              className={`sciezka__link${tu ? ' sciezka__link--tu' : ''}`}
              aria-current={tu ? 'step' : undefined}
              aria-label={`Poziom ${p.znak}${p.tytul ? `: ${p.tytul}` : ''}${umiany ? ', umiesz' : ''}`}
            >
              {umiany ? <IkonaPtaszek rozmiar={18} strokeWidth={2.8} /> : p.znak}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
