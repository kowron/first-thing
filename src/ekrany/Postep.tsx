import { useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { Dialog } from '../komponenty/Dialog';
import { PasekStanow } from '../komponenty/PasekStanow';
import { Szkielko } from '../komponenty/Szkielko';
import { sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { kategoria, najczesciejMylone, stanPreparatu, statystyki } from '../logika/postep';
import { odmiana, procent } from '../logika/tekst';
import { Liczba } from '../komponenty/Liczba';
import { rzymska } from '../komponenty/rzymskie';
import { useStan } from '../stan';
import './Postep.css';

export function Postep() {
  const { postep, wyzerujPostep } = useStan();
  const [potwierdz, setPotwierdz] = useState(false);
  const [wyzerowano, setWyzerowano] = useState(false);
  const st = statystyki(postep, PREPARATY);
  const mylone = najczesciejMylone(postep, PREPARATY, 8);
  const pusty = st.proby === 0 && st.rundy === 0;

  const glowne = [
    { etykieta: 'Opanowane', wartosc: st.opanowane, stan: 'opanowany' as const },
    { etykieta: 'W\u00a0nauce', wartosc: st.wNauce, stan: 'nauka' as const },
    { etykieta: 'Nowe', wartosc: st.nowe, stan: 'nowy' as const },
  ];

  return (
    <div className="postep strona">
      <header className="postep__glowa">
        <div>
          <p className="postep__kicker kapitaliki">Księga nauki</p>
          <h1 className="postep__tytul">
            Rejestr <em>postępu</em>
          </h1>
        </div>
        <p className="postep__opis">
          Każda dobra odpowiedź przybliża preparat do opanowania, a&nbsp;pomyłka cofa go do nauki. Postęp jest zapisany tylko
          w&nbsp;tej przeglądarce.
        </p>
      </header>

      <section className="rejestr" aria-label="Liczby ogólne">
        <ul className="rejestr__glowne">
          {glowne.map((k, i) => (
            <li
              key={k.etykieta}
              className={`rejestr__pozycja rejestr__pozycja--${k.stan}`}
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <span className="rejestr__etykieta">
                <Szkielko stan={k.stan} szerokosc={30} />
                {k.etykieta}
              </span>
              <Liczba
                wartosc={k.wartosc}
                className={`rejestr__liczba${k.wartosc === 0 ? ' rejestr__liczba--zero' : ''}`}
                czas={1100}
              />
            </li>
          ))}
        </ul>
        <dl className="rejestr__poboczne">
          <div>
            <dt>Skuteczność</dt>
            <dd className="liczby">{procent(st.skutecznosc)}</dd>
          </div>
          <div>
            <dt>Rozegrane rundy</dt>
            <dd className="liczby">{st.rundy}</dd>
          </div>
          <div>
            <dt>Wszystkie preparaty</dt>
            <dd className="liczby">{st.wszystkie}</dd>
          </div>
        </dl>
        <div className="rejestr__pasek">
          <PasekStanow opanowane={st.opanowane} wNauce={st.wNauce} wszystkie={st.wszystkie} legenda={false} />
          <p className="rejestr__skala" aria-hidden="true">
            <span>0</span>
            <span>
              {st.wszystkie} {odmiana(st.wszystkie, 'tablica', 'tablice', 'tablic')}
            </span>
          </p>
        </div>
        {pusty && (
          <p className="rejestr__pusto">
            Rejestr czeka na pierwszy wpis. Po pierwszej rundzie pojawią się tu liczby, a&nbsp;szkiełka w&nbsp;pudełkach nabiorą
            barw.
          </p>
        )}
      </section>

      <section aria-labelledby="pudelka-tytul" className="postep__sekcja">
        <div className="postep__sekcja-glowa">
          <h2 id="pudelka-tytul" className="sekcja-tytul">
            Pudełka <em>z&nbsp;preparatami</em>
          </h2>
          <p className="sekcja-opis">
            Plamka na szkiełku pokazuje stan: złota&nbsp;— w&nbsp;nauce, zielona&nbsp;— opanowany. Karminowa kropka to ostatnia
            pomyłka.
          </p>
        </div>
        <ol className="pudelka">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const opanowane = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
            const pelne = prep.length > 0 && opanowane === prep.length;
            return (
              <li key={z.nr} className={`pudelko-zajec${pelne ? ' pudelko-zajec--pelne' : ''}`}>
                <span className="pudelko-zajec__numer" aria-hidden="true">
                  {rzymska(z.nr)}.
                </span>
                <h3 className="pudelko-zajec__tytul">
                  <span className="ukryte">Zajęcia {z.nr}: </span>
                  {sierotki(z.tytul)}
                </h3>
                {prep.length > 0 ? (
                  <ul className="taca">
                    {prep.map((p) => {
                      const s = stanPreparatu(postep, p.id);
                      return (
                        <li key={p.id}>
                          <Link to={`/atlas/${p.id}`} className="taca__dolek" title={p.nazwa}>
                            <Szkielko stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={54} etykieta={p.nazwa} />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="taca taca--pusta">Brak tablic w&nbsp;tym rozdziale.</p>
                )}
                <span className="pudelko-zajec__licznik">
                  <span className="pudelko-zajec__ulamek">
                    <span className={`pudelko-zajec__ile${opanowane === 0 ? ' pudelko-zajec__ile--zero' : ''}`}>{opanowane}</span>
                    <span className="pudelko-zajec__z">/&thinsp;{prep.length}</span>
                  </span>
                  <span className="pudelko-zajec__opis">opanowane</span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="mylone-tytul" className="postep__sekcja">
        <div className="postep__sekcja-glowa">
          <h2 id="mylone-tytul" className="sekcja-tytul">
            Najczęściej <em>mylone</em>
          </h2>
        </div>
        {mylone.length === 0 ? (
          <div className="mylone-pusto">
            <p className="mylone-pusto__tytul">Na razie nic.</p>
            <p className="mylone-pusto__opis">Gdy coś zacznie się mylić, pojawi się tutaj.</p>
          </div>
        ) : (
          <ol className="mylone">
            {mylone.map((m, i) => (
              <li key={m.preparat.id} style={{ animationDelay: `${i * 70}ms` }}>
                <Link to={`/atlas/${m.preparat.id}`} className="mylony">
                  <span className="mylony__nr" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="mylony__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(m.preparat.obrazy[0])} alt="" loading="lazy" maly />
                  </span>
                  <span className="mylony__tresc">
                    <span className="mylony__nazwa">{sierotki(m.preparat.nazwa)}</span>
                    {m.zCzym.length > 0 && (
                      <span className="mylony__z">mylony z: {sierotki(m.zCzym.slice(0, 2).map((p) => p.nazwa).join(', '))}</span>
                    )}
                  </span>
                  <span className="mylony__licznik">
                    <span className="mylony__ile">{m.bledy}</span> {odmiana(m.bledy, 'błąd', 'błędy', 'błędów')}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="zerowanie" aria-labelledby="zerowanie-tytul">
        <div className="zerowanie__tekst">
          <h2 id="zerowanie-tytul" className="zerowanie__tytul">
            Zacząć od nowa?
          </h2>
          <p className="zerowanie__opis" aria-live="polite">
            {wyzerowano
              ? 'Postęp został wyzerowany.'
              : 'Wyzerowanie usuwa poziomy opanowania, statystyki i\u00a0historię pomyłek.'}
          </p>
        </div>
        <button type="button" className="przycisk przycisk--drugi" onClick={() => setPotwierdz(true)}>
          Wyzeruj postęp
        </button>
      </section>

      <Dialog
        otwarty={potwierdz}
        tytul="Wyzerować postęp?"
        potwierdz="Tak, wyzeruj"
        onPotwierdz={() => {
          wyzerujPostep();
          setPotwierdz(false);
          setWyzerowano(true);
        }}
        onZamknij={() => setPotwierdz(false)}
      >
        Wszystkie preparaty wrócą do stanu „nowy”. Tej operacji nie da się cofnąć.
      </Dialog>
    </div>
  );
}
