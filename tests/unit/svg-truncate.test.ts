import { describe, expect, it } from 'bun:test';
import { truncate } from '@/lib/svg';

describe('SVG text truncation', () => {
  it('keeps emoji, combining accents and joined sequences intact', () => {
    expect(truncate('A🩰BC', 3)).toBe('A🩰…');
    expect(truncate('e\u0301BCD', 2)).toBe('e\u0301…');
    expect(truncate('👩‍💻XYZ', 2)).toBe('👩‍💻…');
  });

  it('leaves text unchanged when it fits and respects small limits', () => {
    expect(truncate('🩰', 1)).toBe('🩰');
    expect(truncate('abc', 1)).toBe('…');
    expect(truncate('abc', 0)).toBe('');
    expect(truncate('AB C D', 4)).toBe('AB…');
  });
});
