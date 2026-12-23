import { describe, expect, it } from 'bun:test';

const script = new URL('../../public/assets/badge-snippets.js', import.meta.url).href;
const { badgeSnippets, presetCopyLink } = await import(script);
const links = { github: 'https://github.com/user', discord: 'https://discord.gg/invite' };
const state = {
  link_badge: 'true',
  source: 'preset',
  preset: 'social',
  preset_item: 'github',
  link: 'https://github.com/custom',
};

describe('gallery preset copy links', () => {
  it('copies the custom link for the selected badge and supports removing it', () => {
    const url = 'https://fluxstats.example/badge';
    const link = presetCopyLink(state, 'social', 'github', links);
    expect(badgeSnippets(url, 'GitHub', link).markdown).toContain('https://github.com/custom');
    expect(presetCopyLink({ ...state, link: '' }, 'social', 'github', links)).toBe('');
  });

  it('uses each non-selected badge’s own link and respects the link toggle', () => {
    expect(presetCopyLink(state, 'social', 'discord', links)).toBe(links.discord);
    expect(presetCopyLink({ ...state, link_badge: 'false' }, 'social', 'github', links)).toBe('');
  });
});
