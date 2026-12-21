import type { CSSProperties } from 'react';
import { napisTalii, okladkaTalii } from '../fiszki/opis';
import { ileUmiem, type PostepFiszek } from '../fiszki/postep';
import { idsKart, type Talia } from '../fiszki/talie';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

/**
 * Wierzch talii: stos trzech kart. Zdjęcie na wierzchu jest tym ostrzejsze,
 * im więcej kart z talii umiesz (ta sama miara co w całej aplikacji). Talia z pytaniami
 * ma na wierzchu numer rozdziału — on wyostrza się tak samo.
 */
export function Stos({ talia, postep, duzy = false }: { talia: Talia; postep: PostepFiszek; duzy?: boolean }) {
  const umiem = talia.karty.length ? ileUmiem(postep, talia.id, idsKart(talia)) / talia.karty.length : 0;
  const src = okladkaTalii(talia);
  const napis = napisTalii(talia);
  // Na małej okładce wystarczy słabsze rozmycie niż na dużych zdjęciach: struktura ma być widać.
  const styl = { '--rozmycie-talii': `${((1 - umiem) * 2.6).toFixed(2)}px` } as CSSProperties;
  return (
    <span className={`stos${duzy ? ' stos--duzy' : ''}`} style={styl} aria-hidden="true">
      <span className="stos__karta stos__karta--3" />
      <span className="stos__karta stos__karta--2" />
      <span className="stos__karta stos__karta--1">
        {src ? (
          <ZdjeciePreparatu src={src} alt="" loading="lazy" maly />
        ) : (
          <span className={`stos__litery${napis ? ' stos__litery--rozdzial' : ''}`}>{napis ?? 'Aa'}</span>
        )}
      </span>
    </span>
  );
}
