import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, GRUPY } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import type { Preparat } from '../dane/typy';
import { IkonaOko, IkonaSzukaj, IkonaZamknij } from '../komponenty/Ikony';
import { Liczba } from '../komponenty/Liczba';
import { Narzad } from '../komponenty/Narzad';
import { Szkielko } from '../komponenty/Szkielko';
import { sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { normalizuj } from '../logika/odpowiedzi';
import { kategoria, stanPreparatu } from '../logika/postep';
import { odmiana } from '../logika/tekst';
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

const tablic = (n: number) => `${n} ${odmiana(n, 'tablica', 'tablice', 'tablic')}`;
const rycin = (n: number) => `${n} ${odmiana(n, 'rycina', 'ryciny', 'rycin')}`;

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
        (!fraza || [p.nazwa, ...(p.aliasy ?? []), p.grupa].some((t) => normalizuj(t).includes(fraza))),
    );
  }, [zajecia, grupa, szukaj]);

  // Rozdziały: kolejne zajęcia z pasującymi tablicami (i ewentualne bez przypisanych zajęć).
  const rozdzialy = useMemo(() => {
    const lista: { klucz: string; nr: number | null; tytul: string; prep: Preparat[] }[] = ZAJECIA.map((z) => ({
      klucz: String(z.nr),
      nr: z.nr,
      tytul: z.tytul,
      prep: widoczne.filter((p) => p.zajecia === z.nr),
    }));
    const reszta = widoczne.filter((p) => !ZAJECIA.some((z) => z.nr === p.zajecia));
    if (reszta.length) lista.push({ klucz: 'inne', nr: null, tytul: 'Pozostałe tablice', prep: reszta });
    return lista.filter((r) => r.prep.length > 0);
  }, [widoczne]);

  let kolejna = 0;

  return (
    <div className="atlas strona">
      <header className="atlas__glowa">
        <div className="atlas__tytulowa">
          <p className="atlas__kicker kapitaliki">Indeks tablic</p>
          <h1 className="atlas__tytul">
            Atlas <em>preparatów</em>
          </h1>
        </div>
        <div className="atlas__bok">
          <p className="atlas__licznik" aria-hidden="true">
            <Liczba wartosc={PREPARATY.length} className="atlas__licznik-liczba" czas={1100} />
            <span className="atlas__licznik-opis">
              {odmiana(PREPARATY.length, 'tablica', 'tablice', 'tablic')}
              <br />
              {ZAJECIA.length} {odmiana(ZAJECIA.length, 'rozdział', 'rozdziały', 'rozdziałów')}
            </span>
          </p>
          <p className="atlas__opis">
            Wszystkie preparaty w&nbsp;jednym miejscu&nbsp;— do spokojnego przeglądania i&nbsp;samodzielnej powtórki.
          </p>
        </div>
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

      {/* Indeks kciukowy: zakładki z numerami rozdziałów, jak wycięcia na brzegu atlasu. */}
      <div className="kciuki">
        <ul className="kciuki__lista" aria-label="Filtr zajęć">
          <li>
            <button
              type="button"
              className="kciuk kciuk--wszystkie"
              aria-pressed={zajecia === null}
              onClick={() => setZajecia(null)}
            >
              Wszystkie
            </button>
          </li>
          {ZAJECIA.map((z) => (
            <li key={z.nr}>
              <button
                type="button"
                className="kciuk"
                aria-pressed={zajecia === z.nr}
                onClick={() => setZajecia(zajecia === z.nr ? null : z.nr)}
                aria-label={`Zajęcia ${z.nr}: ${z.tytul}`}
                title={z.tytul}
              >
                <span aria-hidden="true">{rzymska(z.nr)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="grupy">
        <span className="grupy__etykieta" aria-hidden="true">
          Grupa
        </span>
        <ul className="grupy__lista" aria-label="Filtr grupy tkanek">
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

      {ukryj && (
        <p className="atlas__info">
          <IkonaOko rozmiar={20} />
          <span>
            Nazwy są ukryte. Kliknij tablicę, żeby sprawdzić, czy dobrze rozpoznajesz.
          </span>
        </p>
      )}

      {widoczne.length === 0 ? (
        <div className="pusto">
          <p className="pusto__tytul">Nic nie pasuje do tych filtrów.</p>
          <p className="pusto__opis">Zmień zajęcia lub grupę albo wyczyść wyszukiwanie.</p>
        </div>
      ) : (
        rozdzialy.map((r) => (
          <section key={r.klucz} className="rozdzial-atlasu" aria-labelledby={`rozdzial-${r.klucz}`}>
            <h2 id={`rozdzial-${r.klucz}`} className="rozdzial-atlasu__glowa">
              <span className="rozdzial-atlasu__numer" aria-hidden="true">
                {r.nr !== null ? `${rzymska(r.nr)}.` : '·'}
              </span>
              <span className="rozdzial-atlasu__tytul z-prowadnica">
                {r.nr !== null && <span className="ukryte">Zajęcia {r.nr}: </span>}
                {sierotki(r.tytul)}
                <span className="prowadnica rozdzial-atlasu__kropki" aria-hidden="true" />
              </span>
              <span className="rozdzial-atlasu__ile">{tablic(r.prep.length)}</span>
            </h2>
            <ul className="siatka-atlasu">
              {r.prep.map((p) => {
                const s = stanPreparatu(postep, p.id);
                const schowana = ukryj && !odsloniete.has(p.id);
                const tab = PREPARATY.indexOf(p) + 1;
                const opoznienie = Math.min(kolejna++, 11) * 45;
                const tresc = (
                  <>
                    <span className="karta-prep__obraz">
                      <ZdjeciePreparatu src={adresObrazu(p.obrazy[0])} alt="" loading="lazy" maly />
                    </span>
                    <span className="karta-prep__podpis">
                      <span className="karta-prep__tab">
                        Tab. <span className="liczby">{tab}</span>
                      </span>
                      <Szkielko stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={33} etykieta="Stan" />
                    </span>
                    {schowana ? (
                      <span className="karta-prep__nazwa karta-prep__nazwa--ukryta">
                        <span className="karta-prep__luka" aria-hidden="true" />
                        <span className="karta-prep__odslon">Pokaż nazwę</span>
                      </span>
                    ) : (
                      <span className="karta-prep__nazwa">
                        <span className="karta-prep__nazwa-tekst">{sierotki(p.nazwa)}</span>
                      </span>
                    )}
                    {/* Narząd odsłania się razem z nazwą. */}
                    {!schowana && <Narzad narzad={p.narzad} nazwa={p.nazwa} className="karta-prep__narzad" />}
                    <span className="karta-prep__meta">{rycin(p.obrazy.length)}</span>
                  </>
                );
                return (
                  <li key={p.id} style={{ animationDelay: `${opoznienie}ms` }}>
                    {schowana ? (
                      <button type="button" className="karta-prep" onClick={() => setOdsloniete((o) => new Set(o).add(p.id))}>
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
          </section>
        ))
      )}
    </div>
  );
}
