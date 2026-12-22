import { Link } from 'react-router';
import { ZAJECIA } from '../dane/zajecia';
import { naglowekTalii, stanTalii } from '../fiszki/opis';
import { useFiszki } from '../fiszki/StanFiszek';
import { KOLOKWIA_Z_TALIAMI, POZOSTALE_ROZDZIALY, taliaDoNauki, taliaZdjecZajec, TALIE_TEKSTU } from '../fiszki/talie';
import { Wachlarz } from '../komponenty/Karty';
import { TaliaNaStole } from '../komponenty/TaliaNaStole';
import { sierotki } from '../komponenty/typografia';
import { odmiana } from '../logika/tekst';
import { mniejRuchu } from '../wzory/Wzor';
import './Fiszki.css';

const CZESCI = [
  { id: 'kolokwia', tekst: 'Kolokwia', jest: true },
  { id: 'pozostale', tekst: 'Pozostałe', jest: POZOSTALE_ROZDZIALY.length > 0 },
  { id: 'zdjecia', tekst: 'Zdjęcia', jest: true },
].filter((c) => c.jest);

/** Skok do części listy. Adres ma już swój #, więc przewijamy sami i przenosimy fokus na nagłówek. */
function skocz(id: string) {
  const naglowek = document.getElementById(`${id}-tytul`);
  naglowek?.scrollIntoView({ behavior: mniejRuchu() ? 'auto' : 'smooth', block: 'start' });
  naglowek?.focus({ preventScroll: true });
}

export function Fiszki() {
  const { postep } = useFiszki();
  const bylaNauka = Object.keys(postep.talie).length > 0;
  const dalej = taliaDoNauki(postep);
  const ilePytan = TALIE_TEKSTU.reduce((s, t) => s + t.karty.length, 0);

  return (
    <div className="fiszki strona">
      <header className="fiszki__glowa">
        <div className="fiszki__wstep">
          <h1 className="tytul-strony">Fiszki</h1>
          {dalej && (
            <div className="ostatnia">
              <p className="ostatnia__etykieta">{bylaNauka ? 'Ostatnio' : 'Na początek'}</p>
              <h2 className="ostatnia__tytul">{sierotki(naglowekTalii(dalej))}</h2>
              <p className="ostatnia__stan">{stanTalii(postep, dalej)}</p>
              <Link to={`/fiszki/${dalej.id}`} className="przycisk przycisk--glowny przycisk--duzy">
                {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
              </Link>
            </div>
          )}
        </div>
        {dalej && (
          // Skrót dla myszy; ten sam cel ma przycisk obok, więc czytnik i klawiatura go pomijają.
          <Link to={`/fiszki/${dalej.id}`} className="fiszki__wachlarz" aria-hidden="true" tabIndex={-1}>
            <Wachlarz talia={dalej} />
          </Link>
        )}
      </header>

      <nav className="skoki" aria-label="Części listy">
        {CZESCI.map((c) => (
          <button key={c.id} type="button" className="skoki__przycisk" onClick={() => skocz(c.id)}>
            {c.tekst}
          </button>
        ))}
      </nav>

      <section className="fiszki__sekcja" aria-labelledby="kolokwia-tytul">
        <div className="fiszki__naglowek">
          <h2 id="kolokwia-tytul" className="sekcja-tytul" tabIndex={-1}>
            Pytania do kolokwiów
          </h2>
          <p className="wstep">
            {ilePytan} {odmiana(ilePytan, 'pytanie', 'pytania', 'pytań')} z&nbsp;Junqueiry. Wybierz jeden rozdział albo weź
            całe kolokwium naraz.
          </p>
        </div>
        <ol className="kolokwia">
          {KOLOKWIA_Z_TALIAMI.map(({ kolokwium, rozdzialy, calosc }) => (
            <li key={kolokwium.id} className={`kolokwium kolokwium--${Math.min(3, Math.max(1, rozdzialy.length))}`}>
              <h3 className="kolokwium__nazwa">{sierotki(kolokwium.nazwa)}</h3>
              <p className="kolokwium__temat">{sierotki(kolokwium.temat)}</p>
              {rozdzialy.length > 0 ? (
                <div className="kolokwium__talie">
                  {rozdzialy.map((t) => (
                    <TaliaNaStole key={t.id} talia={t} tytul={t.tytul} skad={t.etykieta} postep={postep} />
                  ))}
                </div>
              ) : (
                <p className="kolokwium__brak">Brak fiszek</p>
              )}
              {calosc && (
                <Link to={`/fiszki/${calosc.id}`} className="kolokwium__calosc">
                  <span>
                    Całe naraz<span className="ukryte">, {kolokwium.nazwa}</span>
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      {POZOSTALE_ROZDZIALY.length > 0 && (
        <section className="fiszki__sekcja" aria-labelledby="pozostale-tytul">
          <div className="fiszki__naglowek">
            <h2 id="pozostale-tytul" className="sekcja-tytul" tabIndex={-1}>
              Pozostałe rozdziały
            </h2>
            <p className="wstep">Jeszcze bez kolokwium, po kolei jak w&nbsp;podręczniku.</p>
          </div>
          <ol className="pozostale">
            {POZOSTALE_ROZDZIALY.map((t) => (
              <li key={t.id}>
                <TaliaNaStole talia={t} tytul={t.tytul} skad={t.etykieta} postep={postep} />
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="fiszki__sekcja" aria-labelledby="zdjecia-tytul">
        <div className="fiszki__naglowek">
          <h2 id="zdjecia-tytul" className="sekcja-tytul" tabIndex={-1}>
            Zdjęcia preparatów
          </h2>
          <p className="wstep">Według ćwiczeń. Zdjęcie z&nbsp;przodu, nazwa i&nbsp;narząd z&nbsp;tyłu.</p>
        </div>
        <ol className="zdjecia">
          {ZAJECIA.map((z) => {
            const t = taliaZdjecZajec(z.nr);
            return (
              t && (
                <li key={z.nr}>
                  <TaliaNaStole talia={t} tytul={z.tytul} skad={`Ćwiczenie ${z.nr}`} postep={postep} uklad="wiersz" />
                </li>
              )
            );
          })}
        </ol>
      </section>
    </div>
  );
}
