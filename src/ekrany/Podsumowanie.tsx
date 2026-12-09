import { useId } from 'react';
import { useNavigate } from 'react-router';
import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { sierotki } from '../komponenty/typografia';
import { IkonaPowtorz, IkonaStrzalka } from '../komponenty/Ikony';
import { Liczba } from '../komponenty/Liczba';
import { Narzad } from '../komponenty/Narzad';
import { odmiana } from '../logika/tekst';
import { useStan, type OdpowiedzWRundzie, type Runda } from '../stan';
import './Podsumowanie.css';

function komentarz(wynik: number, wszystkie: number): string {
  const r = wszystkie ? wynik / wszystkie : 0;
  if (r === 1) return 'Wszystko rozpoznane. Te preparaty masz już w\u00a0oku.';
  if (r >= 0.8) return 'Bardzo dobrze\u00a0— zostało tylko kilka szczegółów do utrwalenia.';
  if (r >= 0.5) return 'Solidna runda. Pomyłki warto przejrzeć jeszcze raz poniżej.';
  return 'Na początku tak bywa. Każda runda utrwala obrazy\u00a0— przejrzyj pomyłki i\u00a0spróbuj znowu.';
}

/** Punkt na okręgu: kąt w stopniach od godziny dwunastej, zgodnie ze wskazówkami zegara. */
function punkt(r: number, kat: number): string {
  const a = (kat * Math.PI) / 180;
  return `${(200 + r * Math.sin(a)).toFixed(2)} ${(200 - r * Math.cos(a)).toFixed(2)}`;
}

function luk(r: number, od: number, doKata: number): string {
  if (doKata - od >= 359.9) {
    return `M ${punkt(r, 0)} A ${r} ${r} 0 1 1 ${punkt(r, 180)} A ${r} ${r} 0 1 1 ${punkt(r, 359.99)}`;
  }
  return `M ${punkt(r, od)} A ${r} ${r} 0 ${doKata - od > 180 ? 1 : 0} 1 ${punkt(r, doKata)}`;
}

/**
 * Pieczęć wyniku: złocony otok, wytłoczona tarcza z napisem w obwodzie
 * i łuk z jednym odcinkiem na każdą tablicę — zielonym za trafienie, karminowym za pomyłkę.
 */
function Medal({ odpowiedzi }: { odpowiedzi: OdpowiedzWRundzie[] }) {
  const id = useId().replace(/:/g, '');
  const n = odpowiedzi.length;
  const wynik = odpowiedzi.filter((o) => o.poprawna).length;
  const krok = 360 / Math.max(1, n);
  const przerwa = n > 1 ? Math.min(4, krok * 0.22) : 0;
  const opoznienie = Math.min(90, 1400 / Math.max(1, n));

  return (
    <div className={`medal${wynik === n && n > 0 ? ' medal--komplet' : ''}`}>
      <div className="medal__obrecz" />
      <div className="medal__tarcza" />
      <svg className="medal__rysunek" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        <defs>
          <path id={`obwod-${id}`} d={`M 200 200 m -158 0 a 158 158 0 1 1 316 0 a 158 158 0 1 1 -316 0`} />
        </defs>
        <text className="medal__napis">
          <textPath href={`#obwod-${id}`} textLength="985" lengthAdjust="spacing">
            Szkiełko · tablice do ćwiczeń z histologii · wynik rundy · rozpoznane preparaty ·
          </textPath>
        </text>
        <circle cx="200" cy="200" r="142" className="medal__tor" />
        {odpowiedzi.map((o, i) => (
          <path
            key={i}
            className={`medal__luk medal__luk--${o.poprawna ? 'dobrze' : 'zle'}`}
            d={luk(130, i * krok + przerwa / 2, (i + 1) * krok - przerwa / 2)}
            pathLength={1}
            style={{ animationDelay: `${500 + i * opoznienie}ms` }}
          />
        ))}
        <circle cx="200" cy="200" r="116" className="medal__tor medal__tor--wewn" />
      </svg>
      <p className="medal__wynik" aria-hidden="true">
        <Liczba wartosc={wynik} className={`medal__liczba${wynik === 0 ? ' medal__liczba--zero' : ''}`} czas={1300} />
        <span className="medal__z">
          z&nbsp;<span className="liczby">{n}</span>
        </span>
      </p>
    </div>
  );
}

export function Podsumowanie({ runda }: { runda: Runda }) {
  const { rozpocznijRunde, porzucRunde } = useStan();
  const navigate = useNavigate();
  const wynik = runda.odpowiedzi.filter((o) => o.poprawna).length;
  const wszystkie = runda.odpowiedzi.length;
  const bledy = runda.odpowiedzi.map((o, i) => ({ ...o, ryc: i + 1 })).filter((o) => !o.poprawna);

  return (
    <div className="podsumowanie strona">
      <section className="kolofon" aria-labelledby="podsumowanie-tytul">
        <h1 id="podsumowanie-tytul" className="ukryte">
          Podsumowanie rundy: {wynik} z {wszystkie}
        </h1>
        <p className="kolofon__glowa">
          <span>Koniec rundy</span>
          <span className="kolofon__glowa-tryb">
            {runda.tryb === 'wybor' ? 'wybór z\u00a0czterech' : 'wpisywanie nazw'} · {wszystkie}{' '}
            {odmiana(wszystkie, 'tablica', 'tablice', 'tablic')}
          </span>
        </p>
        <div className="kolofon__uklad">
          <Medal odpowiedzi={runda.odpowiedzi} />
          <div className="kolofon__tekst">
            <p className="kolofon__komentarz">{komentarz(wynik, wszystkie)}</p>
            <p className="kolofon__bilans">
              <span className="kolofon__bilans-dobrze">
                <span className="liczby">{wynik}</span> {odmiana(wynik, 'trafienie', 'trafienia', 'trafień')}
              </span>
              <span className="kolofon__bilans-zle">
                <span className="liczby">{bledy.length}</span> {odmiana(bledy.length, 'pomyłka', 'pomyłki', 'pomyłek')}
              </span>
            </p>
            <div className="kolofon__przyciski">
              {bledy.length > 0 && (
                <button
                  type="button"
                  className="przycisk przycisk--glowny przycisk--duzy"
                  onClick={() => rozpocznijRunde(bledy.map((b) => b.preparatId), { dlugosc: 'wszystkie' })}
                >
                  <IkonaPowtorz rozmiar={17} />
                  Powtórz błędy
                </button>
              )}
              <button
                type="button"
                className={`przycisk przycisk--duzy ${bledy.length ? 'przycisk--drugi' : 'przycisk--glowny'}`}
                onClick={() => rozpocznijRunde(runda.pulaIds)}
              >
                Nowa runda
                <IkonaStrzalka rozmiar={18} className="przycisk__strzalka" />
              </button>
              <button
                type="button"
                className="link-przycisk"
                onClick={() => {
                  porzucRunde();
                  navigate('/');
                }}
              >
                Wróć na start
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={`errata${bledy.length ? '' : ' errata--pusta'}`} aria-labelledby="pomylki-tytul">
        <div className="errata__kartka">
          <header className="errata__glowa">
            <h2 id="pomylki-tytul" className="errata__tytul">
              {bledy.length ? (
                <>
                  Errata <em>do powtórki</em>
                </>
              ) : (
                <>
                  Bez <em>erraty</em>
                </>
              )}
            </h2>
            <p className="errata__opis">
              {bledy.length
                ? 'Jak w\u00a0drukowanej erracie: obok ryciny to, co padło w\u00a0tej rundzie, i\u00a0to, co powinno być.'
                : 'W tej rundzie nie było żadnej pomyłki.'}
            </p>
          </header>
          {bledy.length > 0 && (
            <table className="errata__tabela">
              <thead>
                <tr>
                  <th scope="col" className="erratum__ryc">
                    Ryc.
                  </th>
                  <th scope="col" className="erratum__miniatura-kom">
                    <span className="ukryte">Zdjęcie</span>
                  </th>
                  <th scope="col">
                    Jest<span className="ukryte"> (twoja odpowiedź)</span>
                  </th>
                  <th scope="col">Powinno być</th>
                </tr>
              </thead>
              <tbody>
                {bledy.map((b, i) => {
                  const p = znajdz(b.preparatId)!;
                  const wybrany = b.wybranyId ? znajdz(b.wybranyId) : undefined;
                  const twoja = b.nieWiem ? 'nie wiem' : (wybrany?.nazwa ?? b.wpis ?? '—');
                  return (
                    <tr key={b.preparatId} className="erratum" style={{ animationDelay: `${700 + Math.min(i, 12) * 70}ms` }}>
                      <td className="erratum__ryc">
                        <span className="erratum__ryc-skrot">Ryc. </span>
                        {b.ryc}
                      </td>
                      <td className="erratum__miniatura-kom">
                        <span className="erratum__miniatura">
                          <ZdjeciePreparatu
                            src={adresObrazu(p.obrazy[b.obrazIndex] ?? p.obrazy[0])}
                            alt=""
                            loading="lazy"
                            maly
                          />
                        </span>
                      </td>
                      <td className={`erratum__jest${b.nieWiem ? ' erratum__jest--nie-wiem' : ''}`} data-etykieta="jest">
                        {sierotki(twoja)}
                      </td>
                      <td className="erratum__winno" data-etykieta="powinno być">
                        {sierotki(p.nazwa)}
                        <Narzad narzad={p.narzad} nazwa={p.nazwa} className="erratum__narzad" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
