import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { adresObrazu, podpisZrodla, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { IkonaDalej, IkonaWstecz } from '../komponenty/Ikony';
import { Miniatury } from '../komponenty/Miniatury';
import { Podglad } from '../komponenty/Podglad';
import { Szkielko } from '../komponenty/Szkielko';
import { kategoria, stanPreparatu } from '../logika/postep';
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
        <h1 className="strona__tytul">Nie ma takiego preparatu</h1>
        <p className="strona__opis">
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
          {nastepny && (
            <Link to={`/atlas/${nastepny.id}`} className="przycisk-ikona" aria-label={`Następny: ${nastepny.nazwa}`} title={nastepny.nazwa}>
              <IkonaDalej />
            </Link>
          )}
        </span>
      </nav>
      <div className="szczegoly__uklad">
        <div className="szczegoly__zdjecie">
          <Podglad src={adresObrazu(obraz)} alt={`${prep.nazwa} — ${podpisZrodla(obraz)}`} podpis={podpisZrodla(obraz)} />
        </div>
        <section className="szczegoly__opis">
          <ul className="chipy">
            <li className="chip">
              Zajęcia {prep.zajecia} · {tytulZajec(prep.zajecia)}
            </li>
            <li className="chip">{prep.grupa}</li>
            {prep.barwienie && <li className="chip">Barwienie {prep.barwienie}</li>}
          </ul>
          <h1 className="szczegoly__nazwa">{prep.nazwa}</h1>
          {prep.aliasy && prep.aliasy.length > 0 && (
            <p className="szczegoly__aliasy">Także: {prep.aliasy.join(', ')}</p>
          )}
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
              <h2 className="wyjasnienie__podtytul">Po czym poznać</h2>
              <ul className="cechy">
                {prep.cechy.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
          <h2 className="wyjasnienie__podtytul">
            {prep.obrazy.length > 1 ? `Wersje zdjęcia (${prep.obrazy.length})` : 'Zdjęcie'}
          </h2>
          <Miniatury prep={prep} wybrany={obrazIndex} onWybor={setObrazIndex} />
        </section>
      </div>
    </div>
  );
}
