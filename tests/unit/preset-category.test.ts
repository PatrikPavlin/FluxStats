import { describe, expect, it } from 'bun:test';
import { app } from '@/app';

describe('preset category lookup', () => {
  it('resolves category ids case-insensitively for both strip and individual routes', async () => {
    for (const suffix of ['', '/telegram', '?items=telegram']) {
      const lower = await app.request(`/api/badges/preset/social${suffix}`);
      const upper = await app.request(`/api/badges/preset/SOCIAL${suffix}`);
      const svg = await upper.text();
      expect(svg).toBe(await lower.text());
      expect(svg).not.toContain('Could not render card');
      expect(upper.headers.get('Cache-Control')).toContain('max-age=86400');
    }
    const unknown = await app.request('/api/badges/preset/UNKNOWN');
    expect(await unknown.text()).toContain('Unknown badge preset');
  });
});
