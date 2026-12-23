import { describe, expect, it } from 'bun:test';
import { monoWidth } from '@/lib/text';

describe('monospace text width', () => {
  it('counts grapheme clusters rather than combining marks and joiners', () => {
    expect(monoWidth('é', 10)).toBe(6);
    expect(monoWidth('e\u0301', 10)).toBe(6);
    expect(monoWidth('👩‍💻', 10)).toBe(10);
    expect(monoWidth('🇻🇪', 10)).toBe(10);
  });

  it('counts supplementary CJK characters as wide', () => {
    expect(monoWidth('𠀀', 10)).toBe(10);
    expect(monoWidth('A界B', 10)).toBe(22);
  });
});
