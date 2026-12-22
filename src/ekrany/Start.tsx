import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { preparat as znajdz } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import { tekstHtml } from '../fiszki/html';
import { ileUmiem, kolejkaNauki, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { idsKart, taliaDoNauki, TALIE_TEKSTU, TALIE_ZDJEC, type Karta, type Talia } from '../fiszki/talie';
import { Fiszka } from '../komponenty/Fiszka';
import { Rewers } from '../komponenty/Karty';
import { opisRundy, pulaRundy } from '../komponenty/runda';
import { malaPierwsza, sierotki } from '../komponenty/typografia';
import { stanPreparatu, statystyki } from '../logika/postep';
import { odmiana } from '../logika/tekst';
import { useStan } from '../stan';
import { barwaTalii, KADRY_STARTU, wzorKarty, wzorTalii } from '../wzory/katalog';
import { SzkielkoPreparatu } from '../wzory/Szkielko';
import { ZywyWzor } from '../wzory/ZywyWzor';
import './Start.css';

/** Talia na Start: ta, w której ostatnio była nauka; na początku pierwszy rozdział z pytaniami. */
function taliaNaStart(p: PostepFiszek): Talia | undefined {
  return (p.ostatniaTalia ? taliaDoNauki(p) : TALIE_TEKSTU[0]) ?? taliaDoNauki(p);
}

/** Następna karta z tej talii, która ładnie mieści się na małej karcie. */
function kartaNaStart(p: PostepFiszek, t: Talia): Karta | undefined {
  const poId = new Map<string, Karta>(t.karty.map((k) => [k.id, k]));
  const kolejka = kolejkaNauki(p, t.id, idsKart(t)).map((id) => poId.get(id)!);
  const krotka = (k: Karta) => k.rodzaj === 'zdjecie' || (tekstHtml(k.przod).length <= 70 && tekstHtml(k.tyl).length <= 110);
  return kolejka.find(krotka) ?? kolejka[0];
}

export function Start() {
  const { postep, ustawienia, rozpocznijRunde } = useStan();
  const { postep: postepFiszek } = useFiszki();
  const navigate = useNavigate();
  const nowy = Object.keys(postep.preparaty).length === 0;
  // Pierwszy raz zawsze nerka (najładniejsza), potem co wejście inny preparat.
  const [nr, setNr] = useState(() => (nowy ? 0 : Math.floor(Math.random() * KADRY_STARTU.length)));
  const [otwarte, setOtwarte] = useState(false);
  const [odwrocona, setOdwrocona] = useState(false);

  const kadr = KADRY_STARTU[nr % KADRY_STARTU.length];
  const prep = znajdz(kadr.preparatId)!;

  // Karta na wierzchu nie zmienia się, dopóki jesteś na Starcie.
  const { talia, karta, druga } = useMemo(() => {
    const t = taliaNaStart(postepFiszek);
    // Pod spodem rewers z innego rozdziału, w innej barwie niż ten na wierzchu.
    const inne = TALIE_TEKSTU.filter((x) => x.id !== t?.id);
    const kontrast = ['rozdz-9', 'rozdz-23'].map((id) => inne.find((x) => x.id === id)).find(Boolean);
    return { talia: t, karta: t && kartaNaStart(postepFiszek, t), druga: kontrast ?? inne[0] };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const umiem = talia ? ileUmiem(postepFiszek, talia.id, idsKart(talia)) : 0;
  const bylaNauka = Object.keys(postepFiszek.talie).length > 0;
  const ilePytan = TALIE_TEKSTU.reduce((s, t) => s + t.karty.length, 0);
  const ileZdjec = TALIE_ZDJEC.reduce((s, t) => s + t.karty.length, 0);

  const graj = () => {
    rozpocznijRunde(pulaRundy(ustawienia).map((p) => p.id));
    navigate('/gra');
  };

  const lustra = () => {
    if (otwarte) setNr((n) => (n + 1) % KADRY_STARTU.length);
    setOtwarte((o) => !o);
  };

  const odwroc = () => setOdwrocona((o) => !o);

  const st = statystyki(postep, PREPARATY);

  return (
    <>
      <div className="start">
        <section className="start__pol start__pol--wzor" aria-labelledby="start-rozpoznawanie">
          <ZywyWzor wzor={kadr.wzor} otwarty={otwarte} srodek={[0.5, 0.36]} className="start__kalejdoskop" />
          {/* Skrót dla myszy i dotyku; klawiatura i czytnik mają przycisk pod spodem. */}
          <div className="start__klik" onClick={lustra} aria-hidden="true" />
          <button type="button" className="start__lustra" onClick={lustra}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {otwarte ? (
                <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5zM12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25L3.8 16.75" />
              ) : (
                <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z" />
              )}
            </svg>
            {otwarte ? 'Następny wzór' : 'Otwórz lustra'}
          </button>
          <div className="start__tekst">
            <h1 id="start-rozpoznawanie" className="start__tytul" aria-live="polite">
              {sierotki(kadr.zdanie)}
            </h1>
            <p className="start__opis" aria-live="polite">
              {otwarte ? (
                <>
                  {sierotki(prep.nazwa)}, prawdziwe zdjęcie. <Link to={`/atlas/${prep.id}`}>Zobacz w&nbsp;atlasie</Link>
                </>
              ) : (
                <>Na razie to tylko ładny wzór. Prawdziwy preparat jest za lustrami.</>
              )}
            </p>
            <div className="start__akcje">
              <button type="button" className="przycisk przycisk--glowny przycisk--duzy" onClick={graj}>
                Zacznij rundę
              </button>
              <Link to="/rozpoznawanie" className="przycisk przycisk--drugi przycisk--duzy">
                Ustaw rundę
              </Link>
            </div>
            <p className="start__stan">Rozpoznawanie: {opisRundy(ustawienia)}</p>
          </div>
        </section>

        <section className="start__pol start__pol--stol" aria-labelledby="start-fiszki">
          {talia && karta && (
            <div className="start__karty">
              {druga && (
                <Rewers wzor={wzorTalii(druga)} barwa={barwaTalii(druga)} className="start__karta start__karta--1" />
              )}
              <Rewers wzor={wzorKarty(talia, 'start')} barwa={barwaTalii(talia)} className="start__karta start__karta--2" />
              <div
                className="start__karta start__karta--3"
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
                <Fiszka karta={karta} talia={talia} odwrocona={odwrocona} onOdwroc={odwroc} maly />
              </div>
              <span className="ukryte" aria-live="polite">
                {odwrocona && karta.rodzaj === 'tekst' ? `Odpowiedź: ${tekstHtml(karta.tyl)}` : ''}
              </span>
            </div>
          )}
          <div className="start__tekst">
            <h2 id="start-fiszki" className="start__tytul">
              To są fiszki.
            </h2>
            <p className="start__opis">
              {ilePytan} pytań do kolokwiów i&nbsp;{ileZdjec} zdjęć preparatów. Każda karta ma własny wzór.
            </p>
            <div className="start__akcje">
              {talia && (
                <Link to={`/fiszki/${talia.id}`} className="przycisk przycisk--glowny przycisk--duzy">
                  {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
                </Link>
              )}
              <Link to="/fiszki" className="przycisk przycisk--drugi przycisk--duzy">
                Wszystkie talie
              </Link>
            </div>
            {talia && (
              <p className="start__stan">
                {talia.rodzaj === 'zdjecia'
                  ? `Ćwiczenie ${talia.zajecia}, zdjęcia`
                  : `${talia.etykieta}, ${malaPierwsza(sierotki(talia.tytul))}`}
                : umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{talia.karty.length}</span>{' '}
                {odmiana(talia.karty.length, 'karty', 'kart', 'kart')}
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Wszystkie preparaty naraz: im mniej luster, tym pewniej rozpoznany. */}
      <section className="wstega" aria-label="Postęp w rozpoznawaniu">
        <div className="wstega__szkielka" aria-hidden="true">
          {PREPARATY.map((p) => (
            <SzkielkoPreparatu key={p.id} prep={p} poziom={stanPreparatu(postep, p.id).poziom} dopieroNaEkranie />
          ))}
        </div>
        <div className="wstega__tekst">
          <p>
            {st.opanowane === 0 && st.wNauce === 0 ? (
              <>Każde szkiełko to jeden preparat. Na razie wszystkie są tylko wzorem.</>
            ) : (
              <>
                Pewnie rozpoznajesz <span className="liczby">{st.opanowane}</span> z&nbsp;{st.wszystkie} preparatów. Im
                lepiej je znasz, tym mniej w&nbsp;szkiełku luster.
              </>
            )}
          </p>
          <Link to="/postep" className="link">
            Zobacz postęp
          </Link>
        </div>
      </section>
    </>
  );
}
