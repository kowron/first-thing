import { describe, expect, it } from 'vitest';
import { czasLotu, predkosc, prog, rodzajRuchu, rozstrzygnij } from './gest';

const TELEFON = 358; // karta na ekranie 390 px
const KOMPUTER = 780;

describe('próg', () => {
  it('to 28% szerokości karty, ale najwyżej 110 px', () => {
    expect(prog(328)).toBeCloseTo(91.84);
    expect(prog(TELEFON)).toBeCloseTo(100.24);
    expect(prog(KOMPUTER)).toBe(110);
  });

  it('puszczona za progiem odlatuje: w prawo „umiem”, w lewo „jeszcze nie”', () => {
    expect(rozstrzygnij(101, 0, TELEFON)).toBe('umiem');
    expect(rozstrzygnij(-101, 0, TELEFON)).toBe('nie');
    expect(rozstrzygnij(110, 0, KOMPUTER)).toBe('umiem');
  });

  it('puszczona tuż przed progiem wraca na miejsce', () => {
    expect(rozstrzygnij(100, 0, TELEFON)).toBeNull();
    expect(rozstrzygnij(-100, 0.2, TELEFON)).toBeNull();
    expect(rozstrzygnij(0, 0, TELEFON)).toBeNull();
  });
});

describe('szybkie machnięcie', () => {
  it('wystarczy, choć karta nie doszła do progu', () => {
    expect(rozstrzygnij(40, 0.9, TELEFON)).toBe('umiem');
    expect(rozstrzygnij(-40, -0.9, TELEFON)).toBe('nie');
  });

  it('drgnięcie palca to za mało, nawet bardzo szybkie', () => {
    expect(rozstrzygnij(15, 2, TELEFON)).toBeNull();
  });

  it('odrzucona z powrotem na środek wraca, nawet zza progu', () => {
    expect(rozstrzygnij(130, -0.8, TELEFON)).toBeNull();
    expect(rozstrzygnij(-130, 0.8, TELEFON)).toBeNull();
    // Lekkie cofnięcie palca przy puszczaniu to jeszcze nie rezygnacja.
    expect(rozstrzygnij(130, -0.2, TELEFON)).toBe('umiem');
  });
});

describe('prędkość', () => {
  it('liczy się z ostatnich 100 ms', () => {
    const probki = [
      { x: 0, t: 0 },
      { x: 10, t: 400 },
      { x: 30, t: 440 },
      { x: 60, t: 480 },
    ];
    // Sto ms wcześniej (t = 380) karta była na 9,5 px.
    expect(predkosc(probki, 480)).toBeCloseTo(50.5 / 100);
  });

  it('palec, który stanął przed puszczeniem, już nie macha', () => {
    const probki = [
      { x: 0, t: 0 },
      { x: 60, t: 60 },
    ];
    expect(predkosc(probki, 60)).toBe(1);
    expect(predkosc(probki, 300)).toBe(0);
    expect(rozstrzygnij(60, predkosc(probki, 300), TELEFON)).toBeNull();
  });

  it('machnięcie, które przyszło jednym zdarzeniem, liczy się od przyłożenia palca', () => {
    const probki = [
      { x: 0, t: 0 },
      { x: 62, t: 70 },
    ];
    expect(rozstrzygnij(62, predkosc(probki, 74), TELEFON)).toBe('umiem');
    // Także wtedy, gdy wolniejszy telefon dostarczył je dopiero po ponad 100 ms.
    expect(rozstrzygnij(62, predkosc([probki[0], { x: 62, t: 105 }], 110), TELEFON)).toBe('umiem');
    // Palec leżał chwilę nieruchomo: to już nie jest machnięcie, tylko przesunięcie za krótkie.
    expect(rozstrzygnij(62, predkosc([probki[0], { x: 62, t: 600 }], 640), TELEFON)).toBeNull();
  });

  it('bez próbek jest zerowa', () => {
    expect(predkosc([], 10)).toBe(0);
    expect(predkosc([{ x: 5, t: 10 }], 10)).toBe(0);
  });
});

describe('rodzaj ruchu', () => {
  it('mały ruch to jeszcze dotknięcie, więc karta się odwróci', () => {
    expect(rodzajRuchu(5, -6)).toBe('dotkniecie');
  });

  it('w bok przesuwa kartę, w pionie przewija stronę', () => {
    expect(rodzajRuchu(-12, 5)).toBe('karta');
    expect(rodzajRuchu(5, 20)).toBe('strona');
    expect(rodzajRuchu(10, 10)).toBe('strona');
  });
});

it('lot trwa od 170 do 300 ms, tym krócej, im szybsze machnięcie', () => {
  expect(czasLotu(450, 0)).toBe(281);
  expect(czasLotu(450, 5)).toBe(170);
  expect(czasLotu(2000, 1)).toBe(300);
  expect(czasLotu(-450, -2)).toBe(225);
});
