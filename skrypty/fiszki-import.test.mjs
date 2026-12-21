import { describe, expect, it } from 'vitest';
import { plikDanych, sprawdzKarty, wczytajPlik } from './fiszki-import.mjs';

const TALIE = [
  { id: 'rozdz-5', rozdzialy: [5] },
  { id: 'rozdz-12', rozdzialy: [12] },
];

describe('odczyt pliku', () => {
  it('czyta talię przypisaną do window', () => {
    const t = wczytajPlik('a.js', '/* opis */ window.DECK12 = { cards: [[1, 12, "T", "P?", "O", 11, 0]] };');
    expect(t).toEqual([{ zmienna: 'DECK12', karty: [[1, 12, 'T', 'P?', 'O', 11, 0]] }]);
  });

  it('nie daje dostępu do Node ani do sieci', () => {
    expect(() => wczytajPlik('zly.js', 'require("fs"); window.D = { cards: [] };')).toThrow(/zly\.js/);
    expect(() => wczytajPlik('zly.js', 'process.exit(1);')).toThrow(/zly\.js/);
  });

  it('przerywa pętlę bez końca', () => {
    expect(() => wczytajPlik('petla.js', 'while (true) {}')).toThrow(/petla\.js/);
  });

  it('odrzuca plik bez talii', () => {
    expect(() => wczytajPlik('pusty.js', 'var x = 1;')).toThrow(/żadnej talii/);
  });
});

describe('walidacja kart', () => {
  it('przepuszcza poprawne karty i uzupełnia brakujące pola', () => {
    const { karty, bledy } = sprawdzKarty(
      [{ plik: 'a.js', karty: [[4, 5, ' Aspekty kliniczne ', 'P?', 'O'], [7, 12, 'Krew', 'P2?', 'O2', 11, 1]] }],
      TALIE,
      'Aspekty kliniczne',
    );
    expect(bledy).toEqual([]);
    expect(karty).toEqual([
      [4, 5, 'Aspekty kliniczne', 'P?', 'O', 0, 1],
      [7, 12, 'Krew', 'P2?', 'O2', 11, 1],
    ]);
  });

  it('wyłapuje powtórzone klucze, puste pola i nieznane rozdziały', () => {
    const { bledy } = sprawdzKarty(
      [
        { plik: 'a.js', karty: [[1, 5, 'T', 'P', 'O']] },
        { plik: 'b.js', karty: [[1, 5, 'T', 'P', 'O'], [2, 99, 'T', 'P', 'O'], [3, 5, 'T', '  ', 'O'], [4, 5, 'T', 'P', ''], 'śmieć'] },
      ],
      TALIE,
      'X',
    );
    expect(bledy).toHaveLength(5);
    expect(bledy[0]).toMatch(/powtórzony klucz/);
    expect(bledy[1]).toMatch(/nieznany rozdział 99/);
    expect(bledy[2]).toMatch(/puste pytanie/);
    expect(bledy[3]).toMatch(/pusta odpowiedź/);
    expect(bledy[4]).toMatch(/zły format/);
  });

  it('ostrzega o znacznikach spoza listy i pustej talii', () => {
    const { ostrzezenia, bledy } = sprawdzKarty([{ plik: 'a.js', karty: [[1, 5, 'T', 'P', '<span>O</span><b>x</b>']] }], TALIE, 'X');
    expect(bledy).toEqual([]);
    expect(ostrzezenia.join('\n')).toMatch(/span/);
    expect(ostrzezenia.join('\n')).toMatch(/rozdz-12: brak kart/);
  });
});

describe('plik danych', () => {
  it('ma adnotację i jest powtarzalny', () => {
    const k = [[1, 5, 'T', 'P', 'O', 0, 0]];
    const a = plikDanych(k, ['a.js']);
    expect(a).toContain('nie edytuj ręcznie');
    expect(a).toContain('[1,5,"T","P","O",0,0],');
    expect(plikDanych(k, ['a.js'])).toBe(a);
  });
});
