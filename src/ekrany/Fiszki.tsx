import { Link } from 'react-router';
import { ZAJECIA } from '../dane/zajecia';
import { kart, naglowekTalii, stanTalii } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { idsKart, KOLOKWIA_Z_TALIAMI, taliaDoNauki, taliaZdjecZajec, TALIE_TEKSTU, type Talia } from '../fiszki/talie';
import { Wachlarz, WierzchTalii } from '../komponenty/Karty';
import { PasekKart } from '../komponenty/PasekKart';
import { sierotki } from '../komponenty/typografia';
import './Fiszki.css';

function TaliaNaStole({ talia, tytul, postep }: { talia: Talia; tytul: string; postep: PostepFiszek }) {
  const ids = idsKart(talia);
  const umiem = ileUmiem(postep, talia.id, ids);
  const nie = kartyDoPowtorki(postep, talia.id, ids).length;
  const zaczeta = Boolean(postep.talie[talia.id]);
  return (
    <Link to={`/fiszki/${talia.id}`} className="talia" data-kreci>
      <WierzchTalii talia={talia} className="talia__wierzch" />
      <span className="talia__tekst">
        <span className="talia__tytul">
          {talia.rodzaj === 'tekst' && <span className="ukryte">{talia.etykieta}: </span>}
          {sierotki(tytul)}
        </span>
        {zaczeta && <PasekKart umiem={umiem} z={ids.length} />}
        <span className="talia__stan">
          {zaczeta ? (
            umiem === ids.length ? (
              `umiesz wszystkie ${ids.length}`
            ) : (
              <>
                umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{ids.length}</span>
              </>
            )
          ) : (
            kart(ids.length)
          )}
          {nie > 0 && (
            <>
              , <span className="talia__nie">do powtórki {nie}</span>
            </>
          )}
        </span>
      </span>
    </Link>
  );
}

export function Fiszki() {
  const { postep } = useFiszki();
  const bylaNauka = Object.keys(postep.talie).length > 0;
  const ilePytan = TALIE_TEKSTU.reduce((s, t) => s + t.karty.length, 0);
  const dalej = bylaNauka ? taliaDoNauki(postep) : (TALIE_TEKSTU[0] ?? taliaDoNauki(postep));

  return (
    <div className="fiszki strona">
      <header className="fiszki__glowa">
        <div className="fiszki__wstep">
          <h1 className="tytul-strony">Fiszki</h1>
          {dalej && (
            <div className="ostatnia">
              <p className="ostatnia__etykieta">{bylaNauka ? 'Ostatnio' : 'Na początek'}</p>
              <h2 className="ostatnia__tytul">{sierotki(naglowekTalii(dalej))}</h2>
              <p className="ostatnia__stan">{stanTalii(postep, dalej)}</p>
              <Link to={`/fiszki/${dalej.id}`} className="przycisk przycisk--glowny przycisk--duzy">
                {bylaNauka ? 'Ucz się dalej' : 'Zacznij naukę'}
              </Link>
            </div>
          )}
        </div>
        {dalej && (
          // Skrót dla myszy; ten sam cel ma przycisk obok, więc czytnik i klawiatura go pomijają.
          <Link to={`/fiszki/${dalej.id}`} className="fiszki__wachlarz" aria-hidden="true" tabIndex={-1}>
            <Wachlarz talia={dalej} />
          </Link>
        )}
      </header>

      <section className="pytania" aria-labelledby="kolokwia-tytul">
        <div className="fiszki__sekcja">
          <h2 id="kolokwia-tytul" className="sekcja-tytul">
            Pytania do kolokwiów
          </h2>
          <p className="wstep">
            {ilePytan} pytań z&nbsp;Junqueiry. Każda karta ma z&nbsp;tyłu własny wzór, złożony z&nbsp;prawdziwego preparatu.
          </p>
        </div>
        <ol className="kolokwia">
          {KOLOKWIA_Z_TALIAMI.map(({ kolokwium, talie }) => (
            <li key={kolokwium.id} className="kolokwium" style={{ gridColumn: `span ${Math.max(1, talie.length)}` }}>
              <h3 className="kolokwium__glowa">
                <span className="kolokwium__nazwa">{sierotki(kolokwium.nazwa)}</span>
                <span className="kolokwium__temat">{sierotki(kolokwium.temat)}</span>
              </h3>
              {talie.length > 0 ? (
                <div className="kolokwium__talie">
                  {talie.map((t) => (
                    <TaliaNaStole key={t.id} talia={t} tytul={t.tytul} postep={postep} />
                  ))}
                </div>
              ) : (
                <p className="kolokwium__brak">
                  <span>Brak fiszek</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="zdjecia" aria-labelledby="zdjecia-tytul">
        <div className="fiszki__sekcja">
          <h2 id="zdjecia-tytul" className="sekcja-tytul">
            Zdjęcia preparatów
          </h2>
          <p className="wstep">Według ćwiczeń. Zdjęcie z&nbsp;przodu, nazwa i&nbsp;narząd z&nbsp;tyłu.</p>
        </div>
        <ol className="zdjecia__talie">
          {ZAJECIA.map((z) => {
            const t = taliaZdjecZajec(z.nr);
            return (
              <li key={z.nr}>
                <span className="ukryte">Ćwiczenie {z.nr}: </span>
                {t ? (
                  <TaliaNaStole talia={t} tytul={z.tytul} postep={postep} />
                ) : (
                  <p className="kolokwium__brak">Brak zdjęć</p>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
