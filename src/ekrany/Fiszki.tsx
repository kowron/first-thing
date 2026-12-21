import { Link } from 'react-router';
import { tytulZajec } from '../dane/indeks';
import { ZAJECIA } from '../dane/zajecia';
import { kart, nazwaTalii, stanNauki, stanTalii } from '../fiszki/opis';
import type { PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { TALIE_TEKSTU, taliaDoNauki, taliaZdjecZajec, talieTekstuZajec, type Talia } from '../fiszki/talie';
import { Stos } from '../komponenty/Stos';
import './Fiszki.css';

function WierszTalii({ talia, postep }: { talia: Talia; postep: PostepFiszek }) {
  const zdjecia = talia.rodzaj === 'zdjecia';
  return (
    <Link to={`/fiszki/${talia.id}`} className="talia">
      <Stos talia={talia} postep={postep} />
      <span className="talia__tekst">
        {/* Na szerokim ekranie rodzaj talii mówi nagłówek kolumny, na wąskim — ten dopisek. */}
        <span className="talia__rodzaj">{zdjecia ? 'Zdjęcia preparatów: ' : 'Pytania: '}</span>
        <span className="talia__tytul">{zdjecia ? kart(talia.karty.length) : talia.tytul}</span>
        <span className="talia__stan">{zdjecia ? stanNauki(postep, talia) : stanTalii(postep, talia)}</span>
      </span>
    </Link>
  );
}

export function Fiszki() {
  const { postep } = useFiszki();
  const dalej = taliaDoNauki(postep);
  const bylaNauka = Object.keys(postep.talie).length > 0;
  const zPytaniami = TALIE_TEKSTU.length > 0;
  const etykietaDalej =
    dalej && postep.ostatniaTalia === dalej.id ? 'Ostatnio otwarta talia' : bylaNauka ? 'Następna talia' : 'Na początek';

  return (
    <div className="fiszki strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Fiszki</h1>
        <p className="wstep">
          Odwracasz kartę, sprawdzasz się i&nbsp;zaznaczasz: umiem albo jeszcze nie. Karty, których jeszcze nie umiesz, wracają
          w&nbsp;następnej sesji.
        </p>
      </header>

      {dalej && (
        <section className="dalej" aria-labelledby="dalej-tytul">
          <Stos talia={dalej} postep={postep} duzy />
          <div className="dalej__tekst">
            <p className="dalej__etykieta">{etykietaDalej}</p>
            <h2 id="dalej-tytul" className="dalej__tytul">
              Ćwiczenie {dalej.zajecia}: {tytulZajec(dalej.zajecia).toLocaleLowerCase('pl')}
            </h2>
            <p className="dalej__stan">
              {nazwaTalii(dalej)}, {stanTalii(postep, dalej).toLocaleLowerCase('pl')}
            </p>
          </div>
          <Link to={`/fiszki/${dalej.id}`} className="przycisk przycisk--glowny przycisk--duzy dalej__przycisk">
            {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
          </Link>
        </section>
      )}

      <section className={`talie${zPytaniami ? ' talie--z-pytaniami' : ''}`} aria-labelledby="talie-tytul">
        <h2 id="talie-tytul" className="sekcja-tytul talie__tytul">
          Talie według ćwiczeń
        </h2>
        <div className="talie__naglowki" aria-hidden="true">
          <span>Ćwiczenie</span>
          <span>Zdjęcia preparatów</span>
          <span>Pytania</span>
        </div>

        {!zPytaniami && (
          <div className="pytania-wkrotce">
            <p className="pytania-wkrotce__tytul">Tu pojawią się fiszki z&nbsp;pytaniami.</p>
            <p className="pytania-wkrotce__opis">
              Na razie są talie ze zdjęć: zdjęcie z&nbsp;przodu, nazwa i&nbsp;narząd z&nbsp;tyłu. Pytania do ćwiczeń dojdą,
              gdy będzie gotowa ich treść.
            </p>
          </div>
        )}

        <ol className="talie__wiersze">
          {ZAJECIA.map((z) => {
            const zdjecia = taliaZdjecZajec(z.nr);
            const pytania = talieTekstuZajec(z.nr);
            return (
              <li key={z.nr} className="talie__wiersz">
                <div className="talie__zajecia">
                  <span className="talie__nr" aria-hidden="true">
                    {z.nr}
                  </span>
                  <h3 className="talie__nazwa">
                    <span className="ukryte">Ćwiczenie {z.nr}: </span>
                    {z.tytul}
                  </h3>
                </div>
                <div className="talie__komorka">
                  {zdjecia ? <WierszTalii talia={zdjecia} postep={postep} /> : <p className="talie__brak">Brak zdjęć</p>}
                </div>
                {zPytaniami && (
                  <div className="talie__komorka talie__komorka--pytania">
                    {pytania.length ? (
                      pytania.map((t) => <WierszTalii key={t.id} talia={t} postep={postep} />)
                    ) : (
                      <p className="talie__brak">Bez pytań</p>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
