import { describe, expect, it } from 'bun:test';

const script = new URL('../../public/assets/modal-background.js', import.meta.url).href;
const { inertBackground } = await import(script);

describe('theme library modal background', () => {
  it('disables siblings and restores preexisting inert state on close', () => {
    const header = { tagName: 'HEADER', inert: false };
    const disabled = { tagName: 'MAIN', inert: true };
    const backdrop = { tagName: 'DIV', inert: false };
    const script = { tagName: 'SCRIPT', inert: false };
    const drawer = { tagName: 'ASIDE', inert: false, parentElement: { children: [] as object[] } };
    drawer.parentElement.children = [header, disabled, backdrop, drawer, script];
    const restore = inertBackground(drawer, backdrop);
    expect(header.inert).toBe(true);
    expect(disabled.inert).toBe(true);
    expect(drawer.inert).toBe(false);
    expect(backdrop.inert).toBe(false);
    expect(script.inert).toBe(false);
    restore();
    expect(header.inert).toBe(false);
    expect(disabled.inert).toBe(true);
  });
});
