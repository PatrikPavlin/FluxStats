import { describe, expect, it } from 'bun:test';
import { app } from '@/app';

describe('microcard numeric input', () => {
  it('rejects whitespace-only percentages and nondecimal bases instead of drawing zero or another value', async () => {
    for (const percent of [' ', '0x32', '0b10', '0o10']) {
      const response = await app.request(
        `/api/microcards/static?label=x&kind=progress&percent=${encodeURIComponent(percent)}`,
      );
      expect(await response.text()).toContain('Could not render card');
      expect(response.headers.get('Cache-Control')).toContain('max-age=60');
    }
  });

  it('rejects nondecimal series entries and accepts decimal percentages with spaces', async () => {
    for (const points of ['0,0x32', '0,0b10', '0, ']) {
      const response = await app.request(
        `/api/microcards/static?label=x&points=${encodeURIComponent(points)}`,
      );
      expect(await response.text()).toContain('Could not render card');
    }
    const valid = await app.request(
      '/api/microcards/static?label=x&kind=progress&percent=%200.5%20',
    );
    expect(await valid.text()).toContain('data-percent="0.5"');
  });
});
