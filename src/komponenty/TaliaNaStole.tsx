import { Link } from 'react-router';
import { kart } from '../fiszki/opis';
import { bilans, czesciTalii } from '../fiszki/bilans';
import type { Odsylacz, PostepFiszek } from '../fiszki/postep';
import type { Talia } from '../fiszki/talie';
import { odmiana } from '../logika/tekst';
import { IkonaPtaszek } from './Ikony';
import { WierzchTalii } from './Karty';
import { PasekPostepu } from './PasekPostepu';
import { sierotki } from './typografia';
import './TaliaNaStole.css';

/**
 * Postęp w fiszkach, wszędzie tak samo: pasek podzielony na poziomy i „umiesz 47 z 171, do powtórki 3”.
 * Przed pierwszą nauką pasek jest pusty, a obok stoi liczba kart i poziomów. Pojedynczy poziom to jedna część.
 */
export function StanKart({
  postep,
  karty,
  czesci = [karty],
}: {
  postep: PostepFiszek;
  karty: readonly Odsylacz[];
  /** Karty kolejnych poziomów; bez nich cały pasek to jedna część. */
  czesci?: readonly (readonly Odsylacz[])[];
}) {
  const { umiem, nie, zostalo, wszystkie } = bilans(postep, karty);
  return (
    <>
      <PasekPostepu postep={postep} czesci={czesci} />
      <span className="stan-kart">
        {umiem === 0 && nie === 0 ? (
          <>
            {kart(wszystkie)}
            {czesci.length > 1 && `, ${czesci.length}\u00a0${odmiana(czesci.length, 'poziom', 'poziomy', 'poziomów')}`}
          </>
        ) : zostalo === 0 ? (
          <span className="stan-kart__calosc">
            <IkonaPtaszek rozmiar={17} strokeWidth={3} />
            umiesz wszystkie&nbsp;{wszystkie}
          </span>
        ) : (
          <>
            umiesz <span className="liczby">{umiem}</span> z&nbsp;<span className="liczby">{wszystkie}</span>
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
        <StanKart postep={postep} karty={talia.karty} czesci={czesciTalii(talia)} />
      </span>
    </Link>
  );
}
