import { Link } from 'react-router';
import { kart } from '../fiszki/opis';
import { ileUmiem, kartyDoPowtorki, type Odsylacz, type PostepFiszek } from '../fiszki/postep';
import type { Talia } from '../fiszki/talie';
import { WierzchTalii } from './Karty';
import { PasekKart } from './PasekKart';
import { sierotki } from './typografia';
import './TaliaNaStole.css';

/** „umiesz 47 z 171, do powtórki 3” z paskiem; przed pierwszą nauką sama liczba kart. */
export function StanKart({ postep, karty }: { postep: PostepFiszek; karty: readonly Odsylacz[] }) {
  const umiem = ileUmiem(postep, karty);
  const nie = kartyDoPowtorki(postep, karty).length;
  const zaczete = umiem > 0 || nie > 0;
  return (
    <>
      {zaczete && <PasekKart umiem={umiem} z={karty.length} />}
      <span className="stan-kart">
        {!zaczete ? (
          kart(karty.length)
        ) : umiem === karty.length ? (
          `umiesz wszystkie\u00a0${karty.length}`
        ) : (
          <>
            umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{karty.length}</span>
          </>
        )}
        {nie > 0 && (
          <>
            , <span className="stan-kart__nie">do powtórki&nbsp;{nie}</span>
          </>
        )}
      </span>
    </>
  );
}

type Props = {
  talia: Talia;
  tytul: string;
  postep: PostepFiszek;
  /** „duza” — pełna karta z podpisem pod spodem; „wiersz” — mała karta i podpis obok. */
  uklad?: 'duza' | 'wiersz';
  /** Wiersz nad tytułem, np. „Rozdz. 12”: mówi, czym jest numer na karcie. */
  skad: string;
};

/** Talia leżąca na stole: rewers, tytuł i stan nauki. Cała jest linkiem. */
export function TaliaNaStole({ talia, tytul, postep, uklad = 'duza', skad }: Props) {
  return (
    <Link to={`/fiszki/${talia.id}`} className={`talia talia--${uklad}`} data-kreci>
      <WierzchTalii talia={talia} className="talia__wierzch" />
      <span className="talia__tekst">
        <span className="talia__tytul">
          <span className="talia__skad">
            {sierotki(skad)}
            <span className="ukryte">: </span>
          </span>
          {sierotki(tytul)}
        </span>
        <StanKart postep={postep} karty={talia.karty} />
      </span>
    </Link>
  );
}
