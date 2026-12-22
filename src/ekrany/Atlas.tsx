import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, GRUPY } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { adresDoPytania, adresMiniatury } from '../dane/wersje';
import { ZAJECIA } from '../dane/zajecia';
import type { Preparat } from '../dane/typy';
import { IkonaOko, IkonaSzukaj, IkonaZamknij } from '../komponenty/Ikony';
import { Miernik } from '../komponenty/Miernik';
import { Narzad } from '../komponenty/Narzad';
import { sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { normalizuj } from '../logika/odpowiedzi';
import { stanPreparatu } from '../logika/postep';
import { odmiana, preparatow } from '../logika/tekst';
import { useStan } from '../stan';
import { szkielkoCwiczenia } from '../wzory/katalog';
import { Szkielko } from '../wzory/Szkielko';
import './Atlas.css';

const KLUCZ_UKRYJ = 'szkielko:atlas-ukryj';

/** Grupy pokazujemy jako osobny filtr tylko wtedy, gdy nie powtarzają tytułów ćwiczeń. */
const GRUPY_INNE_NIZ_ZAJECIA = GRUPY.some((g) => !ZAJECIA.some((z) => z.tytul === g));

function czytajUkryj(): boolean {
  try {
    return window.sessionStorage.getItem(KLUCZ_UKRYJ) === '1';
  } catch {
    return false;
  }
}

type Kafel = 'duzy' | 'bok' | 'polowa' | 'trzecia';

/**
 * Mozaika sekcji: jeden duży kadr z dwoma mniejszymi obok, dalej rzędy po dwa albo po trzy,
 * tak żeby ostatni rząd był pełny. Dwa i cztery preparaty idą po połowie.
 */
function kafel(ile: number, i: number): Kafel {
  if (ile < 3 || ile === 4) return 'polowa';
  if (i === 0) return 'duzy';
  if (i < 3) return 'bok';
  const reszta = (ile - 3) % 3;
  const polowek = reszta === 0 ? 0 : reszta === 2 ? 2 : 4;
  return i - 3 < polowek ? 'polowa' : 'trzecia';
}

/**
 * Adres ma już swój #, więc przewijamy sami i przenosimy fokus na nagłówek notki. Od razu, nie
 * płynnie: po drodze wczytałyby się dziesiątki zdjęć, strona by urosła i przewijanie minęłoby cel.
 */
function skoczDoAutorow() {
  const naglowek = document.getElementById('autorzy-tytul');
  naglowek?.scrollIntoView({ block: 'center' });
  naglowek?.focus({ preventScroll: true });
}

const zdjec = (n: number) => `${n} ${odmiana(n, 'zdjęcie', 'zdjęcia', 'zdjęć')}`;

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
        (!fraza || [p.nazwa, ...(p.aliasy ?? []), p.grupa, p.narzad ?? ''].some((t) => normalizuj(t).includes(fraza))),
    );
  }, [zajecia, grupa, szukaj]);

  // Sekcje: kolejne ćwiczenia z pasującymi preparatami (i ewentualne bez przypisanego ćwiczenia).
  const sekcje = useMemo(() => {
    const lista: { klucz: string; nr: number | null; tytul: string; prep: Preparat[] }[] = ZAJECIA.map((z) => ({
      klucz: String(z.nr),
      nr: z.nr,
      tytul: z.tytul,
      prep: widoczne.filter((p) => p.zajecia === z.nr),
    }));
    const reszta = widoczne.filter((p) => !ZAJECIA.some((z) => z.nr === p.zajecia));
    if (reszta.length) lista.push({ klucz: 'inne', nr: null, tytul: 'Pozostałe preparaty', prep: reszta });
    return lista.filter((r) => r.prep.length > 0);
  }, [widoczne]);

  const liczbaZdjec = PREPARATY.reduce((s, p) => s + p.obrazy.length, 0);

  return (
    <div className="atlas strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Atlas</h1>
        <p className="wstep">
          {preparatow(PREPARATY.length)}, {zdjec(liczbaZdjec)}. Tu nic nie jest wzorem: same prawdziwe zdjęcia do oglądania
          w&nbsp;powiększeniu.
        </p>
        <button type="button" className="link-przycisk atlas__skad" onClick={skoczDoAutorow}>
          Autorzy i&nbsp;licencja zdjęć
        </button>
      </header>

      <div className="atlas__narzedzia">
        <label className="szukajka">
          <IkonaSzukaj className="szukajka__ikona" />
          <span className="ukryte">Szukaj preparatu</span>
          <input
            type="search"
            className="pole szukajka__pole"
            placeholder={ukryj ? 'Szukanie wyłączone' : 'Szukaj nazwy albo narządu'}
            value={szukaj}
            onChange={(e) => setSzukaj(e.target.value)}
            disabled={ukryj}
          />
          {szukaj && !ukryj && (
            <button
              type="button"
              className="szukajka__wyczysc"
              onClick={() => setSzukaj('')}
              aria-label="Wyczyść wyszukiwanie"
            >
              <IkonaZamknij rozmiar={18} />
            </button>
          )}
        </label>
        <label className="przelacznik-wl atlas__ukryj">
          <input type="checkbox" role="switch" checked={ukryj} onChange={(e) => setUkryj(e.target.checked)} />
          <span className="przelacznik-wl__tor" aria-hidden="true" />
          <span>Ukryj nazwy</span>
        </label>
      </div>

      <div className="atlas__filtry">
        <div className="filtry" role="group" aria-labelledby="filtr-zajec">
          <span id="filtr-zajec" className="filtry__etykieta">
            Ćwiczenie
          </span>
          <ul className="filtry__lista">
            <li>
              <button type="button" className="filtr" aria-pressed={zajecia === null} onClick={() => setZajecia(null)}>
                Wszystkie
              </button>
            </li>
            {ZAJECIA.map((z) => (
              <li key={z.nr}>
                <button
                  type="button"
                  className="filtr filtr--nr"
                  aria-pressed={zajecia === z.nr}
                  onClick={() => setZajecia(zajecia === z.nr ? null : z.nr)}
                  aria-label={`Ćwiczenie ${z.nr}: ${z.tytul}`}
                  title={z.tytul}
                >
                  {z.nr}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {GRUPY_INNE_NIZ_ZAJECIA && (
          <div className="filtry" role="group" aria-labelledby="filtr-grup">
            <span id="filtr-grup" className="filtry__etykieta">
              Grupa
            </span>
            <ul className="filtry__lista">
              <li>
                <button type="button" className="filtr" aria-pressed={grupa === null} onClick={() => setGrupa(null)}>
                  Wszystkie
                </button>
              </li>
              {GRUPY.map((g) => (
                <li key={g}>
                  <button
                    type="button"
                    className="filtr"
                    aria-pressed={grupa === g}
                    onClick={() => setGrupa(grupa === g ? null : g)}
                  >
                    {g}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {ukryj && (
        <p className="atlas__info">
          <IkonaOko rozmiar={20} />
          <span>Nazwy są ukryte. Kliknij zdjęcie, żeby sprawdzić, czy dobrze rozpoznajesz.</span>
        </p>
      )}

      {widoczne.length === 0 ? (
        <div className="pusto atlas__pusto">
          <p className="pusto__tytul">Nic tu nie pasuje.</p>
          <p className="pusto__opis">Zmień ćwiczenie albo wyczyść wyszukiwanie.</p>
        </div>
      ) : (
        sekcje.map((r) => (
          <section key={r.klucz} className="atlas-sekcja" aria-labelledby={`sekcja-${r.klucz}`}>
            <h2 id={`sekcja-${r.klucz}`} className="atlas-sekcja__glowa">
              {r.nr !== null && (
                <span className="atlas-sekcja__znak" aria-hidden="true">
                  <Szkielko wzor={szkielkoCwiczenia(r.nr)} />
                  <span className="atlas-sekcja__nr">{r.nr}</span>
                </span>
              )}
              <span className="atlas-sekcja__tytul">
                {r.nr !== null && <span className="ukryte">Ćwiczenie {r.nr}: </span>}
                {sierotki(r.tytul)}
              </span>
              <span className="atlas-sekcja__ile">{preparatow(r.prep.length)}</span>
            </h2>
            <ul className="siatka-atlasu">
              {r.prep.map((p, i) => {
                const s = stanPreparatu(postep, p.id);
                const schowana = ukryj && !odsloniete.has(p.id);
                const tresc = (
                  <>
                    <span className="karta-prep__obraz">
                      <ZdjeciePreparatu
                        src={(schowana && adresDoPytania(p.obrazy[0])) || adresObrazu(p.obrazy[0])}
                        // Miniatury mają podpisy, więc przy ukrytej nazwie tylko dla zdjęć, które nic nie zdradzają.
                        mini={schowana && adresDoPytania(p.obrazy[0]) ? undefined : adresMiniatury(p.obrazy[0])}
                        zapas={adresObrazu(p.obrazy[0])}
                        alt=""
                        loading="lazy"
                        maly
                      />
                    </span>
                    {schowana ? (
                      <span className="karta-prep__nazwa karta-prep__nazwa--ukryta">
                        <IkonaOko rozmiar={18} />
                        Pokaż nazwę
                      </span>
                    ) : (
                      <span className="karta-prep__nazwa">{sierotki(p.nazwa)}</span>
                    )}
                    {/* Narząd odsłania się razem z nazwą. */}
                    {!schowana && <Narzad narzad={p.narzad} nazwa={p.nazwa} className="karta-prep__narzad" />}
                    <span className="karta-prep__meta">
                      <Miernik poziom={s.poziom} />
                      <span>{zdjec(p.obrazy.length)}</span>
                    </span>
                  </>
                );
                return (
                  <li key={p.id} className={`kafel-prep kafel-prep--${kafel(r.prep.length, i)}`}>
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
          </section>
        ))
      )}

      <AutorzyZdjec />
    </div>
  );
}

/** Podpis autorów, którego wymaga licencja CC BY 4.0: kto, skąd, na jakiej licencji i co zostało zmienione. */
function AutorzyZdjec() {
  return (
    <footer className="autorzy">
      <h2 id="autorzy-tytul" tabIndex={-1} className="autorzy__tytul">
        Skąd są zdjęcia
      </h2>
      <p>
        Zdjęcia preparatów pochodzą z&nbsp;książki „Przewodnik do ćwiczeń z&nbsp;histologii. Semestr&nbsp;I”. Autorzy:
        M.&nbsp;Brzozowa-Zasada, M.&nbsp;Michalski, Ł.&nbsp;Mielańczyk, A.&nbsp;Piecuch, Śląski Uniwersytet Medyczny
        w&nbsp;Katowicach.
      </p>
      <p>
        Licencja:{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/deed.pl" target="_blank" rel="license noreferrer">
          Creative Commons Uznanie autorstwa 4.0 (CC&nbsp;BY&nbsp;4.0)
          <span className="ukryte">, otwiera się w&nbsp;nowej karcie</span>
        </a>
        . Zdjęcia są wycięte z&nbsp;książki. Wersje bez podpisów na zdjęciu i&nbsp;kolorowe wzory w&nbsp;aplikacji to
        przeróbki tych zdjęć.
      </p>
    </footer>
  );
}
