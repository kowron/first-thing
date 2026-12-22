import { describe, expect, it } from 'vitest';
import { adresObrazu } from './indeks';
import { PREPARATY } from './preparaty';
import { adresDoPytania, adresMiniatury, maWersjeDoPytania } from './wersje';

const OBRAZY = PREPARATY.flatMap((p) => p.obrazy);
const obraz = (plik: string) => OBRAZY.find((o) => o.plik === plik)!;

describe('wersje zdjęć', () => {
  it('do pytania bierze zdjęcie bez zdradzających podpisów, jeśli takie jest', () => {
    expect(adresDoPytania(obraz('krew-zaby/2.jpg'))).toMatch(/\/preparaty-pytania\/krew-zaby\/2\.jpg$/);
    expect(adresDoPytania(obraz('migdalek/3.jpg'))).toMatch(/\/preparaty-pytania\/migdalek\/3\.jpg$/);
  });

  it('zdjęcie bez podpisów nie ma drugiej wersji', () => {
    expect(adresDoPytania(obraz('krew-zaby/1.jpg'))).toBeUndefined();
  });

  it('nieznane pliki i inne formaty zostają przy oryginale', () => {
    expect(maWersjeDoPytania('nowy-preparat/1.jpg')).toBe(false);
    expect(maWersjeDoPytania('krew-zaby/2.webp')).toBe(false);
    expect(maWersjeDoPytania('')).toBe(false);
  });

  it('wersję do pytania mają 82 zdjęcia ze 100', () => {
    expect(OBRAZY).toHaveLength(100);
    expect(OBRAZY.filter((o) => maWersjeDoPytania(o.plik))).toHaveLength(82);
  });

  it('wszystkie wersje mają tę samą ścieżkę w swoich katalogach', () => {
    for (const o of OBRAZY) {
      expect(adresMiniatury(o)).toBe(adresObrazu(o).replace('/preparaty/', '/preparaty-mini/'));
      const czyste = adresDoPytania(o);
      if (czyste) expect(czyste).toBe(adresObrazu(o).replace('/preparaty/', '/preparaty-pytania/'));
    }
  });
});
