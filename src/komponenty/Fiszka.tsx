import { memo, type CSSProperties } from 'react';
import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { adresDoPytania, adresMiniatury } from '../dane/wersje';
import { tekstHtml } from '../fiszki/html';
import { numerTalii } from '../fiszki/opis';
import { taliaKarty, type Karta, type Talia } from '../fiszki/talie';
import { barwaTalii, wzorKarty, wzorTalii } from '../wzory/katalog';
import { Szkielko } from '../wzory/Szkielko';
import { Wzor } from '../wzory/Wzor';
import { Narzad } from './Narzad';
import { TekstOdpowiedzi, TekstWiersza } from './TekstKarty';
import { najdluzszeSlowo, sierotki } from './typografia';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';
import './Fiszka.css';

type Props = {
  karta: Karta;
  odwrocona: boolean;
  /** Kliknięcie w kartę odwraca ją (skrót dla myszy i dotyku; klawiatura ma przycisk i spację). */
  onOdwroc: () => void;
  /** Mała karta na Starcie. */
  maly?: boolean;
  className?: string;
};

type Dlugosc = 'haslo' | 'krotka' | 'srednia' | 'dluga';

/** Długość tekstu decyduje o wielkości pisma; jedno, dwa słowa („7,4”) dostają największe. */
function dlugosc(html: string, srednia: number, dluga: number): Dlugosc {
  const n = tekstHtml(html).length;
  return n > dluga ? 'dluga' : n > srednia ? 'srednia' : n > 24 ? 'krotka' : 'haslo';
}

/** Najdłuższe słowo ogranicza wielkość pisma, żeby na wąskiej karcie nie pękło w środku. */
const slowo = (html: string) => ({ '--slowo': najdluzszeSlowo(tekstHtml(html)) }) as CSSProperties;

/** Znak w rogu, jak na karcie do gry: numer rozdziału i szkiełko talii. Dolny jest obrócony. */
function Rog({ talia, dolny = false }: { talia: Talia; dolny?: boolean }) {
  return (
    <span className={`fiszka__rog${dolny ? ' fiszka__rog--dolny' : ''}`} aria-hidden="true">
      <span className="fiszka__numer">{numerTalii(talia)}</span>
      <Szkielko wzor={wzorTalii(talia)} />
    </span>
  );
}

/**
 * Fiszka: przód i tył w jednej komórce siatki, obrót 3D wokół osi pionowej. Przód jest biały
 * jak karta do gry, tył ma ramkę z wzoru, który należy tylko do tej jednej karty, i białe okno
 * z odpowiedzią. Strona niewidoczna jest wyłączona (inert), więc czytnik ekranu i klawiatura
 * widzą zawsze tylko tę, która jest na wierzchu.
 */
export const Fiszka = memo(function Fiszka({ karta, odwrocona, onOdwroc, maly = false, className = '' }: Props) {
  // Numer w rogu, barwnik i wzór są z rozdziału karty, także w nauce całego kolokwium.
  const talia = taliaKarty(karta);
  let przod;
  let tyl;
  if (karta.rodzaj === 'zdjecie') {
    const prep = znajdz(karta.preparatId);
    const obraz = prep?.obrazy[karta.obrazIndex] ?? prep?.obrazy[0];
    przod = (
      <>
        {/* Rogi widać tylko na telefonie, gdzie karta jest wyższa niż zdjęcie. */}
        <Rog talia={talia} />
        <div className="fiszka__zdjecie">
          {obraz && (
            <ZdjeciePreparatu
              src={adresDoPytania(obraz) ?? adresObrazu(obraz)}
              zapas={adresObrazu(obraz)}
              alt="Zdjęcie preparatu do rozpoznania"
              maly={maly}
            />
          )}
        </div>
        <Rog talia={talia} dolny />
      </>
    );
    tyl = prep && (
      <div className="fiszka__okno fiszka__okno--zdjecie">
        <div className="fiszka__miniatura">
          {obraz && <ZdjeciePreparatu src={adresObrazu(obraz)} mini={maly ? adresMiniatury(obraz) : undefined} alt="" maly={maly} />}
        </div>
        <div className="fiszka__podpis">
          <p className="fiszka__nazwa">{sierotki(prep.nazwa)}</p>
          <Narzad narzad={prep.narzad} nazwa={prep.nazwa} className="fiszka__narzad" />
          <p className="fiszka__skad">
            Ćwiczenie {prep.zajecia}
            {!maly && `, ${tytulZajec(prep.zajecia).toLocaleLowerCase('pl')}`}
          </p>
        </div>
      </div>
    );
  } else {
    przod = (
      <div className="fiszka__tekst">
        <Rog talia={talia} />
        <p className="fiszka__temat">
          <span>{sierotki(karta.temat)}</span>
          {karta.kliniczna && <span className="fiszka__znacznik">Kliniczne</span>}
        </p>
        <p className={`fiszka__pytanie fiszka__pytanie--${dlugosc(karta.przod, 46, 90)}`} style={slowo(karta.przod)}>
          <TekstWiersza html={karta.przod} />
        </p>
        <Rog talia={talia} dolny />
      </div>
    );
    tyl = (
      <div className={`fiszka__okno fiszka__okno--${dlugosc(karta.tyl, 60, 165)}`} style={slowo(karta.tyl)}>
        <p className="fiszka__pytanie-male">
          <TekstWiersza html={karta.przod} />
        </p>
        <TekstOdpowiedzi html={karta.tyl} className="fiszka__tresc" />
      </div>
    );
  }

  return (
    <div
      className={`fiszka fiszka--${karta.rodzaj}${maly ? ' fiszka--mala' : ''}${odwrocona ? ' fiszka--odwrocona' : ''} ${className}`}
      style={{ '--barwa': barwaTalii(talia) } as CSSProperties}
      onClick={onOdwroc}
    >
      <div className="fiszka__obrot">
        <div className="fiszka__strona fiszka__przod" aria-hidden={odwrocona} inert={odwrocona}>
          {przod}
        </div>
        <div className="fiszka__strona fiszka__tyl" aria-hidden={!odwrocona} inert={!odwrocona}>
          <Wzor wzor={wzorKarty(karta)} okres={maly ? 150 : 176} className="fiszka__rewers" />
          {tyl}
        </div>
      </div>
    </div>
  );
});
