import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { adresObrazu, preparatyZajec, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { numerTalii, stanNauki } from '../fiszki/opis';
import { ileUmiem } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { TALIE_PO_KOLEI, TALIE_TEKSTU, TALIE_ZDJEC, type Talia } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { WierzchTalii } from '../komponenty/Karty';
import { OPIS_POZIOMU } from '../komponenty/Miernik';
import { PasekKart } from '../komponenty/PasekKart';
import { malaPierwsza, najdluzszeSlowo, sierotki, wWaskiejKolumnie } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { kategoria, najczesciejMylone, stanPreparatu, statystyki } from '../logika/postep';
import { odmiana, procent } from '../logika/tekst';
import { useStan } from '../stan';
import { SzkielkoPreparatu } from '../wzory/Szkielko';
import './Postep.css';

// Rozdziały według numerów, bo w małej siatce numer jest jedynym podpisem; potem zdjęcia.
const TALIE: Talia[] = [...[...TALIE_TEKSTU].sort((a, b) => Number(numerTalii(a)) - Number(numerTalii(b))), ...TALIE_ZDJEC];
const skad = (t: Talia) => (t.rodzaj === 'tekst' ? t.etykieta : `Ćwiczenie ${t.zajecia}, zdjęcia`);
const tytul = (t: Talia) => (t.rodzaj === 'tekst' ? t.tytul : tytulZajec(t.zajecia));

export function Postep() {
  const { postep, wyzerujPostep } = useStan();
  const { postep: postepFiszek, wyzerujFiszki } = useFiszki();
  const [potwierdz, setPotwierdz] = useState(false);
  const [wyzerowano, setWyzerowano] = useState(false);
  const st = statystyki(postep, PREPARATY);
  const mylone = najczesciejMylone(postep, PREPARATY, 8);
  const pusty = st.proby === 0 && st.rundy === 0;
  const kartWszystkich = TALIE_PO_KOLEI.reduce((s, t) => s + t.karty.length, 0);
  const kartUmianych = TALIE_PO_KOLEI.reduce((s, t) => s + ileUmiem(postepFiszek, t.karty), 0);

  const [zaczete, nowe] = [true, false].map((byla) => TALIE.filter((t) => !!postepFiszek.talie[t.id] === byla));

  return (
    <div className="postep strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Postęp</h1>
      </header>

      <p className="bilans">
        {pusty ? (
          <>Na razie wszystko jest wzorem. Po pierwszej rundzie zaczną wychodzić zdjęcia. </>
        ) : (
          <>
            Pewnie rozpoznajesz <strong>{st.opanowane}</strong> z&nbsp;{st.wszystkie} preparatów, a&nbsp;{st.wNauce}{' '}
            {odmiana(st.wNauce, 'jest', 'są', 'jest')} w&nbsp;nauce. Skuteczność: <strong>{procent(st.skutecznosc)}</strong>
            {st.rundy > 0 && (
              <>
                {' '}
                w&nbsp;{st.rundy} {odmiana(st.rundy, 'rundzie', 'rundach', 'rundach')}
              </>
            )}
            .{' '}
          </>
        )}
        Umiesz <strong>{kartUmianych}</strong> z&nbsp;{kartWszystkich}{' '}
        {odmiana(kartWszystkich, 'fiszki', 'fiszek', 'fiszek')}.
      </p>

      <section className="postep__sekcja" aria-labelledby="szkielka-tytul">
        <div className="postep__glowa">
          <h2 id="szkielka-tytul" className="sekcja-tytul">
            Szkiełka preparatów
          </h2>
          <p className="wstep">
            Każdy preparat zaczyna jako sam wzór. Im pewniej go rozpoznajesz, tym mniej luster: trzy, jedno, a&nbsp;na końcu
            widać prawdziwe zdjęcie.
          </p>
        </div>
        <ol className="szkielka">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const otwarte = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
            return (
              <li key={z.nr} className="szkielka__cwiczenie" style={{ '--ile': prep.length } as CSSProperties}>
                <h3 className="szkielka__glowa">
                  <span className="szkielka__nr" aria-hidden="true">
                    {z.nr}
                  </span>
                  <span className="szkielka__tytul">
                    <span className="ukryte">Ćwiczenie {z.nr}: </span>
                    {sierotki(z.tytul)}
                  </span>
                  <span className="szkielka__ile">
                    {otwarte} z&nbsp;{prep.length}
                  </span>
                </h3>
                <ul className="szkielka__lista">
                  {prep.map((p) => {
                    const s = stanPreparatu(postep, p.id);
                    return (
                      <li key={p.id}>
                        <Link to={`/atlas/${p.id}`} className="szkielka__link" data-kreci>
                          <SzkielkoPreparatu prep={p} poziom={s.poziom} />
                          <span
                            className="szkielka__nazwa"
                            style={{ '--slowo': najdluzszeSlowo(p.nazwa, /[\s-]+/) } as CSSProperties}
                          >
                            {wWaskiejKolumnie(p.nazwa)}
                          </span>
                          <span className="ukryte">, {OPIS_POZIOMU[kategoria(s.poziom)].toLocaleLowerCase('pl')}</span>
                          {s.ostatniBlad && <span className="szkielka__blad">ostatnio pomyłka</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="postep__sekcja" aria-labelledby="fiszki-tytul">
        <h2 id="fiszki-tytul" className="sekcja-tytul">
          Talie fiszek
        </h2>
        {zaczete.length > 0 && (
          <ul className="postep-talie">
            {zaczete.map((t) => (
              <li key={t.id}>
                <Link to={`/fiszki/${t.id}`} className="postep-talia" data-kreci>
                  <WierzchTalii talia={t} />
                  <span className="postep-talia__tekst">
                    <span className="postep-talia__tytul">
                      <span className="ukryte">{skad(t)}: </span>
                      {sierotki(tytul(t))}
                    </span>
                    <PasekKart umiem={ileUmiem(postepFiszek, t.karty)} z={t.karty.length} />
                    <span className="postep-talia__stan">{stanNauki(postepFiszek, t)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {/* Bez postępu nie ma o czym pisać: same małe rewersy, żeby było widać, ile jeszcze zostało. */}
        {nowe.length > 0 && (
          <div className="nowe-talie">
            <h3 className="podtytul">Jeszcze nie zaczęte</h3>
            <ul className="nowe-talie__lista">
              {nowe.map((t) => (
                <li key={t.id}>
                  <Link to={`/fiszki/${t.id}`} className="nowa-talia" title={`${skad(t)}: ${tytul(t)}`} data-kreci>
                    <WierzchTalii talia={t} />
                    <span className="ukryte">
                      {skad(t)}: {tytul(t)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="postep__sekcja" aria-labelledby="mylone-tytul">
        <h2 id="mylone-tytul" className="sekcja-tytul">
          Najczęściej mylone
        </h2>
        {mylone.length === 0 ? (
          <p className="drobny">Na razie nic. Gdy coś zacznie się mylić, pojawi się tutaj.</p>
        ) : (
          <ol className="mylone">
            {mylone.map((m) => (
              <li key={m.preparat.id}>
                <Link to={`/atlas/${m.preparat.id}`} className="mylony">
                  <span className="mylony__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(m.preparat.obrazy[0])} alt="" loading="lazy" maly />
                  </span>
                  <span className="mylony__tresc">
                    <span className="mylony__nazwa">{sierotki(m.preparat.nazwa)}</span>
                    {m.zCzym.length > 0 && (
                      <span className="mylony__z">
                        mylony z:{' '}
                        {sierotki(
                          m.zCzym
                            .slice(0, 2)
                            .map((p) => malaPierwsza(p.nazwa))
                            .join(', '),
                        )}
                      </span>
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

      <section className="zerowanie" aria-labelledby="zerowanie-tytul">
        <div className="zerowanie__tekst">
          <h2 id="zerowanie-tytul" className="zerowanie__tytul">
            Zacząć od nowa?
          </h2>
          <p className="drobny" aria-live="polite">
            {wyzerowano
              ? 'Gotowe, postęp jest wyzerowany.'
              : 'Wyzerowanie czyści poziomy opanowania, statystyki rund, historię pomyłek i\u00a0zaznaczenia w\u00a0fiszkach. Postęp jest zapisany tylko w\u00a0tej przeglądarce.'}
          </p>
        </div>
        <button type="button" className="przycisk przycisk--drugi" onClick={() => setPotwierdz(true)}>
          Wyzeruj postęp
        </button>
      </section>

      <Dialog
        otwarty={potwierdz}
        tytul="Wyzerować cały postęp?"
        potwierdz="Tak, wyzeruj"
        onPotwierdz={() => {
          wyzerujPostep();
          wyzerujFiszki();
          setPotwierdz(false);
          setWyzerowano(true);
        }}
        onZamknij={() => setPotwierdz(false)}
      >
        Wszystkie preparaty znów schowają się za lustrami, a&nbsp;wszystkie fiszki wrócą do nauki. Tego nie da się cofnąć.
      </Dialog>
    </div>
  );
}
