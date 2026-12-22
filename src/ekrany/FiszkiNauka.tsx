import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type Ref } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { preparat as znajdz, tytulZajec } from '../dane/indeks';
import { tekstHtml } from '../fiszki/html';
import { kart, pelnaNazwaTalii, zdjecieKarty } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, kolejkaNauki } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import {
  adresNauki,
  idsKart,
  kartyWyboru,
  poziomTalii,
  talia as znajdzTalie,
  TALIE_ZDJEC,
  type Karta,
  type Talia,
  type TaliaTekstu,
  type WyborKart,
} from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { Fiszka } from '../komponenty/Fiszka';
import { IkonaPowtorz, IkonaPtaszek, IkonaWstecz, IkonaZamknij } from '../komponenty/Ikony';
import { krawedzie, Rewers, Wachlarz } from '../komponenty/Karty';
import { TekstWiersza } from '../komponenty/TekstKarty';
import { sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { przetasuj } from '../logika/losowanie';
import { odmiana } from '../logika/tekst';
import { barwaTalii, wzorKarty } from '../wzory/katalog';
import { Wzor } from '../wzory/Wzor';
import './FiszkiNauka.css';

/** Co jest w sesji: cała talia zdjęć albo wybór z talii z pytaniami. */
type Zakres = {
  karty: Karta[];
  /** Tytuł w pasku: „Rozdz. 12: krew · Poziom 2”. */
  tytul: string;
  /** Dokąd wraca „←” i link po sesji. */
  powrot: { do: string; tekst: string };
  /** Tylko karty „jeszcze nie”. */
  powtorka: boolean;
  /** Talie zdjęć tasujemy; pytania idą w kolejności rozdziału (podsumowanie zdanie po zdaniu, „wymień”, potem elementy). */
  tasuj: boolean;
  /** Następny krok po sesji (następny poziom albo następna talia zdjęć). */
  dalej?: { do: string; tekst: string; ukryte?: string };
};

function zakresZdjec(t: Talia): Zakres {
  const i = TALIE_ZDJEC.findIndex((x) => x.id === t.id);
  const nastepna = TALIE_ZDJEC.slice(i + 1).find((x) => x.karty.length > 0);
  return {
    karty: t.karty,
    tytul: pelnaNazwaTalii(t),
    powrot: { do: '/fiszki', tekst: 'Fiszki' },
    powtorka: false,
    tasuj: true,
    dalej:
      nastepna && nastepna.rodzaj === 'zdjecia'
        ? {
            do: `/fiszki/${nastepna.id}`,
            tekst: `Następna talia: ćwiczenie ${nastepna.zajecia}`,
            ukryte: `, ${tytulZajec(nastepna.zajecia)}`,
          }
        : undefined,
  };
}

function zakresTekstu(t: TaliaTekstu, wybor: WyborKart, powtorka: boolean): Zakres {
  const poziom = poziomTalii(t, wybor.poziom);
  const czesci = [pelnaNazwaTalii(t), poziom ? poziom.nazwa : 'cały rozdział'];
  if (wybor.kliniczne) czesci.push('kliniczne');
  if (powtorka) czesci.push('powtórka');
  const i = poziom ? t.poziomy.indexOf(poziom) : -1;
  const nastepny =
    i >= 0 ? t.poziomy.slice(i + 1).find((p) => kartyWyboru(t, { ...wybor, poziom: p.kod }).length > 0) : undefined;
  return {
    karty: kartyWyboru(t, wybor),
    tytul: czesci.join(' · '),
    powrot: { do: `/fiszki/${t.id}`, tekst: 'Rozdział' },
    powtorka,
    tasuj: false,
    dalej: nastepny
      ? { do: adresNauki(t, { ...wybor, poziom: nastepny.kod }), tekst: `Dalej: ${nastepny.nazwa.toLocaleLowerCase('pl')}` }
      : undefined,
  };
}

/** /fiszki/:id — nauka z talii zdjęć; /fiszki/:id/nauka?poziom=…&kliniczne=1&tryb=powtorka — z talii z pytaniami. */
export function FiszkiNauka() {
  const { id = '' } = useParams();
  const [q] = useSearchParams();
  const t = znajdzTalie(id);
  if (!t) return <BrakTalii />;
  if (t.rodzaj === 'zdjecia') return <Nauka key={t.id} talia={t} zakres={zakresZdjec(t)} />;
  const kod = q.get('poziom');
  const wybor: WyborKart = {
    poziom: kod !== null && poziomTalii(t, Number(kod)) ? Number(kod) : undefined,
    kliniczne: q.get('kliniczne') === '1',
  };
  const powtorka = q.get('tryb') === 'powtorka';
  return <Nauka key={`${t.id}|${q.toString()}`} talia={t} zakres={zakresTekstu(t, wybor, powtorka)} />;
}

function BrakTalii() {
  return (
    <div className="strona nauka-brak">
      <Link to="/fiszki" className="link nauka-brak__wstecz">
        <IkonaWstecz rozmiar={18} /> Wszystkie talie
      </Link>
      <h1 className="tytul-strony">Nie ma takiej talii</h1>
      <p className="wstep">Może zmieniła nazwę albo adres jest niepełny.</p>
    </div>
  );
}

type Sesja = {
  nr: number;
  /** Id kart w kolejności tej sesji. */
  kolejka: string[];
  /** Wynik każdej oznaczonej karty: true = umiem. */
  wyniki: Record<string, boolean>;
};

function nowaSesja(kolejka: string[], tasuj: boolean): Sesja {
  return { nr: 0, kolejka: tasuj ? przetasuj(kolejka) : kolejka, wyniki: {} };
}

/** Powyżej tylu kart pasek sesji jest ciągły, a nie z osobnych kresek. */
const MAKS_KRESEK = 40;

function czyMniejRuchu(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Ustawia karcie cel lotu: stos po właściwej stronie, a gdy go nie widać (telefon) — brzeg ekranu. */
function wycelujLot(karta: HTMLElement | null, stos: HTMLElement | null, wPrawo: boolean) {
  if (!karta) return;
  const k = karta.getBoundingClientRect();
  const s = stos?.getBoundingClientRect();
  const widac = s && s.width > 0;
  const dx = widac ? s.left + s.width / 2 - (k.left + k.width / 2) : (wPrawo ? 1 : -1) * window.innerWidth * 0.9;
  const dy = widac ? s.top + s.height / 2 - (k.top + k.height / 2) : -40;
  karta.style.setProperty('--lot-x', `${dx}px`);
  karta.style.setProperty('--lot-y', `${dy}px`);
  karta.style.setProperty('--lot-skala', String(widac ? s.width / k.width : 0.9));
}

/** Odpowiedź z tyłu karty, do odczytania przez czytnik ekranu po odwróceniu. */
function tekstOdpowiedzi(k: Karta): string {
  if (k.rodzaj === 'tekst') return tekstHtml(k.tyl);
  const p = znajdz(k.preparatId);
  if (!p) return '';
  return p.narzad && p.narzad.toLocaleLowerCase('pl') !== p.nazwa.toLocaleLowerCase('pl')
    ? `${p.nazwa}. Narząd: ${p.narzad}.`
    : `${p.nazwa}.`;
}

function Nauka({ talia, zakres }: { talia: Talia; zakres: Zakres }) {
  const { postep, oznacz, zacznijTalieOdNowa } = useFiszki();
  const ids = useMemo(() => idsKart(zakres), [zakres]);
  const poId = useMemo(() => new Map(zakres.karty.map((k) => [k.id, k])), [zakres]);
  const [sesja, setSesja] = useState<Sesja>(() =>
    nowaSesja(zakres.powtorka ? kartyDoPowtorki(postep, talia.id, ids) : kolejkaNauki(postep, talia.id, ids), zakres.tasuj),
  );
  const [odwrocona, setOdwrocona] = useState(false);
  const [wyjscie, setWyjscie] = useState<'umiem' | 'nie' | null>(null);
  const [reset, setReset] = useState(false);
  const zegar = useRef<number | undefined>(undefined);
  const kartaRef = useRef<HTMLDivElement>(null);
  const koniecRef = useRef<HTMLHeadingElement>(null);
  const stosNie = useRef<HTMLDivElement>(null);
  const stosUmiem = useRef<HTMLDivElement>(null);

  const karta = poId.get(sesja.kolejka[sesja.nr] ?? '');
  const pusto = sesja.kolejka.length === 0;
  const koniec = !pusto && sesja.nr >= sesja.kolejka.length;
  const umiemWTalii = ileUmiem(postep, talia.id, ids);

  useEffect(() => () => window.clearTimeout(zegar.current), []);

  const odwroc = useCallback(() => {
    if (!karta || wyjscie) return;
    setOdwrocona((o) => !o);
  }, [karta, wyjscie]);

  const zaznacz = useCallback(
    (umiem: boolean) => {
      if (!karta || !odwrocona || wyjscie) return;
      oznacz(talia.id, karta.id, umiem);
      const dalej = () => {
        setSesja((s) => ({ ...s, nr: s.nr + 1, wyniki: { ...s.wyniki, [karta.id]: umiem } }));
        setOdwrocona(false);
        setWyjscie(null);
      };
      if (czyMniejRuchu()) {
        dalej();
      } else {
        wycelujLot(kartaRef.current, (umiem ? stosUmiem : stosNie).current, umiem);
        setWyjscie(umiem ? 'umiem' : 'nie');
        zegar.current = window.setTimeout(dalej, 330);
      }
    },
    [karta, odwrocona, wyjscie, oznacz, talia.id],
  );

  // Fokus nie może zniknąć razem z przyciskiem albo kartą, które właśnie zniknęły.
  // Trafia na samą kartę, a nie na „Umiem”: druga spacja ma odwrócić kartę z powrotem,
  // a nie przypadkiem zaznaczyć odpowiedź. Przy wejściu na stronę fokusu nie ruszamy
  // (spacja i tak działa, bo nasłuch jest na całym oknie).
  const poprzedniStan = useRef<string | null>(null);
  useEffect(() => {
    const stan = `${odwrocona}|${sesja.nr}|${koniec}`;
    const zmiana = poprzedniStan.current !== null && poprzedniStan.current !== stan;
    poprzedniStan.current = stan;
    if (!zmiana) return;
    const zgubiony = document.activeElement === document.body || document.activeElement === null;
    if (!zgubiony) return;
    if (koniec) koniecRef.current?.focus({ preventScroll: true });
    else kartaRef.current?.focus({ preventScroll: true });
  }, [odwrocona, sesja.nr, koniec]);

  useEffect(() => {
    const klawisz = (e: KeyboardEvent) => {
      if (reset || e.altKey || e.ctrlKey || e.metaKey) return;
      const cel = e.target as HTMLElement;
      if (cel.closest('input, textarea, select, dialog')) return;
      const naPrzycisku = cel.closest('button, a') !== null;
      if ((e.key === ' ' || e.key === 'Enter') && !naPrzycisku) {
        if (!karta) return;
        e.preventDefault();
        odwroc();
        return;
      }
      if (!odwrocona) return;
      if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault();
        zaznacz(false);
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault();
        zaznacz(true);
      }
    };
    window.addEventListener('keydown', klawisz);
    return () => window.removeEventListener('keydown', klawisz);
  }, [reset, karta, odwrocona, odwroc, zaznacz]);

  const zacznij = (kolejka: string[]) => {
    window.clearTimeout(zegar.current);
    setSesja(nowaSesja(kolejka, zakres.tasuj));
    setOdwrocona(false);
    setWyjscie(null);
    window.scrollTo(0, 0);
  };

  const tytul = zakres.tytul;
  const wSesji = sesja.kolejka.length;
  const tekstowa = talia.rodzaj === 'tekst';
  const oznaczone = sesja.kolejka.slice(0, sesja.nr);
  const naStosie = (umiem: boolean) => oznaczone.filter((kid) => sesja.wyniki[kid] === umiem);

  return (
    <div className="nauka" style={{ '--barwa': barwaTalii(talia) } as CSSProperties}>
      <header className="nauka-pasek">
        <div className="nauka-pasek__wnetrze">
          <Link to={zakres.powrot.do} className="nauka-pasek__wstecz">
            <IkonaWstecz rozmiar={20} />
            <span>
              {zakres.powrot.tekst}
              <span className="ukryte">{tekstowa ? ', lista poziomów' : ', wszystkie talie'}</span>
            </span>
          </Link>
          <p className="nauka-pasek__tytul">{sierotki(tytul)}</p>
          {!pusto && !koniec && (
            <p className="nauka-pasek__licznik">
              <span className="nauka-pasek__karta">Karta </span>
              <span className="liczby">{sesja.nr + 1}</span> z&nbsp;<span className="liczby">{wSesji}</span>
            </p>
          )}
          {/* Talię z pytaniami zeruje się w widoku rozdziału — tu łatwo byłoby wyzerować cały rozdział z poziomu. */}
          {!tekstowa && talia.karty.length > 0 && (
            <button type="button" className="link-przycisk nauka-pasek__reset" onClick={() => setReset(true)}>
              Zacznij od nowa
            </button>
          )}
        </div>
      </header>

      {pusto ? (
        <div className="strona">
          <div className="pusto">
            <h1 className="pusto__tytul">
              {zakres.powtorka
                ? 'Nie ma kart do powtórki.'
                : zakres.karty.length === 0
                  ? 'Tu nie ma jeszcze kart.'
                  : 'Tu pojawią się fiszki z\u00a0tej talii.'}
            </h1>
            <p className="pusto__opis">
              {zakres.powtorka
                ? 'Żadnej karty z\u00a0tego wyboru nie oznaczono ostatnio jako „jeszcze nie”.'
                : 'W\u00a0tym wyborze nie ma kart. Zmień poziom albo wyłącz „Tylko kliniczne”.'}
            </p>
            <Link to={zakres.powrot.do} className="link">
              {tekstowa ? 'Wróć do rozdziału' : 'Wróć do wszystkich talii'}
            </Link>
          </div>
        </div>
      ) : koniec ? (
        <KoniecSesji
          talia={talia}
          zakres={zakres}
          sesja={sesja}
          poId={poId}
          ileKart={ids.length}
          umiemWTalii={umiemWTalii}
          tytulRef={koniecRef}
          onPowtorz={(kolejka) => zacznij(kolejka)}
          onCalosc={() => zacznij(ids)}
        />
      ) : (
        karta && (
          <div className="nauka__stol">
            <h1 className="ukryte">{tytul}</h1>
            <div className="nauka__postep">
              {wSesji > MAKS_KRESEK ? (
                <PasekCiagly sesja={sesja} />
              ) : (
                <ol className="kreski" aria-label="Karty w tej sesji">
                  {sesja.kolejka.map((kid, i) => {
                    const w = sesja.wyniki[kid];
                    const stan = w === undefined ? (i === sesja.nr ? 'teraz' : 'czeka') : w ? 'dobrze' : 'zle';
                    const opis = w === undefined ? (i === sesja.nr ? 'bieżąca' : 'przed tobą') : w ? 'umiem' : 'jeszcze nie';
                    return (
                      <li key={kid} className={`kreski__kreska kreski__kreska--${stan}`}>
                        <span className="ukryte">
                          Karta {i + 1}: {opis}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            <Kupka ref={stosNie} strona="nie" talia={talia} karty={naStosie(false)} />
            <Kupka ref={stosUmiem} strona="umiem" talia={talia} karty={naStosie(true)} />

            <div className="nauka__miejsce">
              {/* Reszta talii pod kartą: im mniej kart zostało, tym cieńsza. */}
              <div className="nauka__talia" style={krawedzie(Math.min(8, wSesji - sesja.nr - 1))} aria-hidden="true" />
              {/* Sama karta jest przełącznikiem: klik, dotyk, spacja albo Enter ją odwracają
                  (klawisze obsługuje nasłuch na całym oknie). Nazwą jest widoczna strona karty. */}
              <div
                ref={kartaRef}
                className={`nauka__karta${wyjscie ? ' nauka__karta--leci' : ''}`}
                key={karta.id}
                role="button"
                tabIndex={0}
                aria-pressed={odwrocona}
                aria-describedby="nauka-jak"
              >
                <Fiszka karta={karta} talia={talia} odwrocona={odwrocona} onOdwroc={odwroc} wyjscie={wyjscie} />
              </div>
            </div>
            <p id="nauka-jak" className="ukryte">
              Odwraca kartę.
            </p>
            <p className="ukryte" aria-live="polite">
              {odwrocona ? tekstOdpowiedzi(karta) : ''}
            </p>

            <div className="nauka__akcje">
              {/* Klucze są potrzebne: bez nich React użyłby tego samego przycisku DOM
                  dla „Pokaż odpowiedź” i „Jeszcze nie”, a fokus przeszedłby na ten drugi. */}
              {!odwrocona ? (
                <button
                  key="pokaz"
                  type="button"
                  className="przycisk przycisk--glowny przycisk--duzy nauka__pokaz"
                  onClick={odwroc}
                >
                  Pokaż odpowiedź
                  <kbd className="klawisz">Spacja</kbd>
                </button>
              ) : (
                [
                  <button
                    key="nie"
                    type="button"
                    className="przycisk przycisk--duzy nauka__nie"
                    onClick={() => zaznacz(false)}
                  >
                    <IkonaZamknij rozmiar={18} strokeWidth={2.4} />
                    Jeszcze nie
                    <kbd className="klawisz">1</kbd>
                  </button>,
                  <button
                    key="umiem"
                    type="button"
                    className="przycisk przycisk--duzy nauka__umiem"
                    onClick={() => zaznacz(true)}
                  >
                    <IkonaPtaszek rozmiar={20} strokeWidth={2.4} />
                    Umiem
                    <kbd className="klawisz">2</kbd>
                  </button>,
                ]
              )}
            </div>
            <p className="nauka__stan">
              {tekstowa ? 'W tym wyborze' : 'W tej talii'} umiesz <span className="liczby">{umiemWTalii}</span> z&nbsp;
              <span className="liczby">{ids.length}</span> {odmiana(ids.length, 'karty', 'kart', 'kart')}.
              <span className="nauka__klawisze">
                {' '}
                Spacja odwraca kartę, a&nbsp;klawisze 1 i&nbsp;2 (albo strzałki) zaznaczają odpowiedź.
              </span>
            </p>
          </div>
        )
      )}

      <Dialog
        otwarty={reset}
        tytul="Zacząć talię od nowa?"
        potwierdz="Tak, od nowa"
        onPotwierdz={() => {
          zacznijTalieOdNowa(talia.id);
          setReset(false);
          zacznij(ids);
        }}
        onZamknij={() => setReset(false)}
      >
        Wszystkie karty z&nbsp;tej talii wrócą do nauki. Inne talie i&nbsp;postęp w&nbsp;rozpoznawaniu zostają bez zmian.
      </Dialog>
    </div>
  );
}

type KupkaProps = { ref: Ref<HTMLDivElement>; strona: 'nie' | 'umiem'; talia: Talia; karty: string[] };

/** Stos odłożonych kart: na wierzchu rewers ostatniej, obok ich liczba. Ozdoba — to samo mówi pasek. */
function Kupka({ ref, strona, talia, karty }: KupkaProps) {
  const ostatnia = karty[karty.length - 1];
  return (
    <div className={`kupka kupka--${strona}`} aria-hidden="true">
      <div ref={ref} className="kupka__karty">
        {ostatnia && (
          <Rewers
            key={ostatnia}
            wzor={wzorKarty(talia, ostatnia)}
            kart={Math.min(192, karty.length * 24)}
            barwa={barwaTalii(talia)}
            okres={150}
          />
        )}
      </div>
      <p className="kupka__podpis">
        {strona === 'umiem' ? 'Umiem' : 'Jeszcze nie'} <span className="liczby">{karty.length}</span>
      </p>
    </div>
  );
}

/** Pasek długiej sesji: zielone „umiem”, eozynowe „jeszcze nie”, reszta pusta. */
function PasekCiagly({ sesja }: { sesja: Sesja }) {
  const n = sesja.kolejka.length;
  const wyniki = Object.values(sesja.wyniki);
  const dobrze = wyniki.filter(Boolean).length;
  const zle = wyniki.length - dobrze;
  return (
    <div
      className="pasek-sesji"
      role="img"
      aria-label={`Za tobą ${wyniki.length} z ${n} kart: umiem ${dobrze}, jeszcze nie ${zle}`}
    >
      <span className="pasek-sesji__dobrze" style={{ width: `${(dobrze / n) * 100}%` }} />
      <span className="pasek-sesji__zle" style={{ width: `${(zle / n) * 100}%` }} />
      <span className="pasek-sesji__teraz" />
    </div>
  );
}

type KoniecProps = {
  talia: Talia;
  zakres: Zakres;
  sesja: Sesja;
  poId: Map<string, Karta>;
  ileKart: number;
  umiemWTalii: number;
  tytulRef: Ref<HTMLHeadingElement>;
  onPowtorz: (kolejka: string[]) => void;
  onCalosc: () => void;
};

function KoniecSesji({ talia, zakres, sesja, poId, ileKart, umiemWTalii, tytulRef, onPowtorz, onCalosc }: KoniecProps) {
  const umiem = sesja.kolejka.filter((id) => sesja.wyniki[id]);
  const nie = sesja.kolejka.filter((id) => sesja.wyniki[id] === false);
  const wszystkie = umiemWTalii === ileKart;
  const tekstowa = zakres.karty[0]?.rodzaj === 'tekst';

  return (
    <div className="strona koniec-sesji">
      <div className={`koniec-sesji__gora${tekstowa ? ' koniec-sesji__gora--wachlarz' : ''}`}>
        <div className="koniec-sesji__tekst">
          <header className="koniec-sesji__glowa">
            <h1 ref={tytulRef} tabIndex={-1} className="tytul-strony koniec-sesji__tytul">
              {wszystkie ? (tekstowa ? 'Wszystko umiane.' : 'Cała talia umiana.') : 'Koniec sesji.'}
            </h1>
            <p className="koniec-sesji__wynik">
              Umiem: <span className="liczby">{umiem.length}</span>, jeszcze nie:{' '}
              <span className="liczby">{nie.length}</span>. {tekstowa ? 'W\u00a0tym wyborze' : 'W\u00a0całej talii'} umiesz{' '}
              <span className="liczby">{umiemWTalii}</span> z&nbsp;
              {kart(ileKart)}.
            </p>
          </header>
          <div className="koniec-sesji__przyciski">
            {nie.length > 0 ? (
              <button type="button" className="przycisk przycisk--glowny przycisk--duzy" onClick={() => onPowtorz(nie)}>
                <IkonaPowtorz rozmiar={18} />
                Powtórz „jeszcze nie”
                <span className="licznik">{nie.length}</span>
              </button>
            ) : (
              <button type="button" className="przycisk przycisk--glowny przycisk--duzy" onClick={onCalosc}>
                <IkonaPowtorz rozmiar={18} />
                {tekstowa ? 'Przejrzyj wszystko jeszcze raz' : 'Przejrzyj całą talię jeszcze raz'}
              </button>
            )}
            {zakres.dalej && (
              <Link to={zakres.dalej.do} className="przycisk przycisk--drugi przycisk--duzy">
                {zakres.dalej.tekst}
                {zakres.dalej.ukryte && <span className="ukryte">{zakres.dalej.ukryte}</span>}
              </Link>
            )}
            <Link to={zakres.powrot.do} className="link">
              {tekstowa ? 'Wróć do rozdziału' : 'Wszystkie talie'}
            </Link>
          </div>
        </div>
        {tekstowa && <Wachlarz talia={talia} karty={umiem.length >= 3 ? umiem : sesja.kolejka} />}
      </div>

      {tekstowa ? (
        nie.length > 0 && (
          <section className="do-powtorki" aria-labelledby="do-powtorki-tytul">
            <h2 id="do-powtorki-tytul" className="podtytul">
              Jeszcze nie umiesz
            </h2>
            <ol className="do-powtorki__lista">
              {nie.map((kid) => {
                const k = poId.get(kid);
                return k?.rodzaj === 'tekst' ? (
                  <li key={kid}>
                    <TekstWiersza html={k.przod} />
                  </li>
                ) : null;
              })}
            </ol>
          </section>
        )
      ) : (
        <>
          <ol className="koniec-sesji__klatki" aria-label="Karty z tej sesji">
            {sesja.kolejka.map((kid) => {
              const k = poId.get(kid);
              if (!k || k.rodzaj !== 'zdjecie') return null;
              const src = zdjecieKarty(k);
              const wiem = sesja.wyniki[kid] === true;
              return (
                <li key={kid} className={`klatka-fiszki klatka-fiszki--${wiem ? 'umiem' : 'nie'}`}>
                  <span className="klatka-fiszki__karta">
                    {wiem ? (
                      src && <ZdjeciePreparatu src={src} alt="" loading="lazy" maly />
                    ) : (
                      <Wzor wzor={wzorKarty(talia, kid)} okres={96} />
                    )}
                  </span>
                  <span className="ukryte">
                    {znajdz(k.preparatId)?.nazwa ?? ''}: {wiem ? 'umiem' : 'jeszcze nie'}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="koniec-sesji__legenda">Odkryte karty umiesz. Te, które leżą wzorem do góry, jeszcze wrócą.</p>
        </>
      )}
    </div>
  );
}
