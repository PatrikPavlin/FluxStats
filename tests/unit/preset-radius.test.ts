import { describe, expect, it } from 'bun:test';
import { app } from '@/app';

describe('preset radius validation', () => {
  it('enforces the same radius-to-height limit as static badges', async () => {
    for (const path of ['/api/badges/preset/social', '/api/badges/preset/social/telegram']) {
      const invalid = await app.request(`${path}?height=20&radius=11`);
      expect(await invalid.text()).toContain('radius: Radius must be at most half the height');
      expect(invalid.headers.get('Cache-Control')).toContain('max-age=60');
      const valid = await app.request(`${path}?height=20&radius=10`);
      expect(await valid.text()).not.toContain('Could not render card');
      expect(valid.headers.get('Cache-Control')).toContain('max-age=86400');
    }
  });
});
