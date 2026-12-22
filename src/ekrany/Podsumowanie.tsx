import { Link, useNavigate } from 'react-router';
import { adresObrazu, preparat as znajdz } from '../dane/indeks';
import { adresMiniatury } from '../dane/wersje';
import { IkonaPowtorz, IkonaPtaszek, IkonaZamknij } from '../komponenty/Ikony';
import { Narzad } from '../komponenty/Narzad';
import { sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { useStan, type Runda } from '../stan';
import { szkielkoPreparatu } from '../wzory/katalog';
import { Wzor } from '../wzory/Wzor';
import './Podsumowanie.css';

function komentarz(wynik: number, wszystkie: number): string {
  const r = wszystkie ? wynik / wszystkie : 0;
  if (r === 1) return 'Wszystko rozpoznane. Te preparaty masz już w\u00a0oku.';
  if (r >= 0.8) return 'Bardzo dobrze. Zostało kilka do odsłonięcia.';
  if (r >= 0.5) return 'Solidna runda. Pomyłki są niżej, warto na nie jeszcze raz spojrzeć.';
  return 'Na początku wszystko jest tylko ładnym wzorem. Przejrzyj pomyłki i\u00a0spróbuj jeszcze raz.';
}

export function Podsumowanie({ runda }: { runda: Runda }) {
  const { rozpocznijRunde, porzucRunde } = useStan();
  const navigate = useNavigate();
  const wynik = runda.odpowiedzi.filter((o) => o.poprawna).length;
  const wszystkie = runda.odpowiedzi.length;
  const bledy = runda.odpowiedzi.map((o, i) => ({ ...o, nr: i + 1 })).filter((o) => !o.poprawna);

  return (
    <div className="podsumowanie strona">
      <header className="wynik">
        <p className="wynik__glowa">Koniec rundy, {runda.tryb === 'wybor' ? 'wybór z\u00a0czterech' : 'wpisywanie nazw'}</p>
        <h1 className="tytul-strony wynik__tytul">
          Rozpoznane: <span className="liczby">{wynik}</span> z&nbsp;<span className="liczby">{wszystkie}</span>
        </h1>
        <p className="wstep">{komentarz(wynik, wszystkie)}</p>
        <div className="wynik__przyciski">
          {bledy.length > 0 && (
            <button
              type="button"
              className="przycisk przycisk--glowny przycisk--duzy"
              onClick={() =>
                rozpocznijRunde(
                  bledy.map((b) => b.preparatId),
                  { dlugosc: 'wszystkie' },
                )
              }
            >
              <IkonaPowtorz rozmiar={18} />
              Powtórz błędy
              <span className="licznik">{bledy.length}</span>
            </button>
          )}
          <button
            type="button"
            className={`przycisk przycisk--duzy ${bledy.length ? 'przycisk--drugi' : 'przycisk--glowny'}`}
            onClick={() => rozpocznijRunde(runda.pulaIds)}
          >
            Nowa runda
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
      </header>

      <section className="przebieg" aria-labelledby="przebieg-tytul">
        <h2 id="przebieg-tytul" className="ukryte">
          Runda po kolei
        </h2>
        <ol className="przebieg__lista">
          {runda.odpowiedzi.map((o, i) => {
            const p = znajdz(o.preparatId)!;
            return (
              <li key={o.preparatId} className={`klatka klatka--${o.poprawna ? 'dobrze' : 'zle'}`}>
                <span className="szkielko" aria-hidden="true">
                  {o.poprawna ? (
                    <ZdjeciePreparatu
                      src={adresObrazu(p.obrazy[o.obrazIndex] ?? p.obrazy[0])}
                      mini={adresMiniatury(p.obrazy[o.obrazIndex] ?? p.obrazy[0])}
                      alt=""
                      loading="lazy"
                      maly
                    />
                  ) : (
                    <Wzor wzor={szkielkoPreparatu(p.id)} />
                  )}
                </span>
                <span className="klatka__znak" aria-hidden="true">
                  {o.poprawna ? (
                    <IkonaPtaszek rozmiar={17} strokeWidth={3} />
                  ) : (
                    <IkonaZamknij rozmiar={15} strokeWidth={3} />
                  )}
                </span>
                <span className="ukryte">
                  Pytanie {i + 1}: {p.nazwa}, {o.poprawna ? 'dobrze' : 'źle'}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="przebieg__opis">Rozpoznane widać takie, jakie są. Pomylone na razie zostają wzorem.</p>
      </section>

      <section className="powtorka" aria-labelledby="powtorka-tytul">
        <h2 id="powtorka-tytul" className="sekcja-tytul">
          {bledy.length ? 'Do powtórki' : 'Bez pomyłek'}
        </h2>
        {bledy.length === 0 ? (
          <p className="powtorka__pusto">W tej rundzie nic ci się nie pomyliło.</p>
        ) : (
          <ul className="powtorka__lista">
            {bledy.map((b) => {
              const p = znajdz(b.preparatId)!;
              const wybrany = b.wybranyId ? znajdz(b.wybranyId) : undefined;
              const twoja = b.nieWiem ? 'nie wiem' : (wybrany?.nazwa ?? b.wpis ?? '—');
              return (
                <li key={b.preparatId} className="pomylka">
                  <span className="pomylka__zdjecie">
                    <ZdjeciePreparatu
                      src={adresObrazu(p.obrazy[b.obrazIndex] ?? p.obrazy[0])}
                      mini={adresMiniatury(p.obrazy[b.obrazIndex] ?? p.obrazy[0])}
                      alt=""
                      loading="lazy"
                      maly
                    />
                    <span className="pomylka__nr" aria-hidden="true">
                      {b.nr}
                    </span>
                  </span>
                  <div className="pomylka__tekst">
                    <p className="pomylka__twoja">
                      <span className="pomylka__etykieta">Twoja odpowiedź:</span>{' '}
                      <span className={b.nieWiem ? 'pomylka__nie-wiem' : 'pomylka__zle'}>{sierotki(twoja)}</span>
                    </p>
                    <p className="pomylka__dobra">
                      <span className="ukryte">Poprawnie: </span>
                      {sierotki(p.nazwa)}
                    </p>
                    <Narzad narzad={p.narzad} nazwa={p.nazwa} className="pomylka__narzad" />
                    <Link to={`/atlas/${p.id}`} className="link pomylka__link">
                      Zobacz w atlasie
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
