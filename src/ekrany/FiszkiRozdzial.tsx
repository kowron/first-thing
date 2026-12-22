import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { kart, numerTalii } from '../fiszki/opis';
import { czyZaczeta, ileUmiem, kartyDoPowtorki, kolejkaNauki, type PostepFiszek } from '../fiszki/postep';
import { nastepnyKrok } from '../fiszki/krok';
import { useFiszki } from '../fiszki/StanFiszek';
import { adresNauki, kartyWyboru, KOLOKWIA_Z_TALIAMI, type Poziom, type TaliaTekstu } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { IkonaPowtorz, IkonaWstecz } from '../komponenty/Ikony';
import { Rewers, WierzchTalii } from '../komponenty/Karty';
import { wyliczenie } from '../komponenty/runda';
import { SciezkaPoziomow } from '../komponenty/SciezkaPoziomow';
import { StanKart, TaliaNaStole } from '../komponenty/TaliaNaStole';
import { malaPierwsza, sierotki } from '../komponenty/typografia';
import { odmiana } from '../logika/tekst';
import { barwaTalii, wzorPoziomu } from '../wzory/katalog';
import './FiszkiRozdzial.css';

type PoziomProps = {
  talia: TaliaTekstu;
  poziom: Poziom;
  /** Który z kolei i ile ich jest: dalsze poziomy mają drobniejszy wzór. */
  nr: number;
  ile: number;
  postep: PostepFiszek;
  kliniczne: boolean;
  /** Napis przy poziomie, od którego teraz zacząć: „zacznij tutaj”, „tu jesteś”. */
  tu?: string;
};

/** Poziom w pasjansie: karta, na której leży już następna, a obok tytuł, jedno zdanie i stan nauki. */
function KartaPoziomu({ talia, poziom, nr, ile, postep, kliniczne, tu }: PoziomProps) {
  const karty = kartyWyboru(talia, { poziom: poziom.kod, kliniczne });
  const ostatnia = nr === ile - 1;
  const tresc = (
    <>
      <Rewers
        wzor={wzorPoziomu(talia, nr, ile)}
        numer={poziom.znak}
        kart={ostatnia ? Math.max(1, karty.length) : 0}
        barwa={barwaTalii(talia, nr)}
        kreci={karty.length > 0}
        className="poziom__karta"
      />
      <span className="poziom__tekst">
        {(poziom.tytul || tu) && (
          <span className="poziom__krok">
            {poziom.tytul && poziom.nazwa}
            {tu && <span className="poziom__tu">{tu}</span>}
          </span>
        )}
        <span className="poziom__tytul">{poziom.tytul ? sierotki(poziom.tytul) : poziom.nazwa}</span>
        {poziom.opis && <span className="poziom__opis">{sierotki(poziom.opis)}</span>}
        {/* Całe kolokwium: skąd są karty tego poziomu. Wspólny tytuł stoi już wyżej, więc zostają numery. */}
        {poziom.wRozdzialach &&
          (poziom.tytul ? (
            <span className="poziom__opis">
              Rozdz.&nbsp;{wyliczenie(poziom.wRozdzialach.map((r) => numerTalii(r.talia)))}
            </span>
          ) : (
            poziom.wRozdzialach.map((r) => (
              <span key={r.talia.id} className="poziom__rozdzial">
                <span className="poziom__nr">
                  <span className="ukryte">Rozdz. </span>
                  {numerTalii(r.talia)}
                </span>{' '}
                <span>{sierotki(r.tytul)}</span>
              </span>
            ))
          ))}
      </span>
      <span className="poziom__stan">
        {karty.length === 0 ? (
          <span className="stan-kart">brak kart klinicznych</span>
        ) : (
          <StanKart postep={postep} karty={karty} />
        )}
      </span>
      {karty.length > 0 && <IkonaWstecz rozmiar={22} className="poziom__strzalka" />}
    </>
  );
  return (
    <li>
      {karty.length > 0 ? (
        <Link to={adresNauki(talia, { poziom: poziom.kod, kliniczne })} className={`poziom${tu ? ' poziom--tu' : ''}`} data-kreci>
          {tresc}
        </Link>
      ) : (
        <div className="poziom poziom--pusty">{tresc}</div>
      )}
    </li>
  );
}

/** Skąd jest talia: „Kolokwium 7, rozdz. 14”, „Rozdz. 12”, „Kolokwium 3, rozdz. 5 i 6”. */
function Skad({ talia }: { talia: TaliaTekstu }) {
  const { kolokwium, rozdzialy } = talia;
  const numery = rozdzialy.length ? wyliczenie(rozdzialy.map(numerTalii)) : numerTalii(talia);
  const calosc = KOLOKWIA_Z_TALIAMI.find((k) => k.kolokwium === kolokwium)?.calosc;
  if (!kolokwium) return <>Rozdz.&nbsp;{numery}</>;
  return (
    <>
      {calosc && calosc !== talia ? (
        <Link to={`/fiszki/${calosc.id}`}>{sierotki(kolokwium.nazwa)}</Link>
      ) : (
        sierotki(kolokwium.nazwa)
      )}
      , rozdz.&nbsp;{numery}
    </>
  );
}

/**
 * /fiszki/rozdz-12 — rozdział z poziomami; /fiszki/kol-3 — całe kolokwium: jego rozdziały osobno
 * i te same poziomy zebrane ze wszystkich rozdziałów naraz.
 */
export function FiszkiRozdzial({ talia }: { talia: TaliaTekstu }) {
  const { postep, zacznijTalieOdNowa } = useFiszki();
  const [q, setQ] = useSearchParams();
  const [reset, setReset] = useState(false);
  const kliniczne = q.get('kliniczne') === '1';
  const ileKlinicznych = talia.karty.filter((k) => k.kliniczna).length;
  const cale = talia.rozdzialy.length > 0;

  const karty = kartyWyboru(talia, { kliniczne });
  const nie = kartyDoPowtorki(postep, karty).length;
  const zaczeta = czyZaczeta(postep, talia.karty);
  const krok = nastepnyKrok(postep, talia, kliniczne);

  const przelacz = (wl: boolean) => {
    const n = new URLSearchParams(q);
    if (wl) n.set('kliniczne', '1');
    else n.delete('kliniczne');
    setQ(n, { replace: true });
  };

  return (
    <div className="rozdzial strona">
      <header className="rozdzial__glowa" data-kreci>
        {cale ? (
          <div className={`rozdzial__okladki rozdzial__okladki--${Math.min(3, talia.rozdzialy.length)}`}>
            {talia.rozdzialy.slice(0, 3).map((r) => (
              <WierzchTalii key={r.id} talia={r} />
            ))}
          </div>
        ) : (
          <div className="rozdzial__okladka">
            <WierzchTalii talia={talia} className="rozdzial__talia" />
          </div>
        )}
        <div className="rozdzial__tekst">
          <Link to="/fiszki" className="link rozdzial__wstecz">
            <IkonaWstecz rozmiar={18} /> Wszystkie rozdziały
          </Link>
          <h1 className="tytul-strony">{sierotki(talia.tytul)}</h1>
          <p className="wstep">
            <Skad talia={talia} /> Junqueiry. {kart(talia.karty.length)}
            {zaczeta && (
              <>
                , umiesz <span className="liczby">{ileUmiem(postep, talia.karty)}</span>
              </>
            )}
            .
          </p>
          {talia.poziomy.length > 0 && (
            <div className="rozdzial__sciezka">
              <SciezkaPoziomow talia={talia} teraz={krok.poziom} postep={postep} kliniczne={kliniczne} />
              {krok.poziom && (
                <p>
                  Poziom {krok.poziom.znak} z&nbsp;{talia.poziomy.length}
                  {krok.poziom.tytul && <>: {malaPierwsza(sierotki(krok.poziom.tytul))}</>}
                </p>
              )}
            </div>
          )}
          <div className="rozdzial__akcje">
            <Link to={krok.do} className="przycisk przycisk--glowny przycisk--duzy">
              {krok.tekst}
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
        </div>
      </header>

      {talia.poziomy.length > 0 && (
        <section className="rozdzial__sekcja" aria-labelledby="poziomy-tytul">
          <div className="rozdzial__naglowek">
            <h2 id="poziomy-tytul" className="sekcja-tytul">
              {talia.poziomy.length} {odmiana(talia.poziomy.length, 'poziom', 'poziomy', 'poziomów')}, coraz głębiej
            </h2>
            <p className="wstep">
              {cale
                ? 'Każdy poziom zbiera pytania ze wszystkich rozdziałów kolokwium.'
                : 'Na pierwszym jest to, co najważniejsze.'}{' '}
              Najlepiej po kolei, ale możesz wejść na dowolny.
            </p>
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
              Liczą się tylko karty kliniczne: umiesz <span className="liczby">{ileUmiem(postep, karty)}</span> z&nbsp;
              <span className="liczby">{karty.length}</span>.
            </p>
          )}
          </div>
          <ol className="poziomy">
            {talia.poziomy.map((p, i) => (
              <KartaPoziomu
                key={p.kod}
                talia={talia}
                poziom={p}
                nr={i}
                ile={talia.poziomy.length}
                postep={postep}
                kliniczne={kliniczne}
                tu={p === krok.poziom ? (krok.zaczety ? 'tu jesteś' : zaczeta ? 'teraz ten' : 'zacznij tutaj') : undefined}
              />
            ))}
          </ol>
          <p className="rozdzial__naraz">
            <Link to={adresNauki(talia, { kliniczne })} className="link">
              {cale ? 'Całe kolokwium' : 'Cały rozdział'} w&nbsp;jednej rundzie ({kart(kolejkaNauki(postep, karty).length)})
            </Link>
          </p>
        </section>
      )}

      {cale && (
        <section className="rozdzial__sekcja" aria-labelledby="rozdzialy-tytul">
          <div className="rozdzial__naglowek">
            <h2 id="rozdzialy-tytul" className="sekcja-tytul">
              Albo jeden rozdział
            </h2>
            <p className="wstep">Każdy ma własne poziomy. Postęp jest wspólny z&nbsp;całym kolokwium.</p>
          </div>
          <ol className="rozdzial__rozdzialy">
            {talia.rozdzialy.map((r) => (
              <li key={r.id}>
                <TaliaNaStole talia={r} tytul={r.tytul} skad={r.etykieta} postep={postep} uklad="wiersz" />
              </li>
            ))}
          </ol>
        </section>
      )}

      {zaczeta && (
        <p className="rozdzial__reset">
          <button type="button" className="link-przycisk" onClick={() => setReset(true)}>
            {cale ? 'Zacznij całe kolokwium od nowa' : 'Zacznij rozdział od nowa'}
          </button>
        </p>
      )}

      <Dialog
        otwarty={reset}
        tytul={cale ? 'Zacząć całe kolokwium od nowa?' : 'Zacząć rozdział od nowa?'}
        potwierdz="Tak, od nowa"
        onPotwierdz={() => {
          zacznijTalieOdNowa(talia);
          setReset(false);
        }}
        onZamknij={() => setReset(false)}
      >
        {talia.karty.length} {odmiana(talia.karty.length, 'karta', 'karty', 'kart')}{' '}
        {cale ? <>z&nbsp;rozdziałów {wyliczenie(talia.rozdzialy.map(numerTalii))}</> : <>z&nbsp;tego rozdziału</>} wróci do
        nauki, a&nbsp;lista „jeszcze nie” się wyczyści. Inne talie zostają bez zmian.
      </Dialog>
    </div>
  );
}
