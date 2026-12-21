import { Link } from 'react-router';
import { ZAJECIA } from '../dane/zajecia';
import { kart, naglowekTalii, nazwaTalii, stanNauki, stanTalii } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { idsKart, KOLOKWIA_Z_TALIAMI, taliaDoNauki, taliaZdjecZajec, type TaliaTekstu, type TaliaZdjec } from '../fiszki/talie';
import { PasekKart } from '../komponenty/PasekKart';
import { Stos } from '../komponenty/Stos';
import { sierotki } from '../komponenty/typografia';
import './Fiszki.css';

function WierszZdjec({ talia, postep }: { talia: TaliaZdjec; postep: PostepFiszek }) {
  return (
    <Link to={`/fiszki/${talia.id}`} className="talia">
      <Stos talia={talia} postep={postep} />
      <span className="talia__tekst">
        <span className="talia__tytul">{kart(talia.karty.length)}</span>
        <span className="talia__stan">{stanNauki(postep, talia)}</span>
      </span>
    </Link>
  );
}

function WierszRozdzialu({ talia, postep }: { talia: TaliaTekstu; postep: PostepFiszek }) {
  const ids = idsKart(talia);
  const umiem = ileUmiem(postep, talia.id, ids);
  const nie = kartyDoPowtorki(postep, talia.id, ids).length;
  return (
    <Link to={`/fiszki/${talia.id}`} className="talia talia--rozdzial">
      <Stos talia={talia} postep={postep} />
      <span className="talia__tekst">
        <span className="talia__etykieta">{talia.etykieta}</span>
        <span className="talia__tytul">{sierotki(talia.tytul)}</span>
        <span className="talia__stan">
          {stanTalii(postep, talia)}
          {nie > 0 && <>, do powtórki {nie}</>}
        </span>
        {talia.karty.length > 0 && <PasekKart umiem={umiem} z={talia.karty.length} />}
      </span>
    </Link>
  );
}

export function Fiszki() {
  const { postep } = useFiszki();
  const dalej = taliaDoNauki(postep);
  const bylaNauka = Object.keys(postep.talie).length > 0;
  const etykietaDalej =
    dalej && postep.ostatniaTalia === dalej.id ? 'Ostatnio otwarta talia' : bylaNauka ? 'Następna talia' : 'Na początek';

  return (
    <div className="fiszki strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Fiszki</h1>
        <p className="wstep">
          Odwracasz kartę, sprawdzasz się i&nbsp;zaznaczasz: umiem albo jeszcze nie. Pytania z&nbsp;Junqueiry są ułożone według
          kolokwiów, zdjęcia preparatów — według ćwiczeń.
        </p>
      </header>

      {dalej && (
        <section className="dalej" aria-labelledby="dalej-tytul">
          <Stos talia={dalej} postep={postep} duzy />
          <div className="dalej__tekst">
            <p className="dalej__etykieta">{etykietaDalej}</p>
            <h2 id="dalej-tytul" className="dalej__tytul">
              {naglowekTalii(dalej)}
            </h2>
            <p className="dalej__stan">
              {dalej.rodzaj === 'zdjecia' ? `${nazwaTalii(dalej)}, ` : `${dalej.kolokwium.nazwa}, `}
              {stanTalii(postep, dalej).toLocaleLowerCase('pl')}
            </p>
          </div>
          <Link to={`/fiszki/${dalej.id}`} className="przycisk przycisk--glowny przycisk--duzy dalej__przycisk">
            {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
          </Link>
        </section>
      )}

      <div className="fiszki__dwie">
        <section className="kolokwia" aria-labelledby="kolokwia-tytul">
          <div className="fiszki__glowa-sekcji">
            <h2 id="kolokwia-tytul" className="sekcja-tytul">
              Pytania według kolokwiów
            </h2>
            <p className="drobny">Junqueira. W&nbsp;rozdziale najpierw podsumowanie, potem poziomy od największej szansy na pytanie.</p>
          </div>
          <ol className="kolokwia__lista">
            {KOLOKWIA_Z_TALIAMI.map(({ kolokwium, talie }) => (
              <li key={kolokwium.id} className={`kolokwium${talie.length === 0 ? ' kolokwium--puste' : ''}`}>
                <h3 className="kolokwium__glowa">
                  <span className="kolokwium__znak">{kolokwium.znak}</span>
                  <span className="ukryte">: </span>
                  <span className="kolokwium__temat">{kolokwium.temat}</span>
                </h3>
                {talie.length > 0 ? (
                  <div className="kolokwium__talie">
                    {talie.map((t) => (
                      <WierszRozdzialu key={t.id} talia={t} postep={postep} />
                    ))}
                  </div>
                ) : (
                  <p className="kolokwium__brak">Brak fiszek</p>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="talie" aria-labelledby="talie-tytul">
          <div className="fiszki__glowa-sekcji">
            <h2 id="talie-tytul" className="sekcja-tytul">
              Zdjęcia preparatów
            </h2>
            <p className="drobny">Według ćwiczeń. Zdjęcie z&nbsp;przodu, nazwa i&nbsp;narząd z&nbsp;tyłu.</p>
          </div>
          <ol className="talie__wiersze">
            {ZAJECIA.map((z) => {
              const zdjecia = taliaZdjecZajec(z.nr);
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
                  {zdjecia ? <WierszZdjec talia={zdjecia} postep={postep} /> : <p className="talie__brak">Brak zdjęć</p>}
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
