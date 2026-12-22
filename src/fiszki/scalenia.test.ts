import { describe, expect, it } from 'vitest';
import type { PostepFiszek } from './postep';
import { przeniesRozlaczone, przeniesScalone } from './scalenia';

const postep = (umiem: string[], nie?: string[]): PostepFiszek => ({
  wersja: 1,
  talie: { 'rozdz-9': nie ? { umiem, nie, ostatnio: 5 } : { umiem, ostatnio: 5 } },
  ostatniaTalia: 'rozdz-9',
});
const S = [[409001, [9001, 9002]], [409002, [9003, 309001]]] as const;

describe('przeniesienie postępu na scalone karty', () => {
  it('scalona karta jest umiana, gdy umiane były wszystkie części', () => {
    expect(przeniesScalone(postep(['9001', '9002', '9050']), S)).toEqual(postep(['9050', '409001']));
  });

  it('gdy części nie znam, karta wraca do nauki, a „jeszcze nie” się przenosi', () => {
    expect(przeniesScalone(postep(['9003']), S)).toEqual(postep([]));
    expect(przeniesScalone(postep(['9001'], ['9002']), S)).toEqual(postep([], ['409001']));
  });

  it('drugie wywołanie niczego nie zmienia, a nowa odpowiedź ma pierwszeństwo przed starym zapisem', () => {
    const raz = przeniesScalone(postep(['9001', '9002']), S);
    expect(przeniesScalone(raz, S)).toBe(raz);
    expect(przeniesScalone(postep(['9001', '9002'], ['409001']), S)).toEqual(postep([], ['409001']));
  });

  it('bez postępu i bez scaleń zwraca to samo', () => {
    const p = postep(['9050']);
    expect(przeniesScalone(p, S)).toBe(p);
    expect(przeniesScalone(p, [])).toBe(p);
  });
});

describe('przeniesienie postępu z rozdzielonej karty', () => {
  const R = [[402010, [2001, 402501]]] as const;

  it('kto umiał całą kartę, umie jej części; „jeszcze nie” też przechodzi', () => {
    expect(przeniesRozlaczone(postep(['402010', '2050']), R)).toEqual(postep(['2001', '402501', '2050']));
    expect(przeniesRozlaczone(postep(['2050'], ['402010']), R)).toEqual(postep(['2050'], ['2001', '402501']));
  });

  it('bez takiej karty nic nie zmienia', () => {
    const p = postep(['2050']);
    expect(przeniesRozlaczone(p, R)).toBe(p);
  });
});
