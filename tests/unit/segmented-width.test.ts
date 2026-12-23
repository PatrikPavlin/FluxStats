import { expect, it } from 'bun:test';
import { segmentedBar } from '@/cards/sections';
import { resolveTheme } from '@/themes';

it('fits tiny language shares in the bar without clipping the last segment', () => {
  const width = 402;
  const { svg } = segmentedBar({
    id: 'test',
    languages: [0.999, 0.0008, 0.0002].map((share, i) => ({
      share,
      name: String(i),
      color: null,
      bytes: 1,
      isOther: false,
    })),
    x: 24,
    y: 80,
    width,
    theme: resolveTheme('graphite'),
    palette: 'theme',
  });
  const segments = [
    ...svg.matchAll(/<rect x="([\d.]+)" y="80" width="([\d.]+)" height="8" fill=/g),
  ];
  expect(segments.length).toBe(3);
  const last = segments.at(-1)!;
  expect(Number(last[1]) + Number(last[2])).toBeCloseTo(24 + width);
  expect(Number(last[2])).toBeCloseTo(1);
});
