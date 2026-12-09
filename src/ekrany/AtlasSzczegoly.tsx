import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { adresObrazu, podpisZrodla, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { IkonaDalej, IkonaWstecz } from '../komponenty/Ikony';
import { Miniatury } from '../komponenty/Miniatury';
import { Podglad } from '../komponenty/Podglad';
import { Szkielko } from '../komponenty/Szkielko';
import { kategoria, stanPreparatu } from '../logika/postep';
import { rzymska } from '../komponenty/rzymskie';
import { useStan } from '../stan';
import './Atlas.css';
import './Gra.css';

const OPIS_STANU = { nowy: 'Nowy', nauka: 'W nauce', opanowany: 'Opanowany' } as const;

export function AtlasSzczegoly() {
  const { id = '' } = useParams();
  const prep = znajdz(id);
  if (!prep) {
    return (
      <div className="strona strona--waska">
        <h1 className="tytulowa__tytul">Nie ma <em>takiej tablicy</em></h1>
        <p className="tytulowa__opis">
          Być może zmienił nazwę. <Link to="/atlas">Wróć do atlasu</Link>.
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

  return (
    <div className="szczegoly strona">
      <nav className="szczegoly__nawigacja" aria-label="Nawigacja atlasu">
        <Link to="/atlas" className="link-wstecz">
          <IkonaWstecz rozmiar={18} />
          Atlas
        </Link>
        <span className="szczegoly__strzalki">
          {poprzedni && (
            <Link to={`/atlas/${poprzedni.id}`} className="przycisk-ikona" aria-label={`Poprzedni: ${poprzedni.nazwa}`} title={poprzedni.nazwa}>
              <IkonaWstecz />
            </Link>
          )}
          <span className="szczegoly__folio" aria-hidden="true">
            {i + 1} / {PREPARATY.length}
          </span>
          {nastepny && (
            <Link to={`/atlas/${nastepny.id}`} className="przycisk-ikona" aria-label={`Następny: ${nastepny.nazwa}`} title={nastepny.nazwa}>
              <IkonaDalej />
            </Link>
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
                  Tablica <em>{rzymska(i + 1)}</em>
                </span>
                <span className="tablica__meta">wersja {String.fromCharCode(97 + obrazIndex)}</span>
              </>
            }
            podpis={
              <>
                <span className="ryc">Ryc. {i + 1}{String.fromCharCode(97 + obrazIndex)}.</span>{' '}
                <span className="ryc__nazwa">{prep.nazwa}.</span> {podpisZrodla(obraz)}.
              </>
            }
          />
        </div>
        <section className="szczegoly__opis">
          <p className="szczegoly__rozdzial">
            Zajęcia {rzymska(prep.zajecia)} · <em>{tytulZajec(prep.zajecia)}</em>
          </p>
          <h1 className="szczegoly__nazwa">{prep.nazwa}</h1>
          {prep.aliasy && prep.aliasy.length > 0 && (
            <p className="szczegoly__aliasy">także: {prep.aliasy.join(', ')}</p>
          )}
          <ul className="chipy szczegoly__chipy">
            <li className="chip">{prep.grupa}</li>
            {prep.barwienie && <li className="chip">barwienie {prep.barwienie}</li>}
          </ul>
          <p className="szczegoly__stan">
            <Szkielko stan={k} blad={s.ostatniBlad} szerokosc={42} />
            <span>
              {OPIS_STANU[k]}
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
          <h2 className="podtytul">
            {prep.obrazy.length > 1 ? `Wersje zdjęcia (${prep.obrazy.length})` : 'Zdjęcie'}
          </h2>
          <Miniatury prep={prep} wybrany={obrazIndex} onWybor={setObrazIndex} />
        </section>
      </div>
    </div>
  );
}
