import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { useFiszki } from '../fiszki/StanFiszek';
import { ileUmiem } from '../fiszki/postep';
import { idsKart, taliaDoNauki, type KartaZdjecie } from '../fiszki/talie';
import { Fiszka } from '../komponenty/Fiszka';
import { IkonaObroc } from '../komponenty/Ikony';
import { PasekOstrosci } from '../komponenty/PasekOstrosci';
import { opisRundy, pulaRundy } from '../komponenty/runda';
import { malaPierwsza } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { statystyki } from '../logika/postep';
import { odmiana } from '../logika/tekst';
import { useStan } from '../stan';
import './Start.css';

/**
 * Zdjęcia do dużych kadrów na starcie: [preparat, indeks zdjęcia]. Tylko takie,
 * na których nie ma nadrukowanych podpisów, bo lewy kadr pyta „Co to za preparat?”.
 */
const KADRY: [string, number][] = [
  ['nablonek-jednowarstwowy-walcowaty', 1],
  ['krew-zaby', 0],
  ['grasica', 1],
  ['tkanka-miesniowa-poprzecznie-prazkowana-serca', 1],
  ['tkanka-miesniowa-gladka', 1],
  ['wrzeciono-miesniowe', 1],
  ['nablonek-wielowarstwowy-plaski', 1],
  ['nablonek-jednowarstwowy-szescienny', 1],
  ['krew-czlowieka', 1],
].filter(([id, i]) => znajdz(id as string)?.obrazy[i as number]) as [string, number][];

function losujDwa(): [[string, number], [string, number]] {
  const a = Math.floor(Math.random() * KADRY.length);
  let b = Math.floor(Math.random() * (KADRY.length - 1));
  if (b >= a) b++;
  return [KADRY[a], KADRY[b] ?? KADRY[a]];
}

export function Start() {
  const { postep, ustawienia, rozpocznijRunde } = useStan();
  const { postep: postepFiszek } = useFiszki();
  const navigate = useNavigate();
  const [[kadrSlajdu, kadrKarty]] = useState(losujDwa);
  const [odwrocona, setOdwrocona] = useState(false);

  const st = statystyki(postep, PREPARATY);
  const prepSlajdu = znajdz(kadrSlajdu[0])!;
  const karta: KartaZdjecie = {
    rodzaj: 'zdjecie',
    id: 'start',
    preparatId: kadrKarty[0],
    obrazIndex: kadrKarty[1],
  };
  const prepKarty = znajdz(kadrKarty[0])!;

  const dalej = taliaDoNauki(postepFiszek);
  const umiemWDalej = dalej ? ileUmiem(postepFiszek, dalej.id, idsKart(dalej)) : 0;
  const bylaNauka = Object.keys(postepFiszek.talie).length > 0;

  const graj = () => {
    rozpocznijRunde(pulaRundy(ustawienia).map((p) => p.id));
    navigate('/gra');
  };

  const odwroc = () => setOdwrocona((o) => !o);

  return (
    <div className="start strona">
      <header className="start__glowa">
        <h1 className="start__tytul ostrzenie-pisma">Na początku wszystko jest różowe.</h1>
        <p className="start__wstep">
          Tu są 33 preparaty z&nbsp;ćwiczeń 1–8, na 100 prawdziwych zdjęciach. Rozpoznajesz tkankę i&nbsp;narząd albo uczysz
          się z&nbsp;fiszek.
        </p>
      </header>

      <div className="para">
        <section className="para__pole" aria-labelledby="para-rozpoznawanie">
          <div className="para__obraz para__obraz--slajd">
            <div className="para__ostrosc ostrzenie">
              <ZdjeciePreparatu src={adresObrazu(prepSlajdu.obrazy[kadrSlajdu[1]])} alt="" />
            </div>
            <span className="para__pytanie" aria-hidden="true">
              Co to za preparat?
            </span>
          </div>
          <h2 id="para-rozpoznawanie" className="para__tytul">
            Rozpoznawanie
          </h2>
          <p className="para__opis">Widzisz zdjęcie i&nbsp;nazywasz tkankę. Narząd poznasz po odpowiedzi.</p>
          <div className="para__akcje">
            <button type="button" className="przycisk przycisk--glowny" onClick={graj}>
              Zacznij rundę
            </button>
            <Link to="/rozpoznawanie" className="przycisk przycisk--drugi">
              Ustaw rundę
            </Link>
          </div>
          <p className="para__stan">{opisRundy(ustawienia)}</p>
        </section>

        <section className="para__pole" aria-labelledby="para-fiszki">
          <div className="para__obraz para__obraz--karta">
            <span className="para__spod" aria-hidden="true" />
            <div
              className="para__karta ostrzenie"
              role="button"
              tabIndex={0}
              aria-pressed={odwrocona}
              aria-label="Odwróć kartę"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  odwroc();
                }
              }}
            >
              <Fiszka karta={karta} odwrocona={odwrocona} onOdwroc={odwroc} />
            </div>
            <span className="para__wskazowka" aria-hidden="true">
              <IkonaObroc rozmiar={16} />
              {odwrocona ? 'Kliknij, żeby wrócić' : 'Kliknij, żeby odwrócić'}
            </span>
            <span className="ukryte" aria-live="polite">
              {odwrocona ? `Odpowiedź: ${prepKarty.nazwa}${prepKarty.narzad ? `, narząd: ${prepKarty.narzad}` : ''}.` : ''}
            </span>
          </div>
          <h2 id="para-fiszki" className="para__tytul">
            Fiszki
          </h2>
          <p className="para__opis">Zdjęcie z&nbsp;przodu, nazwa i&nbsp;narząd z&nbsp;tyłu. Zaznaczasz, czy już umiesz.</p>
          <div className="para__akcje">
            {dalej && (
              <Link to={`/fiszki/${dalej.id}`} className="przycisk przycisk--glowny">
                {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
              </Link>
            )}
            <Link to="/fiszki" className="przycisk przycisk--drugi">
              Wszystkie talie
            </Link>
          </div>
          {dalej && (
            <p className="para__stan">
              {dalej.rodzaj === 'zdjecia'
                ? `Ćwiczenie ${dalej.zajecia}, preparaty`
                : `${dalej.etykieta}, ${malaPierwsza(dalej.tytul)}`}
              : umiesz{' '}
              <span className="liczby">{umiemWDalej}</span> z&nbsp;<span className="liczby">{dalej.karty.length}</span>{' '}
              {odmiana(dalej.karty.length, 'karty', 'kart', 'kart')}
            </p>
          )}
        </section>
      </div>

      <section className="ostrosc-start" aria-label="Postęp w rozpoznawaniu">
        <PasekOstrosci postep={postep} numery />
        <div className="ostrosc-start__opis">
          <p>
            {st.opanowane === 0 && st.wNauce === 0 ? (
              <>Na razie wszystkie preparaty są rozmyte. </>
            ) : (
              <>
                Ostre: <span className="liczby">{st.opanowane}</span> z&nbsp;<span className="liczby">{st.wszystkie}</span>, w&nbsp;nauce:{' '}
                <span className="liczby">{st.wNauce}</span>.{' '}
              </>
            )}
            Każdy pasek to jeden preparat. Im pewniej go rozpoznajesz, tym jest ostrzejszy.
          </p>
          <Link to="/postep" className="link">
            Zobacz postęp
          </Link>
        </div>
      </section>
    </div>
  );
}
