import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { CZY_DEMO, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { IkonaPowtorz, IkonaPtaszek, IkonaZamknij } from '../komponenty/Ikony';
import { KompozycjaSzkielek } from '../komponenty/KompozycjaSzkielek';
import { PasekStanow } from '../komponenty/PasekStanow';
import { Przelacznik } from '../komponenty/Przelacznik';
import { Szkielko } from '../komponenty/Szkielko';
import { idZBledem, kategoria, stanPreparatu, statystyki } from '../logika/postep';
import type { DlugoscRundy } from '../logika/pytania';
import { preparatow } from '../logika/tekst';
import type { Tryb } from '../logika/ustawienia';
import { useStan } from '../stan';
import './Start.css';

export function Start() {
  const { postep, ustawienia, zmienUstawienia, rozpocznijRunde } = useStan();
  const navigate = useNavigate();
  const wybrane = ustawienia.wybraneZajecia.filter((nr) => ZAJECIA.some((z) => z.nr === nr));
  const st = statystyki(postep, PREPARATY);
  const bledy = useMemo(() => idZBledem(postep, PREPARATY), [postep]);

  const pulaWybranych = PREPARATY.filter((p) => wybrane.includes(p.zajecia));

  const graj = (ids: string[], dlugosc?: DlugoscRundy) => {
    rozpocznijRunde(ids, dlugosc ? { dlugosc } : undefined);
    navigate('/gra');
  };

  const przelacz = (nr: number) => {
    zmienUstawienia({
      wybraneZajecia: wybrane.includes(nr) ? wybrane.filter((n) => n !== nr) : [...wybrane, nr].sort((a, b) => a - b),
    });
  };

  return (
    <div className={`start strona${wybrane.length ? ' start--z-paskiem' : ''}`}>
      <section className="powitanie" aria-labelledby="powitanie-tytul">
        <div className="powitanie__tekst">
          {CZY_DEMO && (
            <p className="pigulka-demo">
              <span className="pigulka-demo__kropka" aria-hidden="true" />
              Wersja demonstracyjna — dane przykładowe
            </p>
          )}
          <h1 id="powitanie-tytul" className="powitanie__tytul">
            Co widać pod mikroskopem?
          </h1>
          <p className="powitanie__opis">
            Patrzysz na preparat i rozpoznajesz, co to jest. Krótkie rundy, spokojne tempo — postęp zapisuje się sam.
          </p>
          <div className="powitanie__przyciski">
            <button
              type="button"
              className="przycisk przycisk--glowny przycisk--duzy"
              onClick={() => graj(wybrane.length ? pulaWybranych.map((p) => p.id) : PREPARATY.map((p) => p.id))}
            >
              Zacznij rundę
            </button>
            <button
              type="button"
              className="przycisk przycisk--drugi przycisk--duzy"
              disabled={bledy.length === 0}
              onClick={() => graj(bledy, 'wszystkie')}
              title={bledy.length === 0 ? 'Na razie nie ma błędów do powtórki' : undefined}
            >
              <IkonaPowtorz rozmiar={18} />
              Powtórz moje błędy
              {bledy.length > 0 && <span className="licznik">{bledy.length}</span>}
            </button>
          </div>
        </div>
        <div className="powitanie__ilustracja">
          <KompozycjaSzkielek />
        </div>
      </section>

      <section className="karta postep-ogolny" aria-label="Postęp ogólny">
        <p className="postep-ogolny__tekst">
          Opanowane <strong className="liczby">{st.opanowane}</strong> z{' '}
          <span className="liczby">{st.wszystkie}</span> preparatów
        </p>
        <PasekStanow opanowane={st.opanowane} wNauce={st.wNauce} wszystkie={st.wszystkie} />
      </section>

      <section className="zajecia-sekcja" aria-labelledby="zajecia-tytul">
        <div className="zajecia-sekcja__naglowek">
          <div>
            <h2 id="zajecia-tytul" className="sekcja-tytul">
              Zajęcia
            </h2>
            <p className="sekcja-opis">Zaznacz zajęcia, z których chcesz ćwiczyć. Bez zaznaczenia gra obejmuje wszystkie.</p>
          </div>
          <div className="ustawienia" aria-label="Ustawienia rundy">
            <Przelacznik<Tryb>
              etykieta="Tryb"
              wartosc={ustawienia.tryb}
              opcje={[
                { wartosc: 'wybor', tekst: 'Wybór z 4' },
                { wartosc: 'wpisz', tekst: 'Wpisz nazwę' },
              ]}
              onZmiana={(tryb) => zmienUstawienia({ tryb })}
            />
            <Przelacznik<DlugoscRundy>
              etykieta="Długość rundy"
              wartosc={ustawienia.dlugosc}
              opcje={[
                { wartosc: 10, tekst: '10' },
                { wartosc: 20, tekst: '20' },
                { wartosc: 'wszystkie', tekst: 'Wszystkie' },
              ]}
              onZmiana={(dlugosc) => zmienUstawienia({ dlugosc })}
            />
          </div>
        </div>

        <ul className="siatka-zajec">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const zaznaczone = wybrane.includes(z.nr);
            return (
              <li key={z.nr}>
                <button
                  type="button"
                  className={`karta-zajec${zaznaczone ? ' karta-zajec--wybrana' : ''}`}
                  aria-pressed={zaznaczone}
                  onClick={() => przelacz(z.nr)}
                >
                  <span className="karta-zajec__gora">
                    <span className="pigulka">Zajęcia {z.nr}</span>
                    <span className="karta-zajec__znak" aria-hidden="true">
                      <IkonaPtaszek rozmiar={16} strokeWidth={2.6} />
                    </span>
                  </span>
                  <span className="karta-zajec__tytul">{z.tytul}</span>
                  <span className="karta-zajec__liczba">{preparatow(prep.length)}</span>
                  <span className="pudelko" aria-hidden="true">
                    {prep.map((p) => {
                      const s = stanPreparatu(postep, p.id);
                      return <Szkielko key={p.id} stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={48} />;
                    })}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className={`pasek-wyboru${wybrane.length ? ' pasek-wyboru--widoczny' : ''}`} aria-hidden={!wybrane.length}>
        <div className="pasek-wyboru__wnetrze">
          <button
            type="button"
            className="pasek-wyboru__wyczysc"
            onClick={() => zmienUstawienia({ wybraneZajecia: [] })}
            aria-label="Wyczyść wybór zajęć"
            tabIndex={wybrane.length ? 0 : -1}
          >
            <IkonaZamknij rozmiar={18} />
          </button>
          <p className="pasek-wyboru__tekst">
            Wybrane zajęcia: <strong className="liczby">{wybrane.length}</strong>
            <span className="pasek-wyboru__kropka" aria-hidden="true">·</span>
            <span className="liczby">{preparatow(pulaWybranych.length)}</span>
          </p>
          <button
            type="button"
            className="przycisk przycisk--glowny"
            onClick={() => graj(pulaWybranych.map((p) => p.id))}
            tabIndex={wybrane.length ? 0 : -1}
          >
            Graj z wybranych
          </button>
        </div>
      </div>
    </div>
  );
}
