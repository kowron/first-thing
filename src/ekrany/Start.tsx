import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { CZY_DEMO, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { IkonaPowtorz, IkonaPtaszek, IkonaStrzalka, IkonaZamknij } from '../komponenty/Ikony';
import { Liczba } from '../komponenty/Liczba';
import { Okular } from '../komponenty/Okular';
import { PasekStanow } from '../komponenty/PasekStanow';
import { Przelacznik } from '../komponenty/Przelacznik';
import { rzymska } from '../komponenty/rzymskie';
import { Szkielko } from '../komponenty/Szkielko';
import { idZBledem, kategoria, stanPreparatu, statystyki } from '../logika/postep';
import type { DlugoscRundy } from '../logika/pytania';
import { odmiana, preparatow } from '../logika/tekst';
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
      <section className="tytul" aria-labelledby="powitanie-tytul">
        <div className="tytul__tekst">
          <p className="tytul__kicker">
            <span className="kapitaliki">Tablice do ćwiczeń</span>
            {CZY_DEMO && <span className="tytul__demo">Wersja demonstracyjna — dane przykładowe</span>}
          </p>
          <h1 id="powitanie-tytul" className="tytul__naglowek">
            <span className="tytul__linia">Co widać</span>
            <span className="tytul__linia tytul__linia--wciecie">
              <em>pod mikroskopem?</em>
            </span>
          </h1>
          <div className="tytul__dol">
            <p className="tytul__opis">
              Patrzysz na preparat i rozpoznajesz, co to jest. Krótkie rundy, spokojne tempo — postęp
              zapisuje się sam, w tej przeglądarce.
            </p>
            <div className="tytul__przyciski">
              <button
                type="button"
                className="przycisk przycisk--glowny przycisk--duzy"
                onClick={() => graj(wybrane.length ? pulaWybranych.map((p) => p.id) : PREPARATY.map((p) => p.id))}
              >
                Zacznij rundę
                <IkonaStrzalka rozmiar={18} className="przycisk__strzalka" />
              </button>
              <button
                type="button"
                className="przycisk przycisk--drugi przycisk--duzy"
                disabled={bledy.length === 0}
                onClick={() => graj(bledy, 'wszystkie')}
                title={bledy.length === 0 ? 'Na razie nie ma błędów do powtórki' : undefined}
              >
                <IkonaPowtorz rozmiar={17} />
                Powtórz błędy
                {bledy.length > 0 && <span className="licznik">{bledy.length}</span>}
              </button>
            </div>
          </div>
        </div>

        <figure className="tytul__frontyspis">
          <Okular />
          <figcaption className="tytul__ryc">
            <span className="tytul__ryc-nr">Ryc. 1.</span> Pole widzenia okularu — czyste, gotowe na pierwszy preparat.
          </figcaption>
        </figure>
      </section>

      <section className="bilans" aria-label="Postęp ogólny">
        <p className="bilans__liczba" aria-hidden="true">
          <Liczba wartosc={st.opanowane} className="bilans__duza" />
          <span className="bilans__z">
            z <span className="liczby">{st.wszystkie}</span>
          </span>
        </p>
        <div className="bilans__opis">
          <p className="bilans__zdanie">
            <span className="ukryte">
              Opanowane {st.opanowane} z {st.wszystkie} preparatów.
            </span>
            <span aria-hidden="true">
              {odmiana(st.opanowane, 'preparat opanowany', 'preparaty opanowane', 'preparatów opanowanych')} — reszta czeka w
              spisie poniżej.
            </span>
          </p>
          <PasekStanow opanowane={st.opanowane} wNauce={st.wNauce} wszystkie={st.wszystkie} />
        </div>
      </section>

      <section className="spis" aria-labelledby="zajecia-tytul">
        <div className="spis__glowa">
          <div>
            <h2 id="zajecia-tytul" className="sekcja-tytul">
              Spis <em>treści</em>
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
                { wartosc: 'wszystkie', tekst: 'wszystkie' },
              ]}
              onZmiana={(dlugosc) => zmienUstawienia({ dlugosc })}
            />
          </div>
        </div>

        <ol className="rozdzialy">
          {ZAJECIA.map((z, i) => {
            const prep = preparatyZajec(z.nr);
            const zaznaczone = wybrane.includes(z.nr);
            return (
              <li key={z.nr} style={{ animationDelay: `${120 + i * 90}ms` }}>
                <button
                  type="button"
                  className={`rozdzial${zaznaczone ? ' rozdzial--wybrany' : ''}`}
                  aria-pressed={zaznaczone}
                  onClick={() => przelacz(z.nr)}
                >
                  <span className="rozdzial__znak" aria-hidden="true">
                    <IkonaPtaszek rozmiar={18} strokeWidth={2.2} />
                  </span>
                  <span className="rozdzial__numer" aria-hidden="true">
                    {rzymska(z.nr)}
                  </span>
                  <span className="rozdzial__tresc">
                    <span className="rozdzial__etykieta">Zajęcia {z.nr}</span>
                    <span className="rozdzial__tytul">
                      <span className="rozdzial__tytul-tekst">{z.tytul}</span>
                    </span>
                    <span className="rozdzial__lista" aria-hidden="true">
                      {prep.map((p) => p.nazwa).join(' · ')}
                    </span>
                  </span>
                  <span className="rozdzial__prawa">
                    <span className="rozdzial__liczba">
                      <span className="rozdzial__ile">{prep.length}</span>
                      <span className="rozdzial__ile-opis">{odmiana(prep.length, 'preparat', 'preparaty', 'preparatów')}</span>
                    </span>
                    <span className="pudelko" aria-hidden="true">
                      {prep.map((p) => {
                        const s = stanPreparatu(postep, p.id);
                        return <Szkielko key={p.id} stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={36} />;
                      })}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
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
            <span className="pasek-wyboru__rzymskie" aria-hidden="true">
              {wybrane.map(rzymska).join(' · ')}
            </span>
            <span className="pasek-wyboru__opis">
              <span className="ukryte">Wybrane zajęcia: {wybrane.length}, </span>
              <span className="liczby">{preparatow(pulaWybranych.length)}</span>
            </span>
          </p>
          <button
            type="button"
            className="przycisk przycisk--glowny"
            onClick={() => graj(pulaWybranych.map((p) => p.id))}
            tabIndex={wybrane.length ? 0 : -1}
          >
            Graj z wybranych
            <IkonaStrzalka rozmiar={18} className="przycisk__strzalka" />
          </button>
        </div>
      </div>
    </div>
  );
}
