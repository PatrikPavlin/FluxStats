import { describe, expect, it } from 'bun:test';
import { esc } from '@/lib/svg';

describe('SVG escaping', () => {
  it('replaces every forbidden BMP noncharacter in XML 1.0', () => {
    expect(esc('left\uFFFE\uFFFFright')).toBe('left\uFFFD\uFFFDright');
  });

  it('keeps valid neighboring codepoints and still escapes markup', () => {
    expect(esc('\uFFFD🩰&<\t')).toBe('\uFFFD🩰&amp;&lt;\t');
  });
});
