import { describe, expect, it } from 'vitest';
import type { Preparat } from '../dane/typy';
import { normalizuj, odlegloscEdycyjna, sprawdzWpisanaOdpowiedz } from './odpowiedzi';

const p = (id: string, nazwa: string, aliasy?: string[]): Preparat => ({
  id,
  nazwa,
  aliasy,
  zajecia: 1,
  grupa: 'G',
  obrazy: [{ plik: `${id}/1.svg`, zrodlo: 'inne' }],
});

const plaski = p('plaski', 'Nabłonek jednowarstwowy płaski', ['śródbłonek']);
const szescienny = p('szescienny', 'Nabłonek jednowarstwowy sześcienny');
const nerw = p('nerw', 'Nerw', ['pień nerwowy']);
const wszystkie = [plaski, szescienny, nerw];

describe('normalizuj', () => {
  it('usuwa polskie znaki, wielkość liter, myślniki i nadmiarowe spacje', () => {
    expect(normalizuj('  Nabłonek   JEDNOWARSTWOWY—płaski ')).toBe('nablonek jednowarstwowy plaski');
    expect(normalizuj('Źdźbło-Łąki_żółć')).toBe('zdzblo laki zolc');
    expect(normalizuj('mięsień (gładki).')).toBe('miesien gladki');
  });

  it('zwraca pusty napis dla samych spacji i znaków', () => {
    expect(normalizuj('  - . ')).toBe('');
  });
});

describe('odlegloscEdycyjna', () => {
  it('liczy wstawienia, usunięcia i zamiany', () => {
    expect(odlegloscEdycyjna('kot', 'kot')).toBe(0);
    expect(odlegloscEdycyjna('kot', 'kos')).toBe(1);
    expect(odlegloscEdycyjna('kot', 'kotek')).toBe(2);
    expect(odlegloscEdycyjna('', 'abc')).toBe(3);
  });
});

describe('sprawdzWpisanaOdpowiedz', () => {
  it('akceptuje nazwę bez polskich znaków i w innej wielkości liter', () => {
    expect(sprawdzWpisanaOdpowiedz('NABLONEK jednowarstwowy plaski', plaski, wszystkie).poprawna).toBe(true);
  });

  it('akceptuje aliasy', () => {
    expect(sprawdzWpisanaOdpowiedz('srodblonek', plaski, wszystkie).poprawna).toBe(true);
    expect(sprawdzWpisanaOdpowiedz('Pień-nerwowy', nerw, wszystkie).poprawna).toBe(true);
  });

  it('dopuszcza do dwóch literówek przy nazwach od 8 znaków', () => {
    expect(sprawdzWpisanaOdpowiedz('nablonek jednowarstwowy plasky', plaski).poprawna).toBe(true);
    expect(sprawdzWpisanaOdpowiedz('nablonk jednowarstwowy plasky', plaski).poprawna).toBe(true);
    expect(sprawdzWpisanaOdpowiedz('nabonk jednowarstwowy plasky', plaski).poprawna).toBe(false);
  });

  it('nie dopuszcza literówek przy krótkich nazwach', () => {
    expect(sprawdzWpisanaOdpowiedz('nerw', nerw).poprawna).toBe(true);
    expect(sprawdzWpisanaOdpowiedz('nerf', nerw).poprawna).toBe(false);
  });

  it('nazwa innego preparatu jest błędem i jest rozpoznawana', () => {
    const wynik = sprawdzWpisanaOdpowiedz('nabłonek jednowarstwowy sześcienny', plaski, wszystkie);
    expect(wynik).toEqual({ poprawna: false, rozpoznanoJako: 'szescienny' });
  });

  it('pusta odpowiedź jest błędna', () => {
    expect(sprawdzWpisanaOdpowiedz('   ', plaski, wszystkie).poprawna).toBe(false);
  });
});
