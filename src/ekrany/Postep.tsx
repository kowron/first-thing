import { useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { Dialog } from '../komponenty/Dialog';
import { PasekStanow } from '../komponenty/PasekStanow';
import { Szkielko } from '../komponenty/Szkielko';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { kategoria, najczesciejMylone, stanPreparatu, statystyki } from '../logika/postep';
import { odmiana, procent } from '../logika/tekst';
import { useStan } from '../stan';
import './Postep.css';

export function Postep() {
  const { postep, wyzerujPostep } = useStan();
  const [potwierdz, setPotwierdz] = useState(false);
  const [wyzerowano, setWyzerowano] = useState(false);
  const st = statystyki(postep, PREPARATY);
  const mylone = najczesciejMylone(postep, PREPARATY, 8);

  const kafle = [
    { etykieta: 'Opanowane', wartosc: String(st.opanowane), stan: 'opanowany' as const },
    { etykieta: 'W nauce', wartosc: String(st.wNauce), stan: 'nauka' as const },
    { etykieta: 'Nowe', wartosc: String(st.nowe), stan: 'nowy' as const },
    { etykieta: 'Skuteczność', wartosc: procent(st.skutecznosc) },
    { etykieta: 'Rozegrane rundy', wartosc: String(st.rundy) },
  ];

  return (
    <div className="postep strona">
      <header className="strona__naglowek">
        <h1 className="strona__tytul">Postęp</h1>
        <p className="strona__opis">
          Każda dobra odpowiedź przybliża preparat do opanowania, a pomyłka cofa go do nauki. Postęp jest zapisany tylko w tej przeglądarce.
        </p>
      </header>

      <ul className="kafle">
        {kafle.map((k) => (
          <li key={k.etykieta} className="kafel">
            <span className="kafel__wartosc liczby">{k.wartosc}</span>
            <span className="kafel__etykieta">
              {k.stan && <Szkielko stan={k.stan} szerokosc={30} />}
              {k.etykieta}
            </span>
          </li>
        ))}
      </ul>

      <section className="karta postep__pasek" aria-label="Rozkład stanów">
        <PasekStanow opanowane={st.opanowane} wNauce={st.wNauce} wszystkie={st.wszystkie} />
      </section>

      <section aria-labelledby="pudelka-tytul" className="postep__sekcja">
        <h2 id="pudelka-tytul" className="sekcja-tytul">
          Pudełka z preparatami
        </h2>
        <p className="sekcja-opis">Plamka na szkiełku pokazuje stan, koralowa kropka — ostatnią pomyłkę.</p>
        <ul className="pudelka">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const opanowane = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
            return (
              <li key={z.nr} className="karta pudelko-zajec">
                <div className="pudelko-zajec__naglowek">
                  <span className="pigulka">Zajęcia {z.nr}</span>
                  <h3 className="pudelko-zajec__tytul">{z.tytul}</h3>
                  <span className="pudelko-zajec__licznik liczby">
                    {opanowane}/{prep.length}
                  </span>
                </div>
                <ul className="pudelko pudelko--duze">
                  {prep.map((p) => {
                    const s = stanPreparatu(postep, p.id);
                    return (
                      <li key={p.id}>
                        <Link to={`/atlas/${p.id}`} className="pudelko__link" title={p.nazwa}>
                          <Szkielko stan={kategoria(s.poziom)} blad={s.ostatniBlad} szerokosc={54} etykieta={p.nazwa} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="mylone-tytul" className="postep__sekcja">
        <h2 id="mylone-tytul" className="sekcja-tytul">
          Najczęściej mylone
        </h2>
        {mylone.length === 0 ? (
          <p className="sekcja-opis">Na razie nic. Gdy coś zacznie się mylić, pojawi się tutaj.</p>
        ) : (
          <ol className="mylone">
            {mylone.map((m) => (
              <li key={m.preparat.id}>
                <Link to={`/atlas/${m.preparat.id}`} className="mylony">
                  <span className="mylony__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(m.preparat.obrazy[0])} alt="" loading="lazy" maly />
                  </span>
                  <span className="mylony__tresc">
                    <span className="mylony__nazwa">{m.preparat.nazwa}</span>
                    {m.zCzym.length > 0 && (
                      <span className="mylony__z">Mylony z: {m.zCzym.slice(0, 2).map((p) => p.nazwa).join(', ')}</span>
                    )}
                  </span>
                  <span className="mylony__licznik">
                    <span className="liczby">{m.bledy}</span> {odmiana(m.bledy, 'błąd', 'błędy', 'błędów')}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="postep__zerowanie" aria-labelledby="zerowanie-tytul">
        <div>
          <h2 id="zerowanie-tytul" className="postep__zerowanie-tytul">
            Zacząć od nowa?
          </h2>
          <p className="sekcja-opis">
            {wyzerowano ? 'Postęp został wyzerowany.' : 'Wyzerowanie usuwa poziomy opanowania, statystyki i historię pomyłek.'}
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
