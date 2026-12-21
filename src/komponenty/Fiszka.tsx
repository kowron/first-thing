import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import { tekstHtml } from '../fiszki/html';
import type { Karta } from '../fiszki/talie';
import { Narzad } from './Narzad';
import { TekstOdpowiedzi, TekstWiersza } from './TekstKarty';
import { sierotki } from './typografia';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

type Props = {
  karta: Karta;
  odwrocona: boolean;
  /** Kliknięcie w kartę odwraca ją (skrót dla myszy i dotyku; klawiatura ma przycisk i spację). */
  onOdwroc: () => void;
  /** Kierunek wyjścia po oznaczeniu: w prawo „umiem”, w lewo „jeszcze nie”. */
  wyjscie?: 'umiem' | 'nie' | null;
  maly?: boolean;
  className?: string;
};

/** Długość odpowiedzi decyduje o wielkości pisma na tyle karty. */
function dlugoscOdpowiedzi(html: string): 'krotka' | 'srednia' | 'dluga' {
  const n = tekstHtml(html).length;
  if (n <= 70) return 'krotka';
  if (n <= 220) return 'srednia';
  return 'dluga';
}

/**
 * Fiszka: przód i tył w jednej komórce siatki, obrót 3D wokół osi pionowej.
 * Strona niewidoczna jest wyłączona (inert), więc czytnik ekranu i klawiatura
 * widzą zawsze tylko tę stronę, która jest na wierzchu. Tył świeci kolorem lampy.
 */
export function Fiszka({ karta, odwrocona, onOdwroc, wyjscie = null, maly = false, className = '' }: Props) {
  let przod;
  let tyl;
  if (karta.rodzaj === 'zdjecie') {
    const prep = znajdz(karta.preparatId);
    const obraz = prep?.obrazy[karta.obrazIndex] ?? prep?.obrazy[0];
    przod = (
      <div className="fiszka__zdjecie">
        {obraz && <ZdjeciePreparatu src={adresObrazu(obraz)} alt="Zdjęcie preparatu do rozpoznania" maly={maly} />}
      </div>
    );
    tyl = prep ? (
      <div className="fiszka__odpowiedz">
        <p className="fiszka__zajecia">
          Ćwiczenie {prep.zajecia}
          {!maly && <span className="fiszka__zajecia-tytul">, {tytulZajec(prep.zajecia).toLocaleLowerCase('pl')}</span>}
        </p>
        <p className="fiszka__nazwa">{sierotki(prep.nazwa)}</p>
        <Narzad narzad={prep.narzad} nazwa={prep.nazwa} className="fiszka__narzad" />
      </div>
    ) : null;
  } else {
    const dlugosc = dlugoscOdpowiedzi(karta.tyl);
    const meta = (
      <p className="fiszka__meta">
        <span>
          Rozdz.&nbsp;{karta.rozdzial} · {karta.temat}
        </span>
        {karta.kliniczna && <span className="fiszka__znacznik">Kliniczne</span>}
      </p>
    );
    przod = (
      <div className="fiszka__tekst">
        {meta}
        <p className={`fiszka__pytanie${karta.przod.length > 140 ? ' fiszka__pytanie--dlugie' : ''}`}>
          <TekstWiersza html={karta.przod} />
        </p>
      </div>
    );
    tyl = (
      <div className={`fiszka__odpowiedz fiszka__odpowiedz--tekst fiszka__odpowiedz--${dlugosc}`}>
        <p className="fiszka__pytanie-male">
          <TekstWiersza html={karta.przod} />
        </p>
        <TekstOdpowiedzi html={karta.tyl} className="fiszka__tresc" />
      </div>
    );
  }

  return (
    <div
      className={`fiszka fiszka--${karta.rodzaj}${maly ? ' fiszka--mala' : ''}${odwrocona ? ' fiszka--odwrocona' : ''}${
        wyjscie ? ` fiszka--wyjscie-${wyjscie}` : ''
      } ${className}`}
      onClick={onOdwroc}
    >
      <div className="fiszka__obrot">
        <div className="fiszka__strona fiszka__przod" aria-hidden={odwrocona} inert={odwrocona}>
          {przod}
        </div>
        <div className="fiszka__strona fiszka__tyl" aria-hidden={!odwrocona} inert={!odwrocona}>
          {tyl}
        </div>
      </div>
    </div>
  );
}
