import { adresObrazu, preparat as znajdz, tytulZajec } from '../dane/indeks';
import type { Karta } from '../fiszki/talie';
import { Narzad } from './Narzad';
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

function adresPliku(plik: string): string {
  return `${import.meta.env.BASE_URL}preparaty/${plik}`;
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
    przod = (
      <div className="fiszka__tekst">
        {karta.obraz && (
          <div className="fiszka__obrazek">
            <ZdjeciePreparatu src={adresPliku(karta.obraz)} alt="" maly />
          </div>
        )}
        <p className="fiszka__pytanie">{sierotki(karta.przod)}</p>
      </div>
    );
    tyl = (
      <div className="fiszka__odpowiedz">
        <p className="fiszka__zajecia">Ćwiczenie {karta.zajecia}</p>
        <p className="fiszka__nazwa fiszka__nazwa--tekst">{sierotki(karta.tyl)}</p>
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
