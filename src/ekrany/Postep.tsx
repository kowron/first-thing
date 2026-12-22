import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { adresObrazu, preparatyZajec, tytulZajec } from '../dane/indeks';
import { PREPARATY } from '../dane/preparaty';
import type { Preparat } from '../dane/typy';
import { ZAJECIA } from '../dane/zajecia';
import {
  adresDalej,
  adresPowtorki,
  bilans,
  czesciTalii,
  doPowrotu,
  ileDniTemu,
  opisDni,
  ostatniaNauka,
  poziomTeraz,
  type DoPowrotu,
} from '../fiszki/bilans';
import { kart, naglowekTalii, stanNauki } from '../fiszki/opis';
import { czyZaczeta, ileUmiem, type PostepFiszek } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import {
  KOLOKWIA_Z_TALIAMI,
  POZOSTALE_ROZDZIALY,
  TALIE_PO_KOLEI,
  TALIE_ZDJEC,
  taliaDoNauki,
  type KolokwiumZTaliami,
  type Talia,
} from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { IkonaDalej, IkonaPowtorz } from '../komponenty/Ikony';
import { Wachlarz, WierzchTalii } from '../komponenty/Karty';
import { OPIS_POZIOMU } from '../komponenty/Miernik';
import { PasekPostepu } from '../komponenty/PasekPostepu';
import { StanKart } from '../komponenty/TaliaNaStole';
import { malaPierwsza, najdluzszeSlowo, sierotki, wWaskiejKolumnie } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { idZBledem, kategoria, najczesciejMylone, stanPreparatu, statystyki, type Postep as PostepGry } from '../logika/postep';
import type { DlugoscRundy } from '../logika/pytania';
import { odmiana, procent } from '../logika/tekst';
import { useStan } from '../stan';
import { SzkielkoPreparatu } from '../wzory/Szkielko';
import './Postep.css';

const skad = (t: Talia) => (t.rodzaj === 'tekst' ? t.etykieta : `Ćwiczenie ${t.zajecia}, zdjęcia`);
const tytul = (t: Talia) => (t.rodzaj === 'tekst' ? t.tytul : tytulZajec(t.zajecia));

/** Ile powrotów pokazać naraz: to ma być lista na dziś, a nie wyrzut sumienia. */
const MAKS_POWROTOW = 4;

export function Postep() {
  const { postep, wyzerujPostep } = useStan();
  const { postep: postepFiszek, wyzerujFiszki } = useFiszki();
  const [potwierdz, setPotwierdz] = useState(false);
  const [wyzerowano, setWyzerowano] = useState(false);

  return (
    <div className="postep strona">
      <header className="naglowek-strony">
        <h1 className="tytul-strony">Postęp</h1>
      </header>

      <Teraz postep={postepFiszek} />
      <Powroty postep={postepFiszek} />
      <PostepWFiszkach postep={postepFiszek} />
      <PostepWPreparatach postep={postep} />

      <section className="zerowanie" aria-labelledby="zerowanie-tytul">
        <div className="zerowanie__tekst">
          <h2 id="zerowanie-tytul" className="zerowanie__tytul">
            Zacząć od nowa?
          </h2>
          <p className="drobny" aria-live="polite">
            {wyzerowano
              ? 'Gotowe, postęp jest wyzerowany.'
              : 'Wyzerowanie czyści poziomy opanowania, statystyki rund, historię pomyłek i\u00a0zaznaczenia w\u00a0fiszkach. Postęp jest zapisany tylko w\u00a0tej przeglądarce.'}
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
        Wszystkie preparaty znów schowają się za lustrami, a&nbsp;wszystkie fiszki wrócą do nauki. Tego nie da się cofnąć.
      </Dialog>
    </div>
  );
}

// --- Teraz: talia, na której stanęła nauka ------------------------------------

/** Ile kart przybyło od otwarcia strony. */
function usePrzybylo(): number {
  const { postep, naWejsciu } = useFiszki();
  return useMemo(
    () => TALIE_PO_KOLEI.reduce((s, t) => s + ileUmiem(postep, t.karty) - ileUmiem(naWejsciu, t.karty), 0),
    [postep, naWejsciu],
  );
}

const najdawniejsza = (postep: PostepFiszek): Talia =>
  TALIE_PO_KOLEI.reduce((a, b) => ((ostatniaNauka(postep, b) ?? 0) < (ostatniaNauka(postep, a) ?? 0) ? b : a));

function Teraz({ postep }: { postep: PostepFiszek }) {
  const przybylo = usePrzybylo();
  const t = taliaDoNauki(postep);
  if (!t) return null;

  const { umiem, nie, zostalo, wszystkie } = bilans(postep, t.karty);
  const teraz = poziomTeraz(postep, t);
  const zaczeta = umiem > 0 || nie > 0;
  // Talia do nauki jest cała umiana tylko wtedy, gdy umiane są wszystkie.
  const koniec = zostalo === 0;
  const calosc = KOLOKWIA_Z_TALIAMI.find((k) => k.calosc?.rozdzialy.some((r) => r === t))?.calosc;
  const nazwaPoziomu = teraz?.poziom.tytul && <>: {sierotki(malaPierwsza(teraz.poziom.tytul))}</>;

  return (
    <section className={`teraz${koniec ? ' teraz--koniec' : ''}`} aria-labelledby="teraz-tytul">
      <div className="teraz__tekst">
        {koniec ? (
          <>
            <h2 id="teraz-tytul" className="teraz__haslo">
              Umiesz wszystkie fiszki
            </h2>
            <p>Teraz wystarczy wracać do talii, których dawno nie było na stole.</p>
          </>
        ) : (
          <>
            <h2 id="teraz-tytul" className="teraz__talia">
              {sierotki(naglowekTalii(t))}
            </h2>
            {zaczeta ? (
              <p className="teraz__liczba">
                <span>Umiesz</span> <strong>{umiem}</strong> <span>z&nbsp;{wszystkie} kart</span>
              </p>
            ) : (
              <p className="teraz__liczba">
                <strong>{teraz?.zostalo ?? wszystkie}</strong>{' '}
                <span>
                  {odmiana(teraz?.zostalo ?? wszystkie, 'karta', 'karty', 'kart')} {teraz ? 'na pierwszy poziom' : 'do nauki'}
                </span>
              </p>
            )}
            <PasekPostepu postep={postep} czesci={czesciTalii(t)} className="pasek-postepu--na-stole teraz__pasek" />
            {teraz && (
              <p>
                <strong>
                  Poziom {teraz.nr} z&nbsp;{teraz.ile}
                </strong>
                {nazwaPoziomu}.
                {zaczeta && (
                  <>
                    {' '}
                    {odmiana(teraz.zostalo, 'Została', 'Zostały', 'Zostało')} w&nbsp;nim {kart(teraz.zostalo)}.
                  </>
                )}
                {calosc && zaczeta && (
                  <>
                    {' '}
                    W&nbsp;całym {calosc.etykieta.replace(' ', '\u00a0')} umiesz {ileUmiem(postep, calosc.karty)} z&nbsp;{calosc.karty.length}.
                  </>
                )}
              </p>
            )}
          </>
        )}
        {przybylo > 0 && (
          <p className="teraz__przybylo">
            +{przybylo} {odmiana(przybylo, 'karta', 'karty', 'kart')} od otwarcia strony
          </p>
        )}
        {koniec ? (
          <div className="teraz__akcje">
            <Link to={adresDalej(postep, najdawniejsza(postep))} className="przycisk przycisk--glowny przycisk--duzy">
              Powtórz najdawniejszą
            </Link>
          </div>
        ) : (
          <div className="teraz__akcje">
            <Link to={adresDalej(postep, t)} className="przycisk przycisk--glowny przycisk--duzy">
              {zaczeta ? 'Ucz się dalej' : 'Zacznij naukę'}
            </Link>
            {nie > 0 && t.rodzaj === 'tekst' && (
              <Link to={adresPowtorki(t)} className="przycisk przycisk--drugi przycisk--duzy">
                <IkonaPowtorz rozmiar={18} />
                Powtórz „jeszcze nie”
                <span className="licznik">{nie}</span>
              </Link>
            )}
          </div>
        )}
      </div>
      <div className="teraz__karty">{koniec ? <Wachlarz talia={t} /> : <WierzchTalii talia={t} />}</div>
    </section>
  );
}

// --- Do czego wrócić ----------------------------------------------------------

function Powroty({ postep }: { postep: PostepFiszek }) {
  // Talia z góry ekranu ma tam własny przycisk powtórki.
  const naGorze = taliaDoNauki(postep);
  const lista = doPowrotu(postep, TALIE_PO_KOLEI)
    .filter((p) => p.talia !== naGorze && !(naGorze?.rodzaj === 'tekst' && naGorze.rozdzialy.some((r) => r === p.talia)))
    .slice(0, MAKS_POWROTOW);
  if (lista.length === 0) return null;
  return (
    <section className="postep__sekcja" aria-labelledby="powroty-tytul">
      <h2 id="powroty-tytul" className="sekcja-tytul">
        Do czego wrócić
      </h2>
      <ul className="talie-postepu">
        {lista.map((p) => (
          <li key={p.talia.id}>
            <Powrot postep={postep} {...p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Powrot({ postep, talia, powod, nie, dni, tematy }: DoPowrotu & { postep: PostepFiszek }) {
  return (
    <Wiersz
      talia={talia}
      do={powod === 'nie' ? adresPowtorki(talia) : adresDalej(postep, talia)}
      // Ćwiczenia i rozdziały nazywają się podobnie, a tu leżą obok siebie.
      dopisek={talia.rodzaj === 'zdjecia' ? ', zdjęcia' : ''}
    >
      {powod === 'nie' ? (
        <>
          <span className="stan-kart__nie">
            {kart(nie)} „jeszcze nie”
          </span>
          {tematy.length > 0 && <span className="wiersz__drobny">{sierotki(tematy.join(', '))}</span>}
        </>
      ) : (
        <span className="wiersz__drobny">{malaPierwsza(stanNauki(postep, talia))}</span>
      )}
      {dni !== undefined && <span className="wiersz__drobny">ostatnio {opisDni(dni)}</span>}
    </Wiersz>
  );
}

/** Mała talia, tytuł i to, co o niej wiadomo. Cały wiersz prowadzi prosto do nauki. */
function Wiersz({ talia, do: cel, dopisek = '', children }: { talia: Talia; do: string; dopisek?: string; children: ReactNode }) {
  return (
    <Link to={cel} className="wiersz" data-kreci>
      <WierzchTalii talia={talia} />
      <span className="wiersz__tekst">
        <span className="wiersz__tytul">
          <span className="ukryte">{skad(talia)}: </span>
          {sierotki(tytul(talia) + dopisek)}
        </span>
        {children}
      </span>
      <IkonaDalej className="wiersz__dalej" />
    </Link>
  );
}

// --- Fiszki -------------------------------------------------------------------

function StanTalii({ postep, talia }: { postep: PostepFiszek; talia: Talia }) {
  const teraz = poziomTeraz(postep, talia);
  const kiedy = ostatniaNauka(postep, talia);
  return (
    <Wiersz talia={talia} do={adresDalej(postep, talia)}>
      <StanKart postep={postep} karty={talia.karty} czesci={czesciTalii(talia)} />
      {kiedy !== undefined && (
        <span className="wiersz__drobny">
          {teraz && (
            <>
              poziom {teraz.nr} z&nbsp;{teraz.ile},{' '}
            </>
          )}
          {opisDni(ileDniTemu(kiedy))}
        </span>
      )}
    </Wiersz>
  );
}

function ListaTalii({ postep, talie }: { postep: PostepFiszek; talie: readonly Talia[] }) {
  return (
    <ul className="talie-postepu">
      {talie.map((t) => (
        <li key={t.id}>
          <StanTalii postep={postep} talia={t} />
        </li>
      ))}
    </ul>
  );
}

function Kolokwium({ postep, dane }: { postep: PostepFiszek; dane: KolokwiumZTaliami }) {
  const { kolokwium, rozdzialy, calosc } = dane;
  const { umiem, nie, zostalo, wszystkie } = bilans(postep, rozdzialy.flatMap((r) => r.karty));
  return (
    <li className="kol-postep" style={{ '--ile': Math.max(1, rozdzialy.length) } as CSSProperties}>
      <div className="kol-postep__glowa">
        <h3 className="kol-postep__nazwa">{sierotki(kolokwium.nazwa)}</h3>
        <p className="kol-postep__ile">
          {wszystkie === 0 ? (
            'brak fiszek'
          ) : zostalo === 0 ? (
            <strong className="kol-postep__gotowe">całe umiane</strong>
          ) : umiem === 0 && nie === 0 ? (
            kart(wszystkie)
          ) : (
            <>
              <span className="ukryte">umiesz </span>
              <strong>{umiem}</strong> z&nbsp;{wszystkie}
            </>
          )}
        </p>
        {calosc && zostalo > 0 && (
          <Link to={adresDalej(postep, calosc)} className="kol-postep__calosc">
            Ucz się całego<span className="ukryte">: {kolokwium.nazwa}</span>
          </Link>
        )}
      </div>
      {rozdzialy.length > 0 && <ListaTalii postep={postep} talie={rozdzialy} />}
    </li>
  );
}

/** Zaczęte talie na wierzchu, reszta zwinięta, żeby nie straszyła długością. */
function GrupaTalii({ postep, nazwa, talie, ile }: { postep: PostepFiszek; nazwa: string; talie: Talia[]; ile: (n: number) => string }) {
  const zaczete = talie.filter((t) => czyZaczeta(postep, t.karty));
  const nowe = talie.filter((t) => !czyZaczeta(postep, t.karty));
  if (talie.length === 0) return null;
  return (
    <div className="grupa-talii">
      <h3 className="kol-postep__nazwa">{nazwa}</h3>
      {zaczete.length > 0 && <ListaTalii postep={postep} talie={zaczete} />}
      {nowe.length > 0 && (
        <Zwijane tytul={<>Jeszcze niezaczęte: {ile(nowe.length)}</>}>
          <ListaTalii postep={postep} talie={nowe} />
        </Zwijane>
      )}
    </div>
  );
}

/** Rozwijana część; treść (i jej zdjęcia) powstaje dopiero po otwarciu. */
function Zwijane({ tytul, children }: { tytul: ReactNode; children: ReactNode }) {
  const [otwarte, setOtwarte] = useState(false);
  return (
    <details className="zwijane" onToggle={(e) => setOtwarte(e.currentTarget.open)}>
      <summary className="zwijane__tytul">
        <IkonaDalej className="zwijane__strzalka" />
        <span>{tytul}</span>
      </summary>
      {otwarte && <div className="zwijane__tresc">{children}</div>}
    </details>
  );
}

function PostepWFiszkach({ postep }: { postep: PostepFiszek }) {
  const razem = TALIE_PO_KOLEI.reduce((s, t) => s + ileUmiem(postep, t.karty), 0);
  return (
    <section className="postep__sekcja" aria-labelledby="fiszki-tytul">
      <div className="postep__glowa">
        <h2 id="fiszki-tytul" className="sekcja-tytul">
          Fiszki do kolokwiów
        </h2>
        <ul className="legenda">
          <li>
            <span className="legenda__probka legenda__probka--umiem" aria-hidden="true" />
            umiem
          </li>
          <li>
            <span className="legenda__probka legenda__probka--nie" aria-hidden="true" />
            jeszcze nie
          </li>
          <li>
            <span className="legenda__probka legenda__probka--poziomy" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            jedna część paska to jeden poziom
          </li>
        </ul>
      </div>
      <ol className="kolokwia-postep">
        {KOLOKWIA_Z_TALIAMI.map((k) => (
          <Kolokwium key={k.kolokwium.id} postep={postep} dane={k} />
        ))}
      </ol>
      <GrupaTalii
        postep={postep}
        nazwa="Pozostałe rozdziały"
        talie={POZOSTALE_ROZDZIALY}
        ile={(n) => `${n} ${odmiana(n, 'rozdział', 'rozdziały', 'rozdziałów')}`}
      />
      <GrupaTalii
        postep={postep}
        nazwa="Fiszki ze zdjęciami"
        talie={TALIE_ZDJEC}
        ile={(n) => `${n} ${odmiana(n, 'ćwiczenie', 'ćwiczenia', 'ćwiczeń')}`}
      />
      {razem > 0 && (
        <p className="drobny">
          Ze wszystkich talii razem umiesz już {kart(razem)}.
        </p>
      )}
    </section>
  );
}

// --- Rozpoznawanie preparatów --------------------------------------------------

/** Ćwiczenie, z którego był ostatnio pytany preparat; na początku pierwsze. */
function ostatnieCwiczenie(postep: PostepGry): number {
  let najnowszy: Preparat | undefined;
  for (const p of PREPARATY) {
    const czas = stanPreparatu(postep, p.id).ostatniaProba ?? 0;
    if (czas > (najnowszy ? (stanPreparatu(postep, najnowszy.id).ostatniaProba ?? 0) : 0)) najnowszy = p;
  }
  return najnowszy?.zajecia ?? ZAJECIA[0].nr;
}

function PostepWPreparatach({ postep }: { postep: PostepGry }) {
  const { rozpocznijRunde } = useStan();
  const navigate = useNavigate();
  const st = statystyki(postep, PREPARATY);
  const mylone = najczesciejMylone(postep, PREPARATY, 4);
  const bledy = idZBledem(postep, PREPARATY);
  const nieznane = (prep: readonly Preparat[]) => prep.filter((p) => stanPreparatu(postep, p.id).poziom < 3).map((p) => p.id);
  const zostalo = nieznane(PREPARATY);
  const [otwarte, setOtwarte] = useState<number | null>(() => ostatnieCwiczenie(postep));

  const graj = (ids: string[], dlugosc?: DlugoscRundy) => {
    rozpocznijRunde(ids, dlugosc ? { dlugosc } : undefined);
    navigate('/gra');
  };

  return (
    <>
      <section className="postep__sekcja" aria-labelledby="preparaty-tytul">
        <div className="postep__glowa">
          <h2 id="preparaty-tytul" className="sekcja-tytul">
            Rozpoznawanie preparatów
          </h2>
          <p className="wstep">
            {st.proby === 0 ? (
              <>
                Jeden sześciokąt to jeden preparat. Wypełnia się po trzech dobrych odpowiedziach, a&nbsp;wtedy zamiast wzoru widać
                prawdziwe zdjęcie.
              </>
            ) : (
              <>
                Pewnie rozpoznajesz <strong>{st.opanowane}</strong> z&nbsp;{st.wszystkie} preparatów
                {st.wNauce > 0 && (
                  <>
                    , a&nbsp;{st.wNauce} {odmiana(st.wNauce, 'jest', 'są', 'jest')} w&nbsp;nauce
                  </>
                )}
                . Dobre odpowiedzi: {procent(st.skutecznosc)}. Pomyłka cofa preparat do początku nauki.
              </>
            )}
          </p>
          <div className="preparaty__akcje">
            <button
              type="button"
              className="przycisk przycisk--glowny"
              onClick={() => graj(zostalo.length > 0 ? zostalo : PREPARATY.map((p) => p.id))}
            >
              {st.proby === 0 ? 'Zacznij rundę' : zostalo.length > 0 ? 'Ćwicz te, które zostały' : 'Zagraj jeszcze raz'}
            </button>
            {bledy.length > 0 && (
              <button type="button" className="przycisk przycisk--drugi" onClick={() => graj(bledy, 'wszystkie')}>
                <IkonaPowtorz rozmiar={18} />
                Powtórz błędy
                <span className="licznik">{bledy.length}</span>
              </button>
            )}
          </div>
        </div>
        <ol className="cwiczenia-postep">
          {ZAJECIA.map((z) => {
            const prep = preparatyZajec(z.nr);
            const doNauki = nieznane(prep);
            const jest = otwarte === z.nr;
            return (
              <li key={z.nr} className="cw-postep">
                <h3 className="cw-postep__glowa">
                  <button
                    type="button"
                    className="cw-postep__przycisk"
                    aria-expanded={jest}
                    onClick={() => setOtwarte(jest ? null : z.nr)}
                  >
                    <IkonaDalej className="zwijane__strzalka" />
                    <span className="cw-postep__tytul">
                      <span className="ukryte">Ćwiczenie </span>
                      {z.nr} {sierotki(z.tytul)}
                    </span>
                    <span className="komorki" aria-hidden="true">
                      {prep.map((p) => {
                        const s = stanPreparatu(postep, p.id);
                        return (
                          <span
                            key={p.id}
                            className={`komorka${s.ostatniBlad ? ' komorka--blad' : ''}`}
                            style={{ '--pelna': `${Math.round((s.poziom / 3) * 100)}%` } as CSSProperties}
                          />
                        );
                      })}
                    </span>
                    <span className="cw-postep__ile">
                      {prep.length - doNauki.length} z&nbsp;{prep.length}
                    </span>
                  </button>
                </h3>
                {jest && (
                  <div className="cw-postep__tresc">
                    <ul className="szkielka__lista">
                      {prep.map((p) => (
                        <li key={p.id}>
                          <LinkPreparatu prep={p} postep={postep} />
                        </li>
                      ))}
                    </ul>
                    {doNauki.length > 0 && (
                      <button type="button" className="przycisk przycisk--drugi" onClick={() => graj(doNauki, 'wszystkie')}>
                        Ćwicz tylko to
                      </button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {mylone.length > 0 && (
        <section className="postep__sekcja" aria-labelledby="mylone-tytul">
          <h2 id="mylone-tytul" className="sekcja-tytul">
            Najczęściej mylone
          </h2>
          <ol className="mylone">
            {mylone.map((m) => (
              <li key={m.preparat.id}>
                <Link to={`/atlas/${m.preparat.id}`} className="mylony">
                  <span className="mylony__miniatura">
                    <ZdjeciePreparatu src={adresObrazu(m.preparat.obrazy[0])} alt="" loading="lazy" dopieroNaEkranie maly />
                  </span>
                  <span className="mylony__tresc">
                    <span className="mylony__nazwa">{sierotki(m.preparat.nazwa)}</span>
                    {m.zCzym.length > 0 && (
                      <span className="mylony__z">
                        mylony z:{' '}
                        {sierotki(
                          m.zCzym
                            .slice(0, 2)
                            .map((p) => malaPierwsza(p.nazwa))
                            .join(', '),
                        )}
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
        </section>
      )}
    </>
  );
}

function LinkPreparatu({ prep, postep }: { prep: Preparat; postep: PostepGry }) {
  const s = stanPreparatu(postep, prep.id);
  return (
    <Link to={`/atlas/${prep.id}`} className="szkielka__link" data-kreci>
      <SzkielkoPreparatu prep={prep} poziom={s.poziom} dopieroNaEkranie />
      <span className="szkielka__nazwa" style={{ '--slowo': najdluzszeSlowo(prep.nazwa, /[\s-]+/) } as CSSProperties}>
        {wWaskiejKolumnie(prep.nazwa)}
      </span>
      <span className="ukryte">, {OPIS_POZIOMU[kategoria(s.poziom)].toLocaleLowerCase('pl')}</span>
      {s.ostatniBlad && <span className="szkielka__blad">ostatnio pomyłka</span>}
    </Link>
  );
}
