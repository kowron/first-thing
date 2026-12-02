import { describe, expect, it } from 'vitest';
import { preparatow } from './tekst';

describe('odmiana', () => {
  it('odmienia „preparat” po liczebniku', () => {
    expect([1, 2, 4, 5, 12, 14, 22, 25, 0].map(preparatow)).toEqual([
      '1 preparat',
      '2 preparaty',
      '4 preparaty',
      '5 preparatów',
      '12 preparatów',
      '14 preparatów',
      '22 preparaty',
      '25 preparatów',
      '0 preparatów',
    ]);
  });
});
