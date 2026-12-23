import { expect, it } from 'bun:test';
import { renderLanguagesCard } from '@/cards/languages';
import { renderProfileCard } from '@/cards/profile';
import { resolveTheme } from '@/themes';
import { sampleCalendar } from '@tests/fixtures/contributions';
import { sampleStats } from '@tests/fixtures/stats';

const opts = {
  theme: resolveTheme('graphite'),
  hideBorder: false,
  animate: false,
  palette: 'theme' as const,
};
const languages = [
  { name: 'Large', color: null, bytes: 9999, share: 0.9999, isOther: false },
  { name: 'Tiny', color: null, bytes: 1, share: 0.0001, isOther: false },
];

it.each(['bars', 'compact'] as const)(
  'escapes the tiny-share prefix in the %s layout',
  (layout) => {
    const svg = renderLanguagesCard('test', languages, { ...opts, layout });
    expect(svg).toContain('&lt;0.1%');
    expect(svg).not.toContain('<0.1%');
  },
);

it('escapes tiny shares in the combined profile card', () => {
  const svg = renderProfileCard(
    { stats: sampleStats, calendar: sampleCalendar(), languages },
    { ...opts, showIcons: false },
  );
  expect(svg).toContain('&lt;0.1%');
  expect(svg).not.toContain('<0.1%');
});
