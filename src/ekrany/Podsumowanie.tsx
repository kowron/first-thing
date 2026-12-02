import { useNavigate } from 'react-router';
import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { IkonaPowtorz, IkonaPtaszek, IkonaZamknij } from '../komponenty/Ikony';
import { useStan, type Runda } from '../stan';

function komentarz(wynik: number, wszystkie: number): string {
  const r = wszystkie ? wynik / wszystkie : 0;
  if (r === 1) return 'Wszystko rozpoznane. Te preparaty masz już w oku.';
  if (r >= 0.8) return 'Bardzo dobrze — zostało tylko kilka szczegółów do utrwalenia.';
  if (r >= 0.5) return 'Solidna runda. Pomyłki warto przejrzeć jeszcze raz poniżej.';
  return 'Na początku tak bywa. Każda runda utrwala obrazy — przejrzyj pomyłki i spróbuj znowu.';
}

function Pierscien({ wynik, wszystkie }: { wynik: number; wszystkie: number }) {
  const r = 84;
  const obwod = 2 * Math.PI * r;
  const czesc = wszystkie ? wynik / wszystkie : 0;
  return (
    <div className="pierscien">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r={r} fill="none" stroke="var(--papier-2)" strokeWidth="12" />
        <circle
          className="pierscien__luk"
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="var(--trichrom)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${obwod * czesc} ${obwod}`}
          transform="rotate(-90 100 100)"
          style={{ opacity: czesc === 0 ? 0 : 1 }}
        />
      </svg>
      <p className="pierscien__wynik liczby">
        <span>
          {wynik}
          <span className="pierscien__z">/ {wszystkie}</span>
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
  const bledy = runda.odpowiedzi.filter((o) => !o.poprawna);

  return (
    <div className="podsumowanie strona strona--waska">
      <section className="karta podsumowanie__wynik" aria-labelledby="podsumowanie-tytul">
        <h1 id="podsumowanie-tytul" className="ukryte">
          Podsumowanie rundy: {wynik} z {wszystkie}
        </h1>
        <Pierscien wynik={wynik} wszystkie={wszystkie} />
        <p className="podsumowanie__komentarz">{komentarz(wynik, wszystkie)}</p>
        <div className="podsumowanie__przyciski">
          {bledy.length > 0 && (
            <button
              type="button"
              className="przycisk przycisk--glowny"
              onClick={() => rozpocznijRunde(bledy.map((b) => b.preparatId), { dlugosc: 'wszystkie' })}
            >
              <IkonaPowtorz rozmiar={18} />
              Powtórz błędy
            </button>
          )}
          <button
            type="button"
            className={`przycisk ${bledy.length ? 'przycisk--drugi' : 'przycisk--glowny'}`}
            onClick={() => rozpocznijRunde(runda.pulaIds)}
          >
            Nowa runda
          </button>
          <button
            type="button"
            className="przycisk przycisk--drugi"
            onClick={() => {
              porzucRunde();
              navigate('/');
            }}
          >
            Wróć na start
          </button>
        </div>
      </section>

      <section className="pomylki" aria-labelledby="pomylki-tytul">
        <h2 id="pomylki-tytul" className="sekcja-tytul">
          {bledy.length ? 'Do powtórki' : 'Bez pomyłek'}
        </h2>
        {bledy.length === 0 ? (
          <p className="sekcja-opis">W tej rundzie nie było żadnej pomyłki.</p>
        ) : (
          <ul className="pomylki__lista">
            {bledy.map((b) => {
              const p = znajdz(b.preparatId)!;
              const wybrany = b.wybranyId ? znajdz(b.wybranyId) : undefined;
              const twoja = b.nieWiem ? 'Nie wiem' : (wybrany?.nazwa ?? b.wpis ?? '—');
              return (
                <li key={b.preparatId} className="pomylka">
                  <span className="pomylka__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(p.obrazy[b.obrazIndex] ?? p.obrazy[0])} alt="" loading="lazy" maly />
                  </span>
                  <dl className="pomylka__tresc">
                    <div className="pomylka__wiersz pomylka__wiersz--zla">
                      <dt>
                        <span className="pomylka__ikona" aria-hidden="true">
                          <IkonaZamknij rozmiar={12} strokeWidth={2.8} />
                        </span>
                        Twoja odpowiedź
                      </dt>
                      <dd>{twoja}</dd>
                    </div>
                    <div className="pomylka__wiersz pomylka__wiersz--dobra">
                      <dt>
                        <span className="pomylka__ikona" aria-hidden="true">
                          <IkonaPtaszek rozmiar={13} strokeWidth={2.8} />
                        </span>
                        Poprawna
                      </dt>
                      <dd>{p.nazwa}</dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
