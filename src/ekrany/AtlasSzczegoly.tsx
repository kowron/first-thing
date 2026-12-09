import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { adresObrazu, podpisZrodla, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { IkonaDalej, IkonaWstecz } from '../komponenty/Ikony';
import { Miniatury } from '../komponenty/Miniatury';
import { Narzad, powtarzaNazwe } from '../komponenty/Narzad';
import { Podglad } from '../komponenty/Podglad';
import { Szkielko } from '../komponenty/Szkielko';
import { sierotki } from '../komponenty/typografia';
import { kategoria, stanPreparatu } from '../logika/postep';
import { rzymska } from '../komponenty/rzymskie';
import { useStan } from '../stan';
import './Atlas.css';
import './Gra.css';

const OPIS_STANU = { nowy: 'Nowy', nauka: 'W nauce', opanowany: 'Opanowany' } as const;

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
      <div className="strona strona--waska szczegoly-brak">
        <p className="kapitaliki">Atlas · tablica nieznana</p>
        <h1 className="szczegoly-brak__tytul">
          Nie ma <em>takiej tablicy</em>
        </h1>
        <p className="szczegoly-brak__opis">
          Być może zmieniła nazwę. <Link to="/atlas">Wróć do atlasu</Link>.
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
  const litera = String.fromCharCode(97 + obrazIndex);
  const grupaInna = prep.grupa !== tytulZajec(prep.zajecia);

  return (
    <div className="szczegoly strona">
      <nav className="szczegoly__pagina" aria-label="Nawigacja atlasu">
        <Link to="/atlas" className="link-wstecz">
          <IkonaWstecz rozmiar={18} />
          Atlas
        </Link>
        <span className="szczegoly__strzalki">
          {poprzedni ? (
            <Link to={`/atlas/${poprzedni.id}`} className="przycisk-ikona" aria-label={`Poprzedni: ${poprzedni.nazwa}`} title={poprzedni.nazwa}>
              <IkonaWstecz />
            </Link>
          ) : (
            <span className="przycisk-ikona przycisk-ikona--pusty" aria-hidden="true" />
          )}
          <span className="szczegoly__folio" aria-hidden="true">
            Tablica <em>{i + 1}</em> z&nbsp;{PREPARATY.length}
          </span>
          {nastepny ? (
            <Link to={`/atlas/${nastepny.id}`} className="przycisk-ikona" aria-label={`Następny: ${nastepny.nazwa}`} title={nastepny.nazwa}>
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
            alt={`${prep.nazwa} — ${podpisZrodla(obraz)}`}
            naglowek={
              <>
                <span className="tablica">
                  Tablica <em>{i + 1}</em>
                </span>
                <span className="tablica__meta">
                  rycina {litera}
                  {prep.obrazy.length > 1 ? ` z ${prep.obrazy.length}` : ''}
                </span>
              </>
            }
            podpis={
              <>
                <span className="ryc">
                  Ryc. {i + 1}
                  {litera}.
                </span>{' '}
                <span className="ryc__nazwa">{sierotki(prep.nazwa)}.</span> {sierotki(podpisZrodla(obraz))}.
              </>
            }
          />
        </div>

        <span className="gra__grzbiet" aria-hidden="true" />

        <section className="szczegoly__opis">
          <p className="szczegoly__rozdzial">
            <span className="szczegoly__rozdzial-nr" aria-hidden="true">
              {rzymska(prep.zajecia)}.
            </span>
            <span>
              <span className="ukryte">Zajęcia {prep.zajecia}: </span>
              {sierotki(tytulZajec(prep.zajecia))}
            </span>
          </p>
          <h1 className={`szczegoly__nazwa szczegoly__nazwa--${dlugoscNazwy(prep.nazwa)}`}>{sierotki(prep.nazwa)}</h1>
          {prep.narzad && !powtarzaNazwe(prep.narzad, prep.nazwa) && (
            <p className="szczegoly__narzad">
              <Narzad narzad={prep.narzad} />
            </p>
          )}
          {prep.aliasy && prep.aliasy.length > 0 && <p className="szczegoly__aliasy">także: {prep.aliasy.join(', ')}</p>}
          {/* Grupa powtarzająca tytuł rozdziału nie jest pokazywana drugi raz. */}
          {(grupaInna || prep.barwienie) && (
            <ul className="chipy szczegoly__chipy">
              {grupaInna && <li className="chip">{prep.grupa}</li>}
              {prep.barwienie && <li className="chip">barwienie {prep.barwienie}</li>}
            </ul>
          )}
          <p className={`szczegoly__stan szczegoly__stan--${k}`}>
            <Szkielko stan={k} blad={s.ostatniBlad} szerokosc={48} />
            <span>
              <span className="szczegoly__stan-nazwa">{OPIS_STANU[k]}</span>
              {s.proby > 0 && (
                <span className="szczegoly__proby">
                  {' '}
                  · prób: <span className="liczby">{s.proby}</span>, błędów: <span className="liczby">{s.bledy}</span>
                </span>
              )}
            </span>
          </p>
          {prep.cechy && prep.cechy.length > 0 && (
            <>
              <h2 className="podtytul">Po czym poznać</h2>
              <ol className="cechy">
                {prep.cechy.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ol>
            </>
          )}
          <h2 className="podtytul">{prep.obrazy.length > 1 ? `Ryciny (${prep.obrazy.length})` : 'Rycina'}</h2>
          <Miniatury prep={prep} wybrany={obrazIndex} onWybor={setObrazIndex} />

          {(poprzedni || nastepny) && (
            <nav className="sasiedzi" aria-label="Sąsiednie tablice">
              {poprzedni ? (
                <Link to={`/atlas/${poprzedni.id}`} className="sasiedzi__link sasiedzi__link--wstecz">
                  <span className="sasiedzi__etykieta">
                    <IkonaWstecz rozmiar={15} /> Poprzednia
                  </span>
                  <span className="sasiedzi__nazwa">{sierotki(poprzedni.nazwa)}</span>
                </Link>
              ) : (
                <span />
              )}
              {nastepny && (
                <Link to={`/atlas/${nastepny.id}`} className="sasiedzi__link sasiedzi__link--dalej">
                  <span className="sasiedzi__etykieta">
                    Następna <IkonaDalej rozmiar={15} />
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
