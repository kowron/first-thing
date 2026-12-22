import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { IkonaDalej, IkonaWstecz } from '../komponenty/Ikony';
import { OPIS_POZIOMU } from '../komponenty/Miernik';
import { Miniatury } from '../komponenty/Miniatury';
import { Narzad, powtarzaNazwe } from '../komponenty/Narzad';
import { literaZdjecia, opisZdjecia } from '../komponenty/opisy';
import { Podglad } from '../komponenty/Podglad';
import { sierotki } from '../komponenty/typografia';
import { kategoria, stanPreparatu } from '../logika/postep';
import { useStan } from '../stan';
import { SzkielkoPreparatu } from '../wzory/Szkielko';
import './Atlas.css';

/** Stopień tytułu zależy od długości nazwy — długie nazwy nie mogą rozsadzić strony. */
function dlugoscNazwy(nazwa: string): 'krotka' | 'srednia' | 'dluga' {
  if (nazwa.length <= 18) return 'krotka';
  if (nazwa.length <= 34) return 'srednia';
  return 'dluga';
}

export function AtlasSzczegoly() {
  const { id = '' } = useParams();
  const prep = znajdz(id);
  if (!prep) {
    return (
      <div className="strona szczegoly-brak">
        <h1 className="tytul-strony">Nie ma takiego preparatu</h1>
        <p className="wstep">
          Może zmienił nazwę. <Link to="/atlas">Wróć do atlasu</Link>.
        </p>
      </div>
    );
  }
  return <Szczegoly key={prep.id} id={prep.id} />;
}

function Szczegoly({ id }: { id: string }) {
  const { postep } = useStan();
  const prep = znajdz(id)!;
  const [obrazIndex, setObrazIndex] = useState(0);
  const obraz = prep.obrazy[obrazIndex];
  const s = stanPreparatu(postep, prep.id);
  const k = kategoria(s.poziom);
  const i = PREPARATY.findIndex((p) => p.id === prep.id);
  const poprzedni = PREPARATY[i - 1];
  const nastepny = PREPARATY[i + 1];
  const grupaInna = prep.grupa !== tytulZajec(prep.zajecia);

  return (
    <div className="szczegoly strona">
      <nav className="szczegoly__pasek" aria-label="Nawigacja atlasu">
        <Link to="/atlas" className="link szczegoly__wstecz">
          <IkonaWstecz rozmiar={18} />
          Atlas
        </Link>
        <span className="szczegoly__strzalki">
          {poprzedni ? (
            <Link
              to={`/atlas/${poprzedni.id}`}
              className="przycisk-ikona"
              aria-label={`Poprzedni: ${poprzedni.nazwa}`}
              title={poprzedni.nazwa}
            >
              <IkonaWstecz />
            </Link>
          ) : (
            <span className="przycisk-ikona przycisk-ikona--pusty" aria-hidden="true" />
          )}
          <span className="szczegoly__ktory" aria-hidden="true">
            <span className="liczby">{i + 1}</span> z&nbsp;<span className="liczby">{PREPARATY.length}</span>
          </span>
          {nastepny ? (
            <Link
              to={`/atlas/${nastepny.id}`}
              className="przycisk-ikona"
              aria-label={`Następny: ${nastepny.nazwa}`}
              title={nastepny.nazwa}
            >
              <IkonaDalej />
            </Link>
          ) : (
            <span className="przycisk-ikona przycisk-ikona--pusty" aria-hidden="true" />
          )}
        </span>
      </nav>

      <div className="szczegoly__uklad">
        <div className="szczegoly__zdjecie">
          <Podglad
            src={adresObrazu(obraz)}
            alt={`${prep.nazwa}. ${opisZdjecia(obraz)}`}
            podpis={
              <>
                Zdjęcie {literaZdjecia(obrazIndex)}
                {prep.obrazy.length > 1 ? ` z ${prep.obrazy.length}` : ''}. {sierotki(opisZdjecia(obraz))}.
              </>
            }
          />
        </div>

        <section className="szczegoly__opis">
          <p className="szczegoly__zajecia">
            Ćwiczenie {prep.zajecia}: {sierotki(tytulZajec(prep.zajecia).toLocaleLowerCase('pl'))}
          </p>
          <h1 className={`szczegoly__nazwa szczegoly__nazwa--${dlugoscNazwy(prep.nazwa)}`}>{sierotki(prep.nazwa)}</h1>
          {prep.narzad && !powtarzaNazwe(prep.narzad, prep.nazwa) && (
            <p className="szczegoly__narzad">
              <Narzad narzad={prep.narzad} />
            </p>
          )}
          {prep.aliasy && prep.aliasy.length > 0 && (
            <p className="szczegoly__aliasy">Inne nazwy: {prep.aliasy.join(', ')}</p>
          )}
          {/* Grupa powtarzająca tytuł ćwiczenia nie jest pokazywana drugi raz. */}
          {(grupaInna || prep.barwienie) && (
            <p className="szczegoly__aliasy">
              {[grupaInna ? prep.grupa : null, prep.barwienie ? `barwienie ${prep.barwienie}` : null]
                .filter(Boolean)
                .join(', ')}
            </p>
          )}
          <p className="szczegoly__stan">
            <SzkielkoPreparatu prep={prep} poziom={s.poziom} className="szczegoly__szkielko" />
            <span>
              <strong>{OPIS_POZIOMU[k]}</strong>
              {s.proby > 0 ? (
                <>
                  . Prób: <span className="liczby">{s.proby}</span>, błędów: <span className="liczby">{s.bledy}</span>.
                </>
              ) : (
                '. Jeszcze nie było w rundzie.'
              )}
            </span>
          </p>
          {prep.cechy && prep.cechy.length > 0 && (
            <div className="szczegoly__blok">
              <h2 className="podtytul">Po czym poznać</h2>
              <ol className="cechy">
                {prep.cechy.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </div>
          )}
          <div className="szczegoly__blok">
            <h2 className="podtytul">{prep.obrazy.length > 1 ? `Zdjęcia (${prep.obrazy.length})` : 'Zdjęcie'}</h2>
            <Miniatury prep={prep} wybrany={obrazIndex} onWybor={setObrazIndex} />
          </div>

          {(poprzedni || nastepny) && (
            <nav className="sasiedzi" aria-label="Sąsiednie preparaty">
              {poprzedni ? (
                <Link to={`/atlas/${poprzedni.id}`} className="sasiedzi__link">
                  <span className="sasiedzi__etykieta">
                    <IkonaWstecz rozmiar={16} /> Poprzedni
                  </span>
                  <span className="sasiedzi__nazwa">{sierotki(poprzedni.nazwa)}</span>
                </Link>
              ) : (
                <span />
              )}
              {nastepny && (
                <Link to={`/atlas/${nastepny.id}`} className="sasiedzi__link sasiedzi__link--dalej">
                  <span className="sasiedzi__etykieta">
                    Następny <IkonaDalej rozmiar={16} />
                  </span>
                  <span className="sasiedzi__nazwa">{sierotki(nastepny.nazwa)}</span>
                </Link>
              )}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
