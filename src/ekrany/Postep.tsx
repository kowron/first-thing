import { useState } from 'react';
import { Link } from 'react-router';
import { adresObrazu, preparatyZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { ZAJECIA } from '../dane/zajecia';
import { nazwaTalii, stanTalii } from '../fiszki/opis';
import { ileUmiem } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { idsKart, TALIE_PO_KOLEI } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { OPIS_POZIOMU } from '../komponenty/Miernik';
import { Stos } from '../komponenty/Stos';
import { malaPierwsza, sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { kategoria, najczesciejMylone, stanPreparatu, statystyki } from '../logika/postep';
import { odmiana, procent } from '../logika/tekst';
import { useStan } from '../stan';
import './Postep.css';

export function Postep() {
  const { postep, wyzerujPostep } = useStan();
  const { postep: postepFiszek, wyzerujFiszki } = useFiszki();
  const [potwierdz, setPotwierdz] = useState(false);
  const [wyzerowano, setWyzerowano] = useState(false);
  const st = statystyki(postep, PREPARATY);
  const mylone = najczesciejMylone(postep, PREPARATY, 8);
  const pusty = st.proby === 0 && st.rundy === 0;
  const kartWszystkich = TALIE_PO_KOLEI.reduce((s, t) => s + t.karty.length, 0);
  const kartUmianych = TALIE_PO_KOLEI.reduce((s, t) => s + ileUmiem(postepFiszek, t.id, idsKart(t)), 0);

  return (
    <div className="postep strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Postęp</h1>
        <p className="wstep">
          Im pewniej rozpoznajesz preparat, tym ostrzejsze jest jego zdjęcie. Dobra odpowiedź wyostrza, pomyłka rozmywa. Postęp
          zapisuje się tylko w&nbsp;tej przeglądarce.
        </p>
      </header>

      <section className="bilans" aria-label="Podsumowanie">
        {pusty ? (
          <p className="bilans__zdanie">Na razie wszystko jest rozmyte. Po pierwszej rundzie zdjęcia zaczną się wyostrzać.</p>
        ) : (
          <p className="bilans__zdanie">
            Ostre: <strong className="liczby">{st.opanowane}</strong> z&nbsp;{st.wszystkie}. W&nbsp;nauce:{' '}
            <strong className="liczby">{st.wNauce}</strong>. Skuteczność: <strong className="liczby">{procent(st.skutecznosc)}</strong>
            {st.rundy > 0 && (
              <>
                , ukończone rundy: <span className="liczby">{st.rundy}</span>
              </>
            )}
            .
          </p>
        )}
        <p className="bilans__fiszki">
          Fiszki: umiesz <span className="liczby">{kartUmianych}</span> z&nbsp;<span className="liczby">{kartWszystkich}</span>{' '}
          {odmiana(kartWszystkich, 'karty', 'kart', 'kart')}.
        </p>
      </section>

      <section className="postep__sekcja" aria-labelledby="ostrosc-tytul">
        <div className="postep__glowa-sekcji">
          <h2 id="ostrosc-tytul" className="sekcja-tytul">
            Preparaty według ćwiczeń
          </h2>
          <p className="drobny">Kliknij zdjęcie, żeby otworzyć preparat w&nbsp;atlasie.</p>
        </div>
        <ol className="ostrosci">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const ostre = prep.filter((p) => stanPreparatu(postep, p.id).poziom >= 3).length;
            return (
              <li key={z.nr} className="ostrosci__wiersz">
                <div className="ostrosci__zajecia">
                  <span className="ostrosci__nr" aria-hidden="true">
                    {z.nr}
                  </span>
                  <div>
                    <h3 className="ostrosci__tytul">
                      <span className="ukryte">Ćwiczenie {z.nr}: </span>
                      {z.tytul}
                    </h3>
                    <p className="ostrosci__ile">
                      ostre: <span className="liczby">{ostre}</span> z&nbsp;<span className="liczby">{prep.length}</span>
                    </p>
                  </div>
                </div>
                <ul className="ostrosci__preparaty">
                  {prep.map((p) => {
                    const s = stanPreparatu(postep, p.id);
                    return (
                      <li key={p.id}>
                        <Link to={`/atlas/${p.id}`} className="preparat-ostrosc">
                          <span className="ostrosc preparat-ostrosc__zdjecie" data-poziom={s.poziom}>
                            <ZdjeciePreparatu src={adresObrazu(p.obrazy[0])} alt="" loading="lazy" maly />
                          </span>
                          <span className="preparat-ostrosc__nazwa">{sierotki(p.nazwa)}</span>
                          <span className="ukryte">, {OPIS_POZIOMU[kategoria(s.poziom)].toLocaleLowerCase('pl')}</span>
                          {s.ostatniBlad && <span className="preparat-ostrosc__blad">ostatnio pomyłka</span>}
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
        <div className="postep__glowa-sekcji">
          <h2 id="fiszki-tytul" className="sekcja-tytul">
            Fiszki
          </h2>
          <p className="drobny">Zdjęcie na wierzchu talii też się wyostrza, gdy umiesz więcej kart.</p>
        </div>
        <ul className="postep-talie">
          {TALIE_PO_KOLEI.filter((t) => t.karty.length > 0).map((t) => (
            <li key={t.id}>
              <Link to={`/fiszki/${t.id}`} className="postep-talia">
                <Stos talia={t} postep={postepFiszek} />
                <span className="postep-talia__tekst">
                  <span className="postep-talia__tytul">
                    Ćwiczenie {t.zajecia}: {malaPierwsza(nazwaTalii(t))}
                  </span>
                  <span className="postep-talia__stan">{stanTalii(postepFiszek, t)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="postep__sekcja" aria-labelledby="mylone-tytul">
        <div className="postep__glowa-sekcji">
          <h2 id="mylone-tytul" className="sekcja-tytul">
            Najczęściej mylone
          </h2>
        </div>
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
                        mylony z: {sierotki(m.zCzym.slice(0, 2).map((p) => malaPierwsza(p.nazwa)).join(', '))}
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
              : 'Wyzerowanie czyści poziomy opanowania, statystyki rund, historię pomyłek i\u00a0zaznaczenia w\u00a0fiszkach.'}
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
        Wszystkie preparaty znów będą rozmyte, a&nbsp;wszystkie fiszki wrócą do nauki. Tego nie da się cofnąć.
      </Dialog>
    </div>
  );
}
