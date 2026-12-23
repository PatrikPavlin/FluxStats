import { describe, expect, it } from 'bun:test';
import { app } from '@/app';
import { DEFAULT_THEME, themes } from '@/themes';

describe('error-card theme fallback', () => {
  const endpoints = [
    '/api/github/stats',
    '/api/decor/divider',
    '/api/badges/github/unknown',
    '/api/badges/npm/downloads',
    '/api/microcards/static',
    '/api/microcards/github/commits',
    '/api/badges/preset/unknown',
  ];
  for (const theme of ['constructor', '__proto__', 'toString', 'no-such-theme']) {
    it(`renders an SVG in the default palette for ${theme}`, async () => {
      for (const endpoint of endpoints) {
        const response = await app.request(`${endpoint}?theme=${theme}`);
        const svg = await response.text();
        expect(response.status).toBe(200);
        expect(response.headers.get('content-type')).toContain('image/svg+xml');
        expect(svg).toContain('Could not render card');
        expect(svg).toContain(themes[DEFAULT_THEME].background);
        expect(svg).not.toContain('undefined');
      }
    });
  }
});
