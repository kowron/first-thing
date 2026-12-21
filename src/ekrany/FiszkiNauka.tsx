import { useCallback, useEffect, useMemo, useRef, useState, type Ref } from 'react';
import { Link, useParams } from 'react-router';
import { preparat as znajdz, tytulZajec } from '../dane/indeks';
import { kart, nazwaTalii, zdjecieKarty } from '../fiszki/opis';
import { ileUmiem, kolejkaNauki } from '../fiszki/postep';
import { useFiszki } from '../fiszki/StanFiszek';
import { idsKart, talia as znajdzTalie, TALIE_PO_KOLEI, type Karta, type Talia } from '../fiszki/talie';
import { Dialog } from '../komponenty/Dialog';
import { Fiszka } from '../komponenty/Fiszka';
import { IkonaPowtorz, IkonaPtaszek, IkonaWstecz, IkonaZamknij } from '../komponenty/Ikony';
import { malaPierwsza } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { przetasuj } from '../logika/losowanie';
import { odmiana } from '../logika/tekst';
import './FiszkiNauka.css';

export function FiszkiNauka() {
  const { id = '' } = useParams();
  const t = znajdzTalie(id);
  if (!t) return <BrakTalii />;
  return <Nauka key={t.id} talia={t} />;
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

function nowaSesja(kolejka: string[]): Sesja {
  return { nr: 0, kolejka: przetasuj(kolejka), wyniki: {} };
}

function czyMniejRuchu(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Odpowiedź z tyłu karty, do odczytania przez czytnik ekranu po odwróceniu. */
function tekstOdpowiedzi(k: Karta): string {
  if (k.rodzaj === 'tekst') return k.tyl;
  const p = znajdz(k.preparatId);
  if (!p) return '';
  return p.narzad && p.narzad.toLocaleLowerCase('pl') !== p.nazwa.toLocaleLowerCase('pl')
    ? `${p.nazwa}. Narząd: ${p.narzad}.`
    : `${p.nazwa}.`;
}

function Nauka({ talia }: { talia: Talia }) {
  const { postep, oznacz, zacznijTalieOdNowa } = useFiszki();
  const ids = useMemo(() => idsKart(talia), [talia]);
  const poId = useMemo(() => new Map(talia.karty.map((k) => [k.id, k])), [talia]);
  const [sesja, setSesja] = useState<Sesja>(() => nowaSesja(kolejkaNauki(postep, talia.id, ids)));
  const [odwrocona, setOdwrocona] = useState(false);
  const [wyjscie, setWyjscie] = useState<'umiem' | 'nie' | null>(null);
  const [reset, setReset] = useState(false);
  const zegar = useRef<number | undefined>(undefined);
  const kartaRef = useRef<HTMLDivElement>(null);
  const koniecRef = useRef<HTMLHeadingElement>(null);

  const karta = poId.get(sesja.kolejka[sesja.nr] ?? '');
  const koniec = talia.karty.length > 0 && sesja.nr >= sesja.kolejka.length;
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
        setWyjscie(umiem ? 'umiem' : 'nie');
        zegar.current = window.setTimeout(dalej, 270);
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
    setSesja(nowaSesja(kolejka));
    setOdwrocona(false);
    setWyjscie(null);
    window.scrollTo(0, 0);
  };

  const tytul = `Ćwiczenie ${talia.zajecia}: ${malaPierwsza(nazwaTalii(talia))}`;
  const wSesji = sesja.kolejka.length;

  return (
    <div className="nauka">
      <header className="nauka-pasek">
        <div className="nauka-pasek__wnetrze">
          <Link to="/fiszki" className="nauka-pasek__wstecz">
            <IkonaWstecz rozmiar={20} />
            <span>
              Fiszki<span className="ukryte">, wszystkie talie</span>
            </span>
          </Link>
          <p className="nauka-pasek__tytul">{tytul}</p>
          {talia.karty.length > 0 && (
            <button type="button" className="link-przycisk nauka-pasek__reset" onClick={() => setReset(true)}>
              Zacznij od nowa
            </button>
          )}
        </div>
      </header>

      {talia.karty.length === 0 ? (
        <div className="strona nauka__pusto">
          <div className="pusto">
            <h1 className="pusto__tytul">Tu pojawią się fiszki z&nbsp;tej talii.</h1>
            <p className="pusto__opis">Talia „{talia.tytul}” nie ma jeszcze kart. Dojdą razem z&nbsp;treścią pytań.</p>
            <Link to="/fiszki" className="link">
              Wróć do wszystkich talii
            </Link>
          </div>
        </div>
      ) : koniec ? (
        <KoniecSesji
          talia={talia}
          sesja={sesja}
          poId={poId}
          umiemWTalii={umiemWTalii}
          tytulRef={koniecRef}
          onPowtorz={(kolejka) => zacznij(kolejka)}
        />
      ) : (
        karta && (
          <div className="nauka__stol strona">
            <h1 className="ukryte">{tytul}</h1>
            <div className="nauka__postep">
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
              <p className="nauka__licznik">
                Karta <span className="liczby">{sesja.nr + 1}</span> z&nbsp;<span className="liczby">{wSesji}</span>
              </p>
            </div>

            {/* Sama karta jest przełącznikiem: klik, dotyk, spacja albo Enter ją odwracają
                (klawisze obsługuje nasłuch na całym oknie). Nazwą jest widoczna strona karty. */}
            <div
              ref={kartaRef}
              className="nauka__karta ostrzenie"
              key={karta.id}
              role="button"
              tabIndex={0}
              aria-pressed={odwrocona}
              aria-describedby="nauka-jak"
            >
              <Fiszka karta={karta} odwrocona={odwrocona} onOdwroc={odwroc} wyjscie={wyjscie} />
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
                <button key="pokaz" type="button" className="przycisk przycisk--glowny przycisk--duzy nauka__pokaz" onClick={odwroc}>
                  Pokaż odpowiedź
                  <kbd className="klawisz">Spacja</kbd>
                </button>
              ) : (
                [
                  <button key="nie" type="button" className="przycisk przycisk--duzy nauka__nie" onClick={() => zaznacz(false)}>
                    <IkonaZamknij rozmiar={18} strokeWidth={2.4} />
                    Jeszcze nie
                    <kbd className="klawisz">1</kbd>
                  </button>,
                  <button key="umiem" type="button" className="przycisk przycisk--duzy nauka__umiem" onClick={() => zaznacz(true)}>
                    <IkonaPtaszek rozmiar={20} strokeWidth={2.4} />
                    Umiem
                    <kbd className="klawisz">2</kbd>
                  </button>,
                ]
              )}
            </div>
            <p className="nauka__stan">
              W tej talii umiesz <span className="liczby">{umiemWTalii}</span> z&nbsp;
              <span className="liczby">{talia.karty.length}</span> {odmiana(talia.karty.length, 'karty', 'kart', 'kart')}.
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

type KoniecProps = {
  talia: Talia;
  sesja: Sesja;
  poId: Map<string, Karta>;
  umiemWTalii: number;
  tytulRef: Ref<HTMLHeadingElement>;
  onPowtorz: (kolejka: string[]) => void;
};

function KoniecSesji({ talia, sesja, poId, umiemWTalii, tytulRef, onPowtorz }: KoniecProps) {
  const umiem = sesja.kolejka.filter((id) => sesja.wyniki[id]);
  const nie = sesja.kolejka.filter((id) => sesja.wyniki[id] === false);
  const wszystkie = umiemWTalii === talia.karty.length;
  const i = TALIE_PO_KOLEI.findIndex((t) => t.id === talia.id);
  const nastepna = TALIE_PO_KOLEI.slice(i + 1).find((t) => t.karty.length > 0);

  return (
    <div className="strona koniec-sesji">
      <header className="koniec-sesji__glowa">
        <h1 ref={tytulRef} tabIndex={-1} className="koniec-sesji__tytul ostrzenie-pisma">
          {wszystkie ? 'Cała talia umiana.' : 'Koniec sesji.'}
        </h1>
        <p className="koniec-sesji__wynik">
          Umiem: <span className="liczby">{umiem.length}</span>, jeszcze nie: <span className="liczby">{nie.length}</span>. W&nbsp;całej
          talii umiesz <span className="liczby">{umiemWTalii}</span> z&nbsp;{kart(talia.karty.length)}.
        </p>
      </header>

      <ol className="koniec-sesji__klatki" aria-label="Karty z tej sesji">
        {sesja.kolejka.map((kid) => {
          const k = poId.get(kid);
          if (!k) return null;
          const src = zdjecieKarty(k);
          const wiem = sesja.wyniki[kid] === true;
          return (
            <li key={kid} className={`klatka-fiszki klatka-fiszki--${wiem ? 'umiem' : 'nie'}`}>
              {src ? (
                <span className="ostrosc klatka-fiszki__zdjecie" data-poziom={wiem ? 3 : 0}>
                  <ZdjeciePreparatu src={src} alt="" loading="lazy" maly />
                </span>
              ) : (
                <span className="klatka-fiszki__tekst">{k.rodzaj === 'tekst' ? k.przod : ''}</span>
              )}
              <span className="ukryte">
                {k.rodzaj === 'zdjecie' ? (znajdz(k.preparatId)?.nazwa ?? '') : k.przod}: {wiem ? 'umiem' : 'jeszcze nie'}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="koniec-sesji__legenda">Ostre karty umiesz, rozmyte jeszcze wrócą.</p>

      <div className="koniec-sesji__przyciski">
        {nie.length > 0 ? (
          <button type="button" className="przycisk przycisk--glowny przycisk--duzy" onClick={() => onPowtorz(nie)}>
            <IkonaPowtorz rozmiar={18} />
            Powtórz „jeszcze nie”
            <span className="licznik">{nie.length}</span>
          </button>
        ) : (
          <button type="button" className="przycisk przycisk--glowny przycisk--duzy" onClick={() => onPowtorz(idsKart(talia))}>
            <IkonaPowtorz rozmiar={18} />
            Przejrzyj całą talię jeszcze raz
          </button>
        )}
        {nastepna && (
          <Link to={`/fiszki/${nastepna.id}`} className="przycisk przycisk--drugi przycisk--duzy">
            Następna talia: ćwiczenie {nastepna.zajecia}
            <span className="ukryte">, {tytulZajec(nastepna.zajecia)}</span>
          </Link>
        )}
        <Link to="/fiszki" className="link">
          Wszystkie talie
        </Link>
      </div>
    </div>
  );
}
