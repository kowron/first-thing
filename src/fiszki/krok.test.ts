import { describe, expect, it } from 'vitest';
import { nastepnyKrok } from './krok';
import { oznaczKarte, pustyPostepFiszek } from './postep';
import { talia, type Karta, type TaliaTekstu } from './talie';

const t = talia('rozdz-19') as TaliaTekstu;
const umiej = (karty: readonly Karta[]) =>
  karty.reduce((p, k) => oznaczKarte(p, k, true, undefined, 1), pustyPostepFiszek());

describe('nastepnyKrok', () => {
  it('na początku prowadzi do pierwszego poziomu', () => {
    const k = nastepnyKrok(pustyPostepFiszek(), t);
    expect(k.tekst).toBe('Zacznij poziom 1');
    expect(k.do).toBe('/fiszki/rozdz-19/nauka?poziom=1');
  });

  it('po umianym poziomie prowadzi do następnego', () => {
    expect(nastepnyKrok(umiej(t.poziomy[0].karty), t).tekst).toBe('Zacznij poziom 2');
  });

  it('wraca do zaczętego poziomu, także gdy wcześniejszy jest nietknięty', () => {
    expect(nastepnyKrok(umiej(t.poziomy[2].karty.slice(0, 2)), t).tekst).toBe('Dokończ poziom 3');
    expect(nastepnyKrok(oznaczKarte(pustyPostepFiszek(), t.poziomy[1].karty[0], false), t).tekst).toBe('Dokończ poziom 2');
  });

  it('przy filtrze klinicznym pomija poziomy bez takich kart', () => {
    const k = nastepnyKrok(pustyPostepFiszek(), t, true);
    expect(k.poziom!.karty.some((x) => x.kliniczna)).toBe(true);
    expect(k.do).toContain('kliniczne=1');
  });

  it('gdy wszystko umiane, proponuje powtórkę', () => {
    expect(nastepnyKrok(umiej(t.karty), t)).toEqual({ do: '/fiszki/rozdz-19/nauka', tekst: 'Powtórz cały rozdział' });
    expect(nastepnyKrok(pustyPostepFiszek(), talia('preparaty-1')!).tekst).toBe('Zacznij zdjęcia');
  });
});
