import { expect, it } from 'bun:test';
import { renderCalendarCard } from '@/cards/contributions';
import { resolveTheme } from '@/themes';

const options = { theme: resolveTheme('graphite'), hideBorder: false, animate: false };

it('keeps the calendar heading and legend inside the card for an empty range', () => {
  const svg = renderCalendarCard({ login: 'test', total: 0, weeks: [] }, options);
  expect(svg).toContain('width="450"');
  const lessX = Number(svg.match(/<text class="small" x="([^"]+)"[^>]*>Less<\/text>/)?.[1]);
  expect(lessX).toBeGreaterThan(0);
});

it('puts the busiest day on a separate footer row when the range is narrow', () => {
  const svg = renderCalendarCard(
    { login: 'test', total: 3, weeks: [[{ date: '2026-12-06', count: 3, level: 1, weekday: 0 }]] },
    options,
  );
  const busiestY = Number(svg.match(/<text class="small"[^>]*y="([^"]+)">Busiest day:/)?.[1]);
  const lessY = Number(svg.match(/<text class="small"[^>]*y="([^"]+)"[^>]*>Less<\/text>/)?.[1]);
  expect(lessY - busiestY).toBe(18);
});
