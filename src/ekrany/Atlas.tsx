import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, GRUPY, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { IkonaOko, IkonaSzukaj, IkonaZamknij } from '../komponenty/Ikony';
import { Szkielko } from '../komponenty/Szkielko';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { normalizuj } from '../logika/odpowiedzi';
import { kategoria, stanPreparatu } from '../logika/postep';
import { odmiana, wersji } from '../logika/tekst';
import { rzymska } from '../komponenty/rzymskie';
import { useStan } from '../stan';
import './Atlas.css';

const KLUCZ_UKRYJ = 'szkielko:atlas-ukryj';

function czytajUkryj(): boolean {
  try {
    return window.sessionStorage.getItem(KLUCZ_UKRYJ) === '1';
  } catch {
    return false;
  }
}

export function Atlas() {
  const { postep } = useStan();
  const [zajecia, setZajecia] = useState<number | null>(null);
  const [grupa, setGrupa] = useState<string | null>(null);
  const [szukaj, setSzukaj] = useState('');
  const [ukryj, setUkryjStan] = useState(czytajUkryj);
  const [odsloniete, setOdsloniete] = useState<Set<string>>(new Set());

  const setUkryj = (w: boolean) => {
    setUkryjStan(w);
    setOdsloniete(new Set());
    try {
      window.sessionStorage.setItem(KLUCZ_UKRYJ, w ? '1' : '0');
    } catch {
      /* nic */
    }
  };

  const widoczne = useMemo(() => {
    const fraza = normalizuj(szukaj);
    return PREPARATY.filter(
      (p) =>
        (zajecia === null || p.zajecia === zajecia) &&
        (grupa === null || p.grupa === grupa) &&
        (!fraza ||
          [p.nazwa, ...(p.aliasy ?? []), p.grupa].some((t) => normalizuj(t).includes(fraza))),
    );
  }, [zajecia, grupa, szukaj]);

  return (
    <div className="atlas strona">
      <header className="tytulowa">
        <div className="tytulowa__rzad">
          <h1 className="tytulowa__tytul">
            Atlas <em>preparatów</em>
          </h1>
          <p className="atlas__licznik" aria-hidden="true">
            <span className="atlas__licznik-liczba">{PREPARATY.length}</span>
            <span className="atlas__licznik-opis">{odmiana(PREPARATY.length, 'tablica', 'tablice', 'tablic')}</span>
          </p>
        </div>
        <p className="tytulowa__opis">Wszystkie preparaty w jednym miejscu — do spokojnego przeglądania i samodzielnej powtórki.</p>
      </header>

      <div className="atlas__narzedzia">
        <label className="szukajka">
          <IkonaSzukaj className="szukajka__ikona" />
          <span className="ukryte">Szukaj preparatu</span>
          <input
            type="search"
            className="pole szukajka__pole"
            placeholder="Szukaj w indeksie…"
            value={szukaj}
            onChange={(e) => setSzukaj(e.target.value)}
            disabled={ukryj}
          />
          {szukaj && !ukryj && (
            <button type="button" className="szukajka__wyczysc" onClick={() => setSzukaj('')} aria-label="Wyczyść wyszukiwanie">
              <IkonaZamknij rozmiar={16} />
            </button>
          )}
        </label>
        <label className="przelacznik-wl">
          <input type="checkbox" role="switch" checked={ukryj} onChange={(e) => setUkryj(e.target.checked)} />
          <span className="przelacznik-wl__tor" aria-hidden="true" />
          <span>Ukryj nazwy</span>
        </label>
      </div>

      <div className="filtry">
        <div className="filtry__wiersz">
          <span className="filtry__etykieta" aria-hidden="true">
            Zajęcia
          </span>
          <ul className="chipy-filtr" aria-label="Filtr zajęć">
            <li>
              <button type="button" className="chip-filtr" aria-pressed={zajecia === null} onClick={() => setZajecia(null)}>
                wszystkie
              </button>
            </li>
            {ZAJECIA.map((z) => (
              <li key={z.nr}>
                <button
                  type="button"
                  className="chip-filtr"
                  aria-pressed={zajecia === z.nr}
                  onClick={() => setZajecia(zajecia === z.nr ? null : z.nr)}
                  aria-label={`Zajęcia ${z.nr}: ${z.tytul}`}
                >
                  <span className="chip-filtr__nr" aria-hidden="true">
                    {rzymska(z.nr)}.
                  </span>{' '}
                  {z.tytul}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="filtry__wiersz">
          <span className="filtry__etykieta" aria-hidden="true">
            Grupa
          </span>
          <ul className="chipy-filtr" aria-label="Filtr grupy tkanek">
            <li>
              <button type="button" className="chip-filtr" aria-pressed={grupa === null} onClick={() => setGrupa(null)}>
                wszystkie
              </button>
            </li>
            {GRUPY.map((g) => (
              <li key={g}>
                <button type="button" className="chip-filtr" aria-pressed={grupa === g} onClick={() => setGrupa(grupa === g ? null : g)}>
                  {g}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {ukryj && (
        <p className="atlas__info">
          <IkonaOko rozmiar={18} />
          Nazwy są ukryte. Kliknij tablicę, żeby sprawdzić, czy dobrze rozpoznajesz.
        </p>
      )}

      {widoczne.length === 0 ? (
        <p className="pusto">Nic nie pasuje do tych filtrów.</p>
      ) : (
        <ul className="siatka-atlasu">
          {widoczne.map((p) => {
            const s = stanPreparatu(postep, p.id);
            const schowana = ukryj && !odsloniete.has(p.id);
            const tab = PREPARATY.indexOf(p) + 1;
            const tresc = (
              <>
                <span className="karta-prep__glowa">
                  <span className="karta-prep__tab">
                    Tab. <em>{tab}</em>
                  </span>
                  <Szkielko stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={33} etykieta="Stan" />
                </span>
                <span className="karta-prep__obraz">
                  <ZdjeciePreparatu src={adresObrazu(p.obrazy[0])} alt="" loading="lazy" maly />
                </span>
                <span className="karta-prep__tresc">
                  {schowana ? (
                    <span className="karta-prep__nazwa karta-prep__nazwa--ukryta">
                      <span className="karta-prep__kreski" aria-hidden="true">
                        — ? —
                      </span>
                      <span className="karta-prep__odslon">Pokaż nazwę</span>
                    </span>
                  ) : (
                    <span className="karta-prep__nazwa">
                      <span className="karta-prep__nazwa-tekst">{p.nazwa}</span>
                    </span>
                  )}
                  <span className="karta-prep__meta">
                    <span title={tytulZajec(p.zajecia)}>zajęcia {rzymska(p.zajecia)}</span>
                    <span className="karta-prep__wersje">{wersji(p.obrazy.length)}</span>
                  </span>
                </span>
              </>
            );
            return (
              <li key={p.id}>
                {schowana ? (
                  <button
                    type="button"
                    className="karta-prep"
                    onClick={() => setOdsloniete((o) => new Set(o).add(p.id))}
                  >
                    {tresc}
                  </button>
                ) : (
                  <Link to={`/atlas/${p.id}`} className="karta-prep">
                    {tresc}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
