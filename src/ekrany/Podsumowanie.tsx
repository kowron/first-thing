import { useNavigate } from 'react-router';
import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { IkonaPowtorz, IkonaStrzalka } from '../komponenty/Ikony';
import { Liczba } from '../komponenty/Liczba';
import { odmiana } from '../logika/tekst';
import { useStan, type Runda } from '../stan';
import './Podsumowanie.css';

function komentarz(wynik: number, wszystkie: number): string {
  const r = wszystkie ? wynik / wszystkie : 0;
  if (r === 1) return 'Wszystko rozpoznane. Te preparaty masz już w oku.';
  if (r >= 0.8) return 'Bardzo dobrze — zostało tylko kilka szczegółów do utrwalenia.';
  if (r >= 0.5) return 'Solidna runda. Pomyłki warto przejrzeć jeszcze raz poniżej.';
  return 'Na początku tak bywa. Każda runda utrwala obrazy — przejrzyj pomyłki i spróbuj znowu.';
}

function Pierscien({ wynik, wszystkie }: { wynik: number; wszystkie: number }) {
  const r = 150;
  const obwod = 2 * Math.PI * r;
  const czesc = wszystkie ? wynik / wszystkie : 0;
  const kreski = Array.from({ length: wszystkie }, (_, i) => (i / Math.max(1, wszystkie)) * 360);
  return (
    <div className="pierscien">
      <svg viewBox="0 0 340 340" aria-hidden="true" focusable="false">
        <circle cx="170" cy="170" r="166" fill="var(--papier-jasny)" stroke="var(--tusz)" strokeWidth="1" />
        <circle cx="170" cy="170" r={r} fill="none" stroke="var(--linia)" strokeWidth="1" />
        <g stroke="var(--tusz)" strokeWidth="1">
          {kreski.map((k) => (
            <line key={k} x1="170" y1="12" x2="170" y2="22" transform={`rotate(${k} 170 170)`} />
          ))}
        </g>
        <circle
          className="pierscien__luk"
          cx="170"
          cy="170"
          r={r}
          fill="none"
          stroke="var(--zielen)"
          strokeWidth="5"
          strokeDasharray={`${obwod * czesc} ${obwod}`}
          transform="rotate(-90 170 170)"
          style={{ opacity: czesc === 0 ? 0 : 1, ['--obwod' as string]: `${obwod}` }}
        />
        <circle cx="170" cy="170" r="132" fill="none" stroke="var(--karmin)" strokeWidth="0.6" opacity="0.6" />
      </svg>
      <p className="pierscien__wynik" aria-hidden="true">
        <Liczba wartosc={wynik} className="pierscien__liczba" czas={1100} />
        <span className="pierscien__z">
          z <span className="liczby">{wszystkie}</span>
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
          <span className="kolofon__glowa-mono">
            {wszystkie} {odmiana(wszystkie, 'tablica', 'tablice', 'tablic')}
          </span>
        </p>
        <div className="kolofon__uklad">
          <Pierscien wynik={wynik} wszystkie={wszystkie} />
          <div className="kolofon__tekst">
            <p className="kolofon__komentarz">{komentarz(wynik, wszystkie)}</p>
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

      <section className="errata" aria-labelledby="pomylki-tytul">
        <div className="errata__glowa">
          <h2 id="pomylki-tytul" className="sekcja-tytul">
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
          {bledy.length === 0 && <p className="sekcja-opis">W tej rundzie nie było żadnej pomyłki.</p>}
        </div>
        {bledy.length > 0 && (
          <ol className="errata__lista">
            {bledy.map((b) => {
              const p = znajdz(b.preparatId)!;
              const wybrany = b.wybranyId ? znajdz(b.wybranyId) : undefined;
              const twoja = b.nieWiem ? 'Nie wiem' : (wybrany?.nazwa ?? b.wpis ?? '—');
              return (
                <li key={b.preparatId} className="erratum">
                  <span className="erratum__ryc">Ryc. {b.ryc}</span>
                  <span className="erratum__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(p.obrazy[b.obrazIndex] ?? p.obrazy[0])} alt="" loading="lazy" maly />
                  </span>
                  <dl className="erratum__tresc">
                    <div className="erratum__wiersz erratum__wiersz--zla">
                      <dt>Twoja odpowiedź</dt>
                      <dd>{twoja}</dd>
                    </div>
                    <div className="erratum__wiersz erratum__wiersz--dobra">
                      <dt>Poprawnie</dt>
                      <dd>{p.nazwa}</dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
