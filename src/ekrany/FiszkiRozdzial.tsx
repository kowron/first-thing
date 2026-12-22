import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { kart } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { adresNauki, idsKart, kartyWyboru, type Poziom, type TaliaTekstu } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { IkonaPowtorz, IkonaWstecz } from '../komponenty/Ikony';
import { Rewers, WierzchTalii } from '../komponenty/Karty';
import { PasekKart } from '../komponenty/PasekKart';
import { sierotki } from '../komponenty/typografia';
import { odmiana } from '../logika/tekst';
import { barwaTalii, wzorPoziomu } from '../wzory/katalog';
import './FiszkiRozdzial.css';

type KupkaProps = {
  talia: TaliaTekstu;
  poziom: Poziom;
  /** Który z kolei i ile ich jest: dalsze poziomy mają drobniejszy wzór. */
  nr: number;
  ile: number;
  postep: PostepFiszek;
  kliniczne: boolean;
};

function KupkaPoziomu({ talia, poziom, nr, ile, postep, kliniczne }: KupkaProps) {
  const ids = idsKart({ karty: kartyWyboru(talia, { poziom: poziom.kod, kliniczne }) });
  const umiem = ileUmiem(postep, talia.id, ids);
  const nie = kartyDoPowtorki(postep, talia.id, ids).length;
  const caly = ids.length > 0 && umiem === ids.length;
  const zaczety = umiem > 0 || nie > 0;
  const podsumowanie = !/^\d+$/.test(poziom.znak);
  const tresc = (
    <>
      <Rewers
        wzor={wzorPoziomu(talia, nr, ile)}
        numer={podsumowanie ? 'P' : poziom.znak}
        kart={Math.max(1, ids.length)}
        barwa={barwaTalii(talia)}
        kreci={ids.length > 0}
        className="poziom__karty"
      />
      <span className="poziom__tekst">
        <span className="poziom__nazwa">{poziom.nazwa}</span>
        {poziom.szansa && <span className="poziom__szansa">{poziom.szansa}</span>}
        {poziom.opis && <span className="poziom__opis">{sierotki(poziom.opis)}</span>}
        {ids.length === 0 ? (
          <span className="poziom__stan">brak kart klinicznych</span>
        ) : (
          <>
            {zaczety && <PasekKart umiem={umiem} z={ids.length} />}
            <span className="poziom__stan">
              {caly ? (
                `umiesz wszystkie ${ids.length}`
              ) : zaczety ? (
                <>
                  umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{ids.length}</span>
                </>
              ) : (
                kart(ids.length)
              )}
              {nie > 0 && (
                <>
                  <span className="ukryte">, </span>
                  <span className="talia__nie">do powtórki {nie}</span>
                </>
              )}
            </span>
          </>
        )}
      </span>
    </>
  );
  return (
    <li>
      {ids.length > 0 ? (
        <Link to={adresNauki(talia, { poziom: poziom.kod, kliniczne })} className="poziom" data-kreci>
          {tresc}
        </Link>
      ) : (
        <div className="poziom poziom--pusty">{tresc}</div>
      )}
    </li>
  );
}

/** /fiszki/rozdz-12 — rozdział z poziomami: wybór, co ćwiczyć. */
export function FiszkiRozdzial({ talia }: { talia: TaliaTekstu }) {
  const { postep, zacznijTalieOdNowa } = useFiszki();
  const [q, setQ] = useSearchParams();
  const [reset, setReset] = useState(false);
  const kliniczne = q.get('kliniczne') === '1';
  const ileKlinicznych = talia.karty.filter((k) => k.kliniczna).length;

  const ids = idsKart({ karty: kartyWyboru(talia, { kliniczne }) });
  const umiem = ileUmiem(postep, talia.id, ids);
  const nie = kartyDoPowtorki(postep, talia.id, ids).length;
  const zaczeta = Boolean(postep.talie[talia.id]);

  const przelacz = (wl: boolean) => {
    const n = new URLSearchParams(q);
    if (wl) n.set('kliniczne', '1');
    else n.delete('kliniczne');
    setQ(n, { replace: true });
  };

  return (
    <div className="rozdzial strona">
      <header className="rozdzial__glowa" data-kreci>
        <WierzchTalii talia={talia} className="rozdzial__talia" />
        <div className="rozdzial__tekst">
          <Link to="/fiszki" className="link rozdzial__wstecz">
            <IkonaWstecz rozmiar={18} /> Wszystkie talie
          </Link>
          <h1 className="tytul-strony">{sierotki(talia.tytul)}</h1>
          <p className="wstep">
            {talia.kolokwium.nazwa}, {talia.etykieta.toLocaleLowerCase('pl')} Junqueiry. {kart(talia.karty.length)}
            {zaczeta && (
              <>
                , umiesz <span className="liczby">{ileUmiem(postep, talia.id, idsKart(talia))}</span>
              </>
            )}
            .
          </p>
          <div className="rozdzial__akcje">
            <Link to={adresNauki(talia, { kliniczne })} className="przycisk przycisk--glowny przycisk--duzy">
              {zaczeta ? 'Ucz się dalej' : 'Zacznij naukę'}
            </Link>
            {nie > 0 && (
              <Link
                to={adresNauki(talia, { kliniczne, powtorka: true })}
                className="przycisk przycisk--drugi przycisk--duzy"
              >
                <IkonaPowtorz rozmiar={18} />
                Powtórz „jeszcze nie”
                <span className="licznik">{nie}</span>
              </Link>
            )}
          </div>
          {ileKlinicznych > 0 && (
            <label className="przelacznik-wl rozdzial__kliniczne">
              <input type="checkbox" role="switch" checked={kliniczne} onChange={(e) => przelacz(e.target.checked)} />
              <span className="przelacznik-wl__tor" aria-hidden="true" />
              <span>
                Tylko kliniczne <span className="rozdzial__ile">({ileKlinicznych})</span>
              </span>
            </label>
          )}
          {kliniczne && (
            <p className="rozdzial__filtr" role="status">
              Liczą się tylko karty kliniczne: umiesz <span className="liczby">{umiem}</span> z&nbsp;
              <span className="liczby">{ids.length}</span>.
            </p>
          )}
        </div>
      </header>

      {talia.poziomy.length > 0 && (
        <section className="rozdzial__poziomy" aria-labelledby="poziomy-tytul">
          <div className="rozdzial__poziomy-glowa">
            <h2 id="poziomy-tytul" className="sekcja-tytul">
              Poziomy
            </h2>
            <p className="wstep">
              Od tego, o co najpewniej zapytają, do szczegółów. Im drobniejszy wzór, tym drobniejsze fakty.
            </p>
          </div>
          <ol className="poziomy">
            {talia.poziomy.map((p, i) => (
              <KupkaPoziomu
                key={p.kod}
                talia={talia}
                poziom={p}
                nr={i}
                ile={talia.poziomy.length}
                postep={postep}
                kliniczne={kliniczne}
              />
            ))}
          </ol>
        </section>
      )}

      {zaczeta && (
        <p className="rozdzial__reset">
          <button type="button" className="link-przycisk" onClick={() => setReset(true)}>
            Zacznij rozdział od nowa
          </button>
        </p>
      )}

      <Dialog
        otwarty={reset}
        tytul="Zacząć rozdział od nowa?"
        potwierdz="Tak, od nowa"
        onPotwierdz={() => {
          zacznijTalieOdNowa(talia.id);
          setReset(false);
        }}
        onZamknij={() => setReset(false)}
      >
        Wszystkie {talia.karty.length} {odmiana(talia.karty.length, 'karta', 'karty', 'kart')} z&nbsp;tego rozdziału wrócą do
        nauki, a&nbsp;lista „jeszcze nie” się wyczyści. Inne rozdziały i&nbsp;talie zostają bez zmian.
      </Dialog>
    </div>
  );
}
