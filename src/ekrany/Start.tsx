import { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router';
import { CZY_DEMO, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { IkonaPowtorz, IkonaStrzalka, IkonaZamknij } from '../komponenty/Ikony';
import { Liczba } from '../komponenty/Liczba';
import { Okular } from '../komponenty/Okular';
import { PasekStanow } from '../komponenty/PasekStanow';
import { Przelacznik } from '../komponenty/Przelacznik';
import { rzymska } from '../komponenty/rzymskie';
import { Szkielko } from '../komponenty/Szkielko';
import { sierotki } from '../komponenty/typografia';
import { idZBledem, kategoria, stanPreparatu, statystyki } from '../logika/postep';
import type { DlugoscRundy } from '../logika/pytania';
import { odmiana, preparatow } from '../logika/tekst';
import type { Tryb } from '../logika/ustawienia';
import { useStan } from '../stan';
import './Start.css';

/** Tytuł strony tytułowej; w kopii pod lupą bez animacji i znaczników pomiaru. */
function Tytul({ klon = false }: { klon?: boolean }) {
  return (
    <>
      <span className={`tytul__linia${klon ? '' : ' wynurz'}`} data-linia={klon ? undefined : ''}>
        Co widać
      </span>
      <span className={`tytul__linia tytul__linia--wciecie${klon ? '' : ' wynurz'}`} data-linia={klon ? undefined : ''}>
        <em>
          pod mikro<span data-lupa={klon ? undefined : ''}>skope</span>m?
        </em>
      </span>
    </>
  );
}

export function Start() {
  const { postep, ustawienia, zmienUstawienia, rozpocznijRunde } = useStan();
  const navigate = useNavigate();
  const glowa = useRef<HTMLDivElement>(null);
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
        <p className="tytul__kicker">
          <span className="kapitaliki">Tablice do ćwiczeń z&nbsp;histologii</span>
          {CZY_DEMO && <span className="tytul__demo">Wersja demonstracyjna&nbsp;— dane przykładowe</span>}
        </p>

        <div className="tytul__glowa" ref={glowa}>
          <h1 id="powitanie-tytul" className="tytul__naglowek">
            <Tytul />
          </h1>
          <Okular kontener={glowa}>
            <p className="tytul__naglowek">
              <Tytul klon />
            </p>
          </Okular>
        </div>

        <div className="tytul__dol">
          <div className="tytul__lewa" data-omin-lupe="">
            <p className="tytul__opis">
              Patrzysz na preparat i&nbsp;rozpoznajesz, co to jest. Krótkie rundy, spokojne tempo&nbsp;— postęp zapisuje
              się sam, w&nbsp;tej przeglądarce.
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

          <aside className="bilans" aria-label="Postęp ogólny" data-omin-lupe="">
            <p className="bilans__glowa kapitaliki">Stan opanowania</p>
            <p className="bilans__liczba" aria-hidden="true">
              <Liczba
                wartosc={st.opanowane}
                className={`bilans__duza${st.opanowane === 0 ? ' bilans__duza--zero' : ''}`}
                czas={1200}
              />
              <span className="bilans__z">
                z&nbsp;<span className="liczby">{st.wszystkie}</span>
              </span>
            </p>
            <p className="bilans__zdanie">
              <span className="ukryte">
                Opanowane {st.opanowane} z {st.wszystkie} preparatów.
              </span>
              <span aria-hidden="true">
                {odmiana(st.opanowane, 'preparat opanowany', 'preparaty opanowane', 'preparatów opanowanych')}
                {st.opanowane < st.wszystkie ? '\u00a0— reszta czeka w\u00a0spisie.' : '\u00a0— cały atlas w\u00a0oku.'}
              </span>
            </p>
            <PasekStanow opanowane={st.opanowane} wNauce={st.wNauce} wszystkie={st.wszystkie} />
          </aside>
        </div>
      </section>

      <section className="spis" aria-labelledby="zajecia-tytul">
        <header className="spis__glowa">
          <h2 id="zajecia-tytul" className="spis__tytul">
            Spis treści
          </h2>
          <p className="spis__opis">
            Zaznacz zajęcia, z&nbsp;których chcesz ćwiczyć&nbsp;— zaznaczone dostają zakładkę. Bez zaznaczenia runda obejmuje cały
            atlas.
          </p>
        </header>

        <ol className="rozdzialy">
          {ZAJECIA.map((z, i) => {
            const prep = preparatyZajec(z.nr);
            const zaznaczone = wybrane.includes(z.nr);
            const opanowane = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
            return (
              <li key={z.nr} style={{ animationDelay: `${160 + Math.min(i, 12) * 60}ms` }}>
                <button
                  type="button"
                  className={`rozdzial${zaznaczone ? ' rozdzial--wybrany' : ''}`}
                  aria-pressed={zaznaczone}
                  onClick={() => przelacz(z.nr)}
                >
                  <span className="rozdzial__wstazka" aria-hidden="true" />
                  <span className="rozdzial__numer" aria-hidden="true">
                    {rzymska(z.nr)}.
                  </span>
                  <span className="rozdzial__tresc">
                    <span className="rozdzial__wiersz">
                      <span className="rozdzial__tytul z-prowadnica">
                        <span className="ukryte">Zajęcia {z.nr}: </span>
                        {sierotki(z.tytul)}
                        <span className="prowadnica rozdzial__kropki" aria-hidden="true" />
                      </span>
                      <span className="rozdzial__ile">
                        {prep.length}
                        <span className="ukryte"> {odmiana(prep.length, 'preparat', 'preparaty', 'preparatów')}</span>
                      </span>
                    </span>
                    {prep.length > 0 && (
                      <span className="rozdzial__lista" aria-hidden="true">
                        {sierotki(prep.map((p) => p.nazwa).join('\u00a0· '))}
                      </span>
                    )}
                    <span className="rozdzial__stopka" aria-hidden="true">
                      <span className="pudelko">
                        {prep.map((p) => {
                          const s = stanPreparatu(postep, p.id);
                          return <Szkielko key={p.id} stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={30} />;
                        })}
                      </span>
                      {opanowane > 0 && (
                        <span className="rozdzial__opanowane">
                          {opanowane}/{prep.length} opanowane
                        </span>
                      )}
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
          <span className="pasek-wyboru__wstazka" aria-hidden="true" />
          <p className="pasek-wyboru__tekst">
            <span className="pasek-wyboru__rzymskie" aria-hidden="true">
              {wybrane.map(rzymska).join('\u00a0· ')}
            </span>
            <span className="pasek-wyboru__opis">
              <span className="ukryte">Wybrane zajęcia: {wybrane.length}, </span>
              <span className="liczby">{preparatow(pulaWybranych.length)}</span>
            </span>
          </p>
          <button
            type="button"
            className="pasek-wyboru__wyczysc"
            onClick={() => zmienUstawienia({ wybraneZajecia: [] })}
            aria-label="Wyczyść wybór zajęć"
            title="Wyczyść wybór"
            tabIndex={wybrane.length ? 0 : -1}
          >
            <IkonaZamknij rozmiar={18} />
          </button>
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
