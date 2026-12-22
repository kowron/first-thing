import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { IkonaPowtorz } from '../komponenty/Ikony';
import { Przelacznik } from '../komponenty/Przelacznik';
import { opisZakresu, pulaRundy, wybraneZajecia } from '../komponenty/runda';
import { sierotki } from '../komponenty/typografia';
import { idZBledem, stanPreparatu } from '../logika/postep';
import { liczbaPytan, type DlugoscRundy } from '../logika/pytania';
import { odmiana, preparatow } from '../logika/tekst';
import type { Tryb } from '../logika/ustawienia';
import { useStan } from '../stan';
import { szkielkoCwiczenia } from '../wzory/katalog';
import { Szkielko } from '../wzory/Szkielko';
import './Rozpoznawanie.css';

const pytan = (n: number) => `${n} ${odmiana(n, 'pytanie', 'pytania', 'pytań')}`;

export function Rozpoznawanie() {
  const { postep, ustawienia, zmienUstawienia, rozpocznijRunde } = useStan();
  const navigate = useNavigate();
  const wybrane = wybraneZajecia(ustawienia);
  const pula = pulaRundy(ustawienia);
  const n = liczbaPytan(ustawienia.dlugosc, pula.length);
  const bledy = useMemo(() => idZBledem(postep, PREPARATY), [postep]);

  const graj = (ids: string[], dlugosc?: DlugoscRundy) => {
    rozpocznijRunde(ids, dlugosc ? { dlugosc } : undefined);
    navigate('/gra');
  };

  const przelacz = (nr: number) => {
    zmienUstawienia({
      wybraneZajecia: wybrane.includes(nr) ? wybrane.filter((x) => x !== nr) : [...wybrane, nr].sort((a, b) => a - b),
    });
  };

  // Po „z” dopełniacz: „z 1 preparatu”, „z 33 preparatów”.
  const opis = `${pytan(n)} z\u00a0${pula.length} ${pula.length === 1 ? 'preparatu' : 'preparatów'}, ${opisZakresu(wybrane)}.`;

  return (
    <div className={`rozpoznawanie strona${wybrane.length ? ' rozpoznawanie--wybor' : ''}`}>
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Rozpoznawanie</h1>
        <p className="wstep">
          Widzisz zdjęcie preparatu i&nbsp;nazywasz tkankę. Narząd pokaże się dopiero po odpowiedzi. Preparaty, które ci się
          mylą, trafiają się częściej.
        </p>
      </header>

      <div className="rozpoznawanie__uklad">
        <section className="zakres" aria-labelledby="zakres-tytul">
          <div className="zakres__glowa">
            <h2 id="zakres-tytul" className="sekcja-tytul">
              Z których ćwiczeń?
            </h2>
            {wybrane.length > 0 ? (
              <button
                type="button"
                className="link-przycisk zakres__wyczysc"
                onClick={() => zmienUstawienia({ wybraneZajecia: [] })}
              >
                Wyczyść wybór
              </button>
            ) : (
              <p className="zakres__opis">Bez zaznaczenia pytania są ze wszystkich.</p>
            )}
          </div>
          <ul className={`cwiczenia${wybrane.length ? ' cwiczenia--wybor' : ''}`}>
            {ZAJECIA.map((z) => {
              const prep = preparatyZajec(z.nr);
              const opanowane = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
              return (
                <li key={z.nr}>
                  <button
                    type="button"
                    className="cwiczenie"
                    aria-pressed={wybrane.includes(z.nr)}
                    onClick={() => przelacz(z.nr)}
                    data-kreci
                  >
                    <span className="cwiczenie__szklo" aria-hidden="true">
                      <Szkielko wzor={szkielkoCwiczenia(z.nr)} kreci />
                      <span className="cwiczenie__nr">{z.nr}</span>
                    </span>
                    <span className="cwiczenie__tekst">
                      <span className="cwiczenie__tytul">
                        <span className="ukryte">Ćwiczenie {z.nr}: </span>
                        {sierotki(z.tytul)}
                      </span>
                      <span className="cwiczenie__ile">
                        {preparatow(prep.length)}
                        {opanowane > 0 && `, opanowane\u00a0${opanowane}`}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <aside className="runda" aria-labelledby="runda-tytul">
          <h2 id="runda-tytul" className="runda__tytul">
            Twoja runda
          </h2>
          <Przelacznik<Tryb>
            etykieta="Jak odpowiadasz"
            wartosc={ustawienia.tryb}
            opcje={[
              { wartosc: 'wybor', tekst: 'Wybór z 4' },
              { wartosc: 'wpisz', tekst: 'Wpisuję nazwę' },
            ]}
            onZmiana={(tryb) => zmienUstawienia({ tryb })}
          />
          <Przelacznik<DlugoscRundy>
            etykieta="Ile pytań"
            wartosc={ustawienia.dlugosc}
            opcje={[
              { wartosc: 10, tekst: '10' },
              { wartosc: 20, tekst: '20' },
              { wartosc: 'wszystkie', tekst: 'Wszystkie' },
            ]}
            onZmiana={(dlugosc) => zmienUstawienia({ dlugosc })}
          />
          <p className="runda__opis" aria-live="polite">
            {opis}
          </p>
          <div className="runda__akcje">
            <button
              type="button"
              className="przycisk przycisk--glowny przycisk--duzy przycisk--szeroki"
              onClick={() => graj(pula.map((p) => p.id))}
            >
              Zacznij rundę
            </button>
            <button
              type="button"
              className="przycisk przycisk--drugi przycisk--duzy przycisk--szeroki"
              disabled={bledy.length === 0}
              onClick={() => graj(bledy, 'wszystkie')}
            >
              <IkonaPowtorz rozmiar={18} />
              Powtórz błędy
              {bledy.length > 0 && <span className="licznik">{bledy.length}</span>}
            </button>
            {bledy.length === 0 && <p className="runda__drobny">Tu wrócą preparaty, które ostatnio ci się pomyliły.</p>}
          </div>
        </aside>
      </div>

      {/* Telefon: gdy coś jest zaznaczone, start jest zawsze pod ręką. */}
      {wybrane.length > 0 && (
        <div className="pasek-wyboru">
          <p className="pasek-wyboru__tekst">
            {pytan(n)}, {opisZakresu(wybrane)}
          </p>
          <button type="button" className="przycisk przycisk--glowny" onClick={() => graj(pula.map((p) => p.id))}>
            Zacznij rundę
          </button>
        </div>
      )}
    </div>
  );
}
