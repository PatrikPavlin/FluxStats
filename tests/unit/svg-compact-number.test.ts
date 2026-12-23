import { describe, expect, it } from 'bun:test';
import { compactNumber } from '@/lib/svg';

describe('compact numbers', () => {
  it.each([
    [0, '0'],
    [999, '999'],
    [1_000, '1k'],
    [1_234, '1.2k'],
    [999_900, '999.9k'],
    [999_949, '999.9k'],
    [999_950, '1M'],
    [999_999, '1M'],
    [1_000_000, '1M'],
    [1_500_000, '1.5M'],
    [999_900_000, '999.9M'],
    [999_999_999, '1B'],
    [1_000_000_000, '1B'],
  ])('formats %d as %s', (value, expected) => {
    expect(compactNumber(value)).toBe(expected);
  });
});
