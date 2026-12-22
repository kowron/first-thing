import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { adresMiniatury } from '../dane/wersje';
import { tekstHtml } from '../fiszki/html';
import { kart, numerTalii, pelnaNazwaTalii, zdjecieKarty } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, kolejkaNauki } from '../fiszki/postep';
import { poOdpowiedzi } from '../fiszki/runda';
import { useFiszki } from '../fiszki/StanFiszek';
import {
  adresNauki,
  kartyWyboru,
  KOLOKWIA_Z_TALIAMI,
  poziomTalii,
  talia as znajdzTalie,
  taliaKarty,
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
import { malaPierwsza, sierotki } from '../komponenty/typografia';
import { ZdjeciePreparatu } from '../komponenty/ZdjeciePreparatu';
import { przetasuj } from '../logika/losowanie';
import { odmiana } from '../logika/tekst';
import { barwaTalii, wzorKarty } from '../wzory/katalog';
import { mniejRuchu, Wzor } from '../wzory/Wzor';
import { pokolysz, usePrzesuwanie, wyslijKarte, zapamietajGest, znaGest } from './usePrzesuwanie';
import './FiszkiNauka.css';

/** Co jest w sesji: cała talia zdjęć albo wybór z talii z pytaniami. */
type Zakres = {
  karty: Karta[];
  /** Tytuł w pasku: „Rozdz. 19: układ moczowy · Droga moczu w nefronie”. */
  tytul: string;
  /** To samo na telefonie, gdzie mieści się tylko poziom: „3. Droga moczu w nefronie”. */
  krotko: string;
  /** Dokąd wraca „←” (krótki tekst) i link po sesji (pełny). */
  powrot: { do: string; tekst: string; pelny: string };
  /** Tylko karty „jeszcze nie”. */
  powtorka: boolean;
  /** Talie zdjęć tasujemy; pytania idą po kolei, od ogółu do szczegółu. */
  tasuj: boolean;
  /** Następny krok po sesji: poziom, rozdział z tego samego kolokwium albo talia zdjęć. */
  dalej?: { do: string; tekst: string; ukryte?: string };
};

function zakresZdjec(t: Talia): Zakres {
  const i = TALIE_ZDJEC.findIndex((x) => x.id === t.id);
  const nastepna = TALIE_ZDJEC.slice(i + 1).find((x) => x.karty.length > 0);
  return {
    karty: t.karty,
    tytul: pelnaNazwaTalii(t),
    krotko: pelnaNazwaTalii(t),
    powrot: { do: '/fiszki', tekst: 'Fiszki', pelny: 'Wszystkie rozdziały' },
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

/** Rozdział, który w tym samym kolokwium idzie po tym. */
function nastepnyRozdzial(t: TaliaTekstu): TaliaTekstu | undefined {
  const obok = KOLOKWIA_Z_TALIAMI.find((k) => k.kolokwium === t.kolokwium)?.rozdzialy ?? [];
  const i = obok.findIndex((r) => r.id === t.id);
  return i >= 0 ? obok[i + 1] : undefined;
}

function zakresTekstu(t: TaliaTekstu, wybor: WyborKart, powtorka: boolean): Zakres {
  const poziom = poziomTalii(t, wybor.poziom);
  const cale = t.rozdzialy.length > 0;
  const dopiski = [...(wybor.kliniczne ? ['kliniczne'] : []), ...(powtorka ? ['powtórka'] : [])];
  const wPasku = poziom ? (poziom.tytul ?? poziom.nazwa) : cale ? 'wszystkie rozdziały' : 'cały rozdział';
  const krotko = !poziom ? pelnaNazwaTalii(t) : poziom.tytul ? `${poziom.znak}. ${poziom.tytul}` : poziom.nazwa;
  const i = poziom ? t.poziomy.indexOf(poziom) : -1;
  const nastepny =
    i >= 0 ? t.poziomy.slice(i + 1).find((p) => kartyWyboru(t, { ...wybor, poziom: p.kod }).length > 0) : undefined;
  const rozdzial = nastepnyRozdzial(t);
  return {
    karty: kartyWyboru(t, wybor),
    tytul: [pelnaNazwaTalii(t), wPasku, ...dopiski].join(' · '),
    krotko: [krotko, ...dopiski].join(' · '),
    powrot: {
      do: `/fiszki/${t.id}`,
      tekst: cale ? 'Kolokwium' : 'Rozdział',
      pelny: cale ? 'Wróć do kolokwium' : 'Wróć do rozdziału',
    },
    powtorka,
    tasuj: false,
    dalej: nastepny
      ? {
          do: adresNauki(t, { ...wybor, poziom: nastepny.kod }),
          tekst: nastepny.tytul
            ? `Dalej: poziom ${nastepny.znak}, ${malaPierwsza(nastepny.tytul)}`
            : `Dalej: ${malaPierwsza(nastepny.nazwa)}`,
        }
      : rozdzial
        ? {
            do: `/fiszki/${rozdzial.id}`,
            tekst: `Następny rozdział: ${numerTalii(rozdzial)}`,
            ukryte: `, ${rozdzial.tytul}`,
          }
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
        <IkonaWstecz rozmiar={18} /> Wszystkie rozdziały
      </Link>
      <h1 className="tytul-strony">Nie ma takiej talii</h1>
      <p className="wstep">Może zmieniła nazwę albo adres jest niepełny.</p>
    </div>
  );
}

type Sesja = {
  /** Ile odpowiedzi już padło; ta sama karta może wrócić, więc to nie numer karty. */
  nr: number;
  /** Wszystkie karty tej rundy, każda raz. */
  kolejka: Karta[];
  /** Karty, które zostały do końca rundy; pierwsza leży na stole. */
  reszta: Karta[];
  /** Ile razy odpowiedziano na kartę (po id). */
  odpowiedzi: Record<string, number>;
  /** Ostatnia odpowiedź na kartę (po id): true = umiem. */
  wyniki: Record<string, boolean>;
  /** Karty, które choć raz dostały „jeszcze nie” (po id). */
  wracaly: Record<string, true>;
};

function nowaSesja(kolejka: Karta[], tasuj: boolean): Sesja {
  const karty = tasuj ? przetasuj(kolejka) : kolejka;
  return { nr: 0, kolejka: karty, reszta: karty, odpowiedzi: {}, wyniki: {}, wracaly: {} };
}

/**
 * Klucz karty na stole. Ta sama karta może wrócić, zanim jej poprzednie wystąpienie doleci na stos
 * (gdy jest ostatnia, wraca od razu), więc samo id nie wystarcza.
 */
function kluczWystapienia(s: Sesja, k: Karta): string {
  return `${k.id}|${s.odpowiedzi[k.id] ?? 0}`;
}

/** Powyżej tylu kart pasek sesji jest ciągły, a nie z osobnych kresek. */
const MAKS_KRESEK = 40;

/** Podpowiedź o przesuwaniu znika po pierwszym przesunięciu albo po tylu kartach. */
const KART_Z_PODPOWIEDZIA = 5;

/** Karta, która jest już zaznaczona, ale jeszcze leci na swój stos. */
type Odchodzaca = { klucz: string; karta: Karta; odwrocona: boolean };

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
  const [sesja, setSesja] = useState<Sesja>(() =>
    nowaSesja(zakres.powtorka ? kartyDoPowtorki(postep, zakres.karty) : kolejkaNauki(postep, zakres.karty), zakres.tasuj),
  );
  const [odwrocona, setOdwrocona] = useState(false);
  const [odchodzace, setOdchodzace] = useState<Odchodzaca[]>([]);
  // Następna karta układa się pod spodem chwilę po tym, jak poprzednia odleci, żeby nie zacinać lotu.
  const [przygotowana, setPrzygotowana] = useState(0);
  const [zna, setZna] = useState(znaGest);
  const [reset, setReset] = useState(false);
  const zegary = useRef<number[]>([]);
  /** Zaznaczenie w toku: karta już leci, ale sesja jeszcze nie przeszła dalej. */
  const wToku = useRef<(() => void) | null>(null);
  const kartaRef = useRef<HTMLDivElement>(null);
  const miejsceRef = useRef<HTMLDivElement>(null);
  const koniecRef = useRef<HTMLHeadingElement>(null);
  const stosNie = useRef<HTMLDivElement>(null);
  const stosUmiem = useRef<HTMLDivElement>(null);

  const karta: Karta | undefined = sesja.reszta[0];
  const klucz = karta ? kluczWystapienia(sesja, karta) : '';
  const pusto = sesja.kolejka.length === 0;
  const koniec = !pusto && sesja.reszta.length === 0;
  const umiemWTalii = ileUmiem(postep, zakres.karty);

  // Wyjście z nauki w trakcie lotu nie może zgubić zaznaczenia.
  useEffect(
    () => () => {
      zegary.current.forEach((z) => window.clearTimeout(z));
      wToku.current?.();
    },
    [],
  );

  // Następna karta zaczyna się od góry (po długiej odpowiedzi strona bywa przewinięta) i ma własną wysokość.
  useLayoutEffect(() => {
    if (miejsceRef.current) miejsceRef.current.style.minHeight = '';
    window.scrollTo(0, 0);
  }, [sesja.nr]);

  useEffect(() => {
    const z = window.setTimeout(() => setPrzygotowana(sesja.nr + 1), 360);
    return () => window.clearTimeout(z);
  }, [sesja.nr]);

  /** Czy coś miało fokus, zanim karta się zmieniła. Po geście palcem zwykle nic, i tak ma zostać. */
  const bylFokus = useRef(false);
  const zapamietajFokus = () => {
    bylFokus.current = document.activeElement !== null && document.activeElement !== document.body;
  };

  const odwroc = useCallback(() => {
    if (!karta || wToku.current) return;
    zapamietajFokus();
    setOdwrocona((o) => !o);
  }, [karta]);

  /** `v` podaje tylko gest: przesunąć kartę można też przed odwróceniem, a przyciski i klawisze działają po nim. */
  const zaznacz = useCallback(
    (umiem: boolean, v?: number) => {
      const zGestu = v !== undefined;
      if (!karta || wToku.current || (!odwrocona && !zGestu)) return;
      zapamietajFokus();
      const dalej = () => {
        wToku.current = null;
        oznacz(karta, umiem, talia.id);
        setSesja((s) => ({
          ...s,
          nr: s.nr + 1,
          reszta: poOdpowiedzi(s.reszta, umiem),
          odpowiedzi: { ...s.odpowiedzi, [karta.id]: (s.odpowiedzi[karta.id] ?? 0) + 1 },
          wyniki: { ...s.wyniki, [karta.id]: umiem },
          wracaly: umiem ? s.wracaly : { ...s.wracaly, [karta.id]: true },
        }));
        setOdwrocona(false);
        if (!zna && (zGestu || sesja.nr + 1 >= KART_Z_PODPOWIEDZIA)) {
          zapamietajGest();
          setZna(true);
        }
      };
      wToku.current = dalej;
      const [el, miejsce] = [kartaRef.current, miejsceRef.current];
      if (!el || !miejsce || mniejRuchu()) {
        dalej();
        return;
      }
      const czas = wyslijKarte(el, miejsce, (umiem ? stosUmiem : stosNie).current, umiem, v);
      const po = (ms: number, praca: () => void) => zegary.current.push(window.setTimeout(praca, ms));
      if (umiem && sesja.reszta.length === 1) {
        // Koniec rundy: podsumowanie czeka, aż ostatnia karta odleci.
        po(czas, dalej);
        return;
      }
      // Najpierw rusza lot, a React dopiero po dwóch klatkach. Następną kartę można od razu przesuwać.
      po(34, () => {
        setOdchodzace((o) => [...o, { klucz, karta, odwrocona }]);
        dalej();
      });
      po(czas + 60, () => setOdchodzace((o) => o.filter((x) => x.klucz !== klucz)));
    },
    [karta, odwrocona, oznacz, talia.id, klucz, sesja.nr, sesja.reszta.length, zna],
  );

  usePrzesuwanie({
    karta: kartaRef,
    klucz,
    stosNie,
    stosUmiem,
    onPuszczona: zaznacz,
    onDotkniecie: odwroc,
  });

  // Przy pierwszym użyciu na telefonie karta raz się zakołysze i pokaże, co znaczy która strona.
  useEffect(() => {
    const el = kartaRef.current;
    if (!el || znaGest() || mniejRuchu() || !window.matchMedia('(hover: none)').matches) return;
    let przerwij = () => {};
    const z = window.setTimeout(() => (przerwij = pokolysz(el)), 900);
    const odwolaj = () => window.clearTimeout(z);
    el.addEventListener('pointerdown', odwolaj, { once: true });
    return () => {
      odwolaj();
      przerwij();
      el.removeEventListener('pointerdown', odwolaj);
    };
  }, []);

  // Fokus nie może zniknąć razem z przyciskiem albo kartą, które właśnie zniknęły.
  // Trafia na samą kartę, a nie na „Umiem”: druga spacja ma odwrócić kartę z powrotem,
  // a nie przypadkiem zaznaczyć odpowiedź. Przy wejściu na stronę fokusu nie ruszamy
  // (spacja i tak działa, bo nasłuch jest na całym oknie).
  const poprzedniStan = useRef<string | null>(null);
  useEffect(() => {
    const stan = `${odwrocona}|${sesja.nr}|${koniec}`;
    const zmiana = poprzedniStan.current !== null && poprzedniStan.current !== stan;
    poprzedniStan.current = stan;
    if (!zmiana || !bylFokus.current) return;
    const teraz = document.activeElement;
    const zgubiony = teraz === null || teraz === document.body || teraz.closest('[inert]') !== null;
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

  const zacznij = (kolejka: Karta[]) => {
    setSesja(nowaSesja(kolejka, zakres.tasuj));
    setOdwrocona(false);
    setOdchodzace([]);
    setPrzygotowana(0);
    window.scrollTo(0, 0);
  };

  const tytul = zakres.tytul;
  const wSesji = sesja.kolejka.length;
  const tekstowa = talia.rodzaj === 'tekst';
  const umiane = sesja.kolejka.filter((k) => sesja.wyniki[k.id]);
  const wroca = sesja.reszta.slice(1).filter((k) => sesja.wyniki[k.id] === false);
  // Na stosie karta leży dopiero wtedy, gdy doleci.
  const bezLecacych = (karty: Karta[]) => karty.filter((k) => !odchodzace.some((o) => o.karta.id === k.id));

  // Od spodu: następna karta, bieżąca i te, które jeszcze lecą. Kolejność jest ważna: karta przechodzi
  // przez te role bez przestawiania w DOM, więc nic się nie rysuje od nowa i nie przerywa lotu.
  const nastepna = przygotowana > sesja.nr ? sesja.reszta[1] : undefined;
  const warstwy = [
    ...(nastepna
      ? [{ klucz: kluczWystapienia(sesja, nastepna), karta: nastepna, odwrocona: false, rola: 'nastepna' as const }]
      : []),
    ...(karta ? [{ klucz: kluczWystapienia(sesja, karta), karta, odwrocona, rola: 'teraz' as const }] : []),
    ...odchodzace.map((o) => ({ ...o, rola: 'odchodzi' as const })),
  ];

  return (
    <div className="nauka">
      <header className="nauka-pasek">
        <div className="nauka-pasek__wnetrze">
          <Link to={zakres.powrot.do} className="nauka-pasek__wstecz">
            <IkonaWstecz rozmiar={20} />
            <span>
              {zakres.powrot.tekst}
              <span className="ukryte">{tekstowa ? ', lista poziomów' : ', wszystkie talie'}</span>
            </span>
          </Link>
          <p className="nauka-pasek__tytul">
            <span className="nauka-pasek__pelny">{sierotki(tytul)}</span>
            <span className="nauka-pasek__krotki">{sierotki(zakres.krotko)}</span>
          </p>
          {!pusto && !koniec && (
            <p className="nauka-pasek__licznik">
              <span className="nauka-pasek__karta">Umiesz </span>
              <span className="liczby">{umiane.length}</span> z&nbsp;<span className="liczby">{wSesji}</span>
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
              {zakres.powrot.pelny}
            </Link>
          </div>
        </div>
      ) : koniec ? (
        <KoniecSesji
          talia={talia}
          zakres={zakres}
          sesja={sesja}
          umiemWTalii={umiemWTalii}
          tytulRef={koniecRef}
          onPowtorz={zacznij}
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
                  {sesja.kolejka.map((k, i) => {
                    const w = sesja.wyniki[k.id];
                    const teraz = k.id === karta.id;
                    const stan = teraz ? 'teraz' : w === undefined ? 'czeka' : w ? 'dobrze' : 'zle';
                    const opis = teraz ? 'bieżąca' : w === undefined ? 'przed tobą' : w ? 'umiem' : 'wróci w tej rundzie';
                    return (
                      <li key={k.id} className={`kreski__kreska kreski__kreska--${stan}`}>
                        <span className="ukryte">
                          Karta {i + 1}: {opis}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>

            <Kupka ref={stosNie} strona="nie" karty={bezLecacych(wroca)} />
            <Kupka ref={stosUmiem} strona="umiem" karty={bezLecacych(umiane)} />

            <div ref={miejsceRef} className="nauka__miejsce">
              {/* Reszta talii pod kartą: im mniej kart zostało, tym cieńsza. Pod ostatnią jest już tylko stół. */}
              {sesja.reszta.length > 1 && (
                <div className="nauka__talia" style={krawedzie(Math.min(8, sesja.reszta.length - 1))} aria-hidden="true" />
              )}
              {/* Bieżąca karta jest przełącznikiem: klik, dotyk, spacja albo Enter ją odwracają (klawisze
                  obsługuje nasłuch na całym oknie), a przesunięcie w bok zaznacza. Nazwą jest widoczna strona. */}
              {warstwy.map((w) => (
                <div
                  key={w.klucz}
                  ref={w.rola === 'teraz' ? kartaRef : undefined}
                  className={`nauka__karta nauka__karta--${w.rola}`}
                  {...(w.rola === 'teraz'
                    ? { role: 'button', tabIndex: 0, 'aria-pressed': w.odwrocona, 'aria-describedby': 'nauka-jak' }
                    : { 'aria-hidden': true, inert: true })}
                >
                  <Fiszka karta={w.karta} odwrocona={w.odwrocona} onOdwroc={odwroc} />
                  <span className="nauka__znak nauka__znak--umiem" aria-hidden="true">
                    <IkonaPtaszek rozmiar={24} strokeWidth={2.8} />
                    Umiem
                  </span>
                  <span className="nauka__znak nauka__znak--nie" aria-hidden="true">
                    <IkonaZamknij rozmiar={22} strokeWidth={2.8} />
                    Jeszcze nie
                  </span>
                </div>
              ))}
            </div>
            <p id="nauka-jak" className="ukryte">
              Odwraca kartę. Przesunięcie w&nbsp;prawo znaczy „umiem”, w&nbsp;lewo „jeszcze nie”.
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
              {sesja.wracaly[karta.id] && <strong>Ta karta wraca. </strong>}
              {zna ? (
                <>
                  {tekstowa ? 'W tym wyborze' : 'W tej talii'} umiesz <span className="liczby">{umiemWTalii}</span> z&nbsp;
                  <span className="liczby">{zakres.karty.length}</span>{' '}
                  {odmiana(zakres.karty.length, 'karty', 'kart', 'kart')}.
                  <span className="nauka__klawisze">
                    {' '}
                    Spacja odwraca kartę, a&nbsp;klawisze 1 i&nbsp;2 (albo strzałki) zaznaczają odpowiedź.
                  </span>
                </>
              ) : (
                <>
                  <strong>Przesuń kartę: w&nbsp;prawo umiem, w&nbsp;lewo jeszcze nie.</strong>{' '}
                  <span className="nauka__klawisze">Możesz też użyć spacji i&nbsp;klawiszy 1 i&nbsp;2.</span>
                  <span className="nauka__dotyk">Dotknij, żeby ją odwrócić.</span>
                </>
              )}
            </p>
          </div>
        )
      )}

      <Dialog
        otwarty={reset}
        tytul="Zacząć talię od nowa?"
        potwierdz="Tak, od nowa"
        onPotwierdz={() => {
          zacznijTalieOdNowa(talia);
          setReset(false);
          zacznij(zakres.karty);
        }}
        onZamknij={() => setReset(false)}
      >
        Wszystkie karty z&nbsp;tej talii wrócą do nauki. Inne talie i&nbsp;postęp w&nbsp;rozpoznawaniu zostają bez zmian.
      </Dialog>
    </div>
  );
}

type KupkaProps = { ref: Ref<HTMLDivElement>; strona: 'nie' | 'umiem'; karty: Karta[] };

/** Stos odłożonych kart: na wierzchu rewers ostatniej, obok ich liczba. Ozdoba — to samo mówi pasek. */
function Kupka({ ref, strona, karty }: KupkaProps) {
  const ostatnia: Karta | undefined = karty[karty.length - 1];
  return (
    <div className={`kupka kupka--${strona}`} aria-hidden="true">
      <div ref={ref} className="kupka__karty">
        {ostatnia && (
          <Rewers
            key={ostatnia.id}
            wzor={wzorKarty(ostatnia)}
            kart={Math.min(192, karty.length * 24)}
            barwa={barwaTalii(taliaKarty(ostatnia))}
            okres={150}
          />
        )}
      </div>
      <p className="kupka__podpis">
        {strona === 'umiem' ? 'Umiem' : 'Wrócą'} <span className="liczby">{karty.length}</span>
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
      aria-label={`Umiesz ${dobrze} z ${n} kart tej rundy, ${zle} jeszcze wróci`}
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
  umiemWTalii: number;
  tytulRef: Ref<HTMLHeadingElement>;
  onPowtorz: (kolejka: Karta[]) => void;
};

function KoniecSesji({ talia, zakres, sesja, umiemWTalii, tytulRef, onPowtorz }: KoniecProps) {
  const umiem = sesja.kolejka.filter((k) => sesja.wyniki[k.id]);
  const wracaly = sesja.kolejka.filter((k) => sesja.wracaly[k.id]);
  const ileKart = zakres.karty.length;
  const wszystkie = umiemWTalii === ileKart;
  const tekstowa = zakres.karty[0]?.rodzaj === 'tekst';

  return (
    <div className="strona koniec-sesji">
      <div className={`koniec-sesji__gora${tekstowa ? ' koniec-sesji__gora--wachlarz' : ''}`}>
        <div className="koniec-sesji__tekst">
          <header className="koniec-sesji__glowa">
            <h1 ref={tytulRef} tabIndex={-1} className="tytul-strony koniec-sesji__tytul">
              {wszystkie ? (tekstowa ? 'Wszystko umiane.' : 'Cała talia umiana.') : 'Runda skończona.'}
            </h1>
            <p className="koniec-sesji__wynik">
              W&nbsp;tej rundzie: {kart(umiem.length)}, wszystkie umiesz.
              {wracaly.length > 0 && (
                <>
                  {' '}
                  Wracały: <span className="liczby">{wracaly.length}</span>.
                </>
              )}{' '}
              {tekstowa ? 'W\u00a0tym wyborze' : 'W\u00a0całej talii'} umiesz{' '}
              <span className="liczby">{umiemWTalii}</span> z&nbsp;
              {kart(ileKart)}.
            </p>
          </header>
          <div className="koniec-sesji__przyciski">
            {zakres.dalej && (
              <Link to={zakres.dalej.do} className="przycisk przycisk--glowny przycisk--duzy">
                {zakres.dalej.tekst}
                {zakres.dalej.ukryte && <span className="ukryte">{zakres.dalej.ukryte}</span>}
              </Link>
            )}
            {wracaly.length > 0 ? (
              <button type="button" className={`przycisk przycisk--${zakres.dalej ? 'drugi' : 'glowny'} przycisk--duzy`} onClick={() => onPowtorz(wracaly)}>
                <IkonaPowtorz rozmiar={18} />
                Przećwicz te, które wracały
                <span className="licznik">{wracaly.length}</span>
              </button>
            ) : (
              <button
                type="button"
                className={`przycisk przycisk--${zakres.dalej ? 'drugi' : 'glowny'} przycisk--duzy`}
                onClick={() => onPowtorz(zakres.karty)}
              >
                <IkonaPowtorz rozmiar={18} />
                {tekstowa ? 'Przejrzyj wszystko jeszcze raz' : 'Przejrzyj całą talię jeszcze raz'}
              </button>
            )}
            <Link to={zakres.powrot.do} className="link">
              {zakres.powrot.pelny}
            </Link>
          </div>
        </div>
        {tekstowa && <Wachlarz talia={talia} karty={umiem.length >= 3 ? umiem : sesja.kolejka} />}
      </div>

      {tekstowa ? (
        wracaly.length > 0 && (
          <section className="do-powtorki" aria-labelledby="do-powtorki-tytul">
            <h2 id="do-powtorki-tytul" className="podtytul">
              Te karty wracały
            </h2>
            <ol className="do-powtorki__lista">
              {wracaly.map(
                (k) =>
                  k.rodzaj === 'tekst' && (
                    <li key={k.id}>
                      <TekstWiersza html={k.przod} />
                    </li>
                  ),
              )}
            </ol>
          </section>
        )
      ) : (
        <>
          <ol
            className="koniec-sesji__klatki"
            style={{ '--ile': sesja.kolejka.length } as CSSProperties}
            aria-label="Karty z tej sesji"
          >
            {sesja.kolejka.map((k) => {
              if (k.rodzaj !== 'zdjecie') return null;
              const obraz = zdjecieKarty(k);
              const wiem = sesja.wyniki[k.id] === true;
              return (
                <li key={k.id} className={`klatka-fiszki klatka-fiszki--${wiem ? 'umiem' : 'nie'}`}>
                  <span className="klatka-fiszki__karta">
                    {wiem ? (
                      obraz && (
                        <ZdjeciePreparatu
                          src={adresObrazu(obraz)}
                          mini={adresMiniatury(obraz)}
                          alt=""
                          loading="lazy"
                          maly
                        />
                      )
                    ) : (
                      <Wzor wzor={wzorKarty(k)} okres={110} />
                    )}
                  </span>
                  <span className="ukryte">
                    {znajdz(k.preparatId)?.nazwa ?? ''}: {wiem ? 'umiem' : 'jeszcze nie'}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="koniec-sesji__legenda">Umiesz wszystkie karty z&nbsp;tej rundy.</p>
        </>
      )}
    </div>
  );
}
