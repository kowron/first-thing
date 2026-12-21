import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { kart } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { adresNauki, idsKart, kartyWyboru, type Poziom, type TaliaTekstu } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { PasekKart } from '../komponenty/PasekKart';
import { sierotki } from '../komponenty/typografia';
import { IkonaDalej, IkonaPowtorz, IkonaPtaszek, IkonaWstecz } from '../komponenty/Ikony';
import { odmiana } from '../logika/tekst';
import './FiszkiRozdzial.css';

function WierszPoziomu({
  talia,
  poziom,
  postep,
  kliniczne,
}: {
  talia: TaliaTekstu;
  poziom: Poziom;
  postep: PostepFiszek;
  kliniczne: boolean;
}) {
  const ids = idsKart({ karty: kartyWyboru(talia, { poziom: poziom.kod, kliniczne }) });
  const umiem = ileUmiem(postep, talia.id, ids);
  const nie = kartyDoPowtorki(postep, talia.id, ids).length;
  const caly = ids.length > 0 && umiem === ids.length;
  const tresc = (
    <>
      <span className={`poziom__znak${caly ? ' poziom__znak--umiany' : ''}`} aria-hidden="true">
        {caly ? <IkonaPtaszek rozmiar={18} strokeWidth={2.6} /> : poziom.znak}
      </span>
      <span className="poziom__tekst">
        <span className="poziom__nazwa">
          {poziom.nazwa}
          {poziom.szansa && <span className="poziom__szansa"> · {poziom.szansa}</span>}
        </span>
        {poziom.opis && <span className="poziom__opis">{poziom.opis}</span>}
      </span>
      <span className="poziom__stan">
        {ids.length === 0 ? (
          <span className="poziom__liczby">brak kart klinicznych</span>
        ) : (
          <>
            <span className="poziom__liczby">
              {caly ? (
                <>umiesz wszystkie {ids.length}</>
              ) : (
                <>
                  umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{ids.length}</span>
                </>
              )}
              {nie > 0 && <span className="poziom__nie">, do powtórki {nie}</span>}
            </span>
            <PasekKart umiem={umiem} z={ids.length} />
          </>
        )}
      </span>
      {ids.length > 0 && (
        <span className="poziom__strzalka" aria-hidden="true">
          <IkonaDalej rozmiar={20} />
        </span>
      )}
    </>
  );
  return (
    <li>
      {ids.length > 0 ? (
        <Link to={adresNauki(talia, { poziom: poziom.kod, kliniczne })} className="poziom">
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
      <Link to="/fiszki" className="link rozdzial__wstecz">
        <IkonaWstecz rozmiar={18} /> Wszystkie talie
      </Link>

      <header className="naglowek-strony rozdzial__glowa">
        <p className="rozdzial__skad">
          {talia.kolokwium.nazwa} · Junqueira, {talia.etykieta.toLocaleLowerCase('pl')}
        </p>
        <h1 className="tytul-strony">{sierotki(talia.tytul)}</h1>
        <p className="wstep">
          {kart(talia.karty.length)}
          {zaczeta ? (
            <>
              , umiesz <span className="liczby">{ileUmiem(postep, talia.id, idsKart(talia))}</span>
            </>
          ) : null}
          .{' '}
          {talia.poziomy.length > 0
            ? 'Najpierw podsumowanie, potem poziomy od największej do najmniejszej szansy na pytanie.'
            : 'Karty idą w kolejności podręcznika.'}
        </p>
      </header>

      <div className="rozdzial__akcje">
        <Link to={adresNauki(talia, { kliniczne })} className="przycisk przycisk--glowny przycisk--duzy">
          {zaczeta ? 'Ucz się dalej' : 'Zacznij naukę'}
          <span className="rozdzial__akcja-dopisek">{kliniczne ? 'kliniczne z całego rozdziału' : 'cały rozdział'}</span>
        </Link>
        {nie > 0 && (
          <Link to={adresNauki(talia, { kliniczne, powtorka: true })} className="przycisk przycisk--drugi przycisk--duzy">
            <IkonaPowtorz rozmiar={18} />
            Powtórz „jeszcze nie”
            <span className="licznik">{nie}</span>
          </Link>
        )}
        {ileKlinicznych > 0 && (
          <label className="przelacznik-wl rozdzial__kliniczne">
            <input type="checkbox" role="switch" checked={kliniczne} onChange={(e) => przelacz(e.target.checked)} />
            <span className="przelacznik-wl__tor" aria-hidden="true" />
            <span>
              Tylko kliniczne <span className="rozdzial__ile">({ileKlinicznych})</span>
            </span>
          </label>
        )}
      </div>

      {kliniczne && (
        <p className="rozdzial__filtr" role="status">
          Pokazane są tylko karty kliniczne: umiesz <span className="liczby">{umiem}</span> z&nbsp;
          <span className="liczby">{ids.length}</span>.
        </p>
      )}

      {talia.poziomy.length > 0 && (
        <section className="rozdzial__poziomy" aria-labelledby="poziomy-tytul">
          <h2 id="poziomy-tytul" className="sekcja-tytul">
            Poziomy
          </h2>
          <ol className="poziomy">
            {talia.poziomy.map((p) => (
              <WierszPoziomu key={p.kod} talia={talia} poziom={p} postep={postep} kliniczne={kliniczne} />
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
