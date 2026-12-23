import { describe, expect, it } from 'bun:test';

const script = new URL('../../public/assets/copy-snippet.js', import.meta.url).href;
const { currentSnippet } = await import(script);

describe('copying Studio snippets', () => {
  it('reads the refreshed snippet instead of the last debounced preview', () => {
    const target = { textContent: 'old username' };
    expect(
      currentSnippet(() => {
        target.textContent = 'new username';
      }, target),
    ).toBe('new username');
  });

  it('does not retain the previous snippet when the current form is invalid', () => {
    const target = { textContent: 'old valid username' };
    expect(
      currentSnippet(() => {
        target.textContent = '';
      }, target),
    ).toBe('');
    expect(currentSnippet(() => {}, undefined)).toBe('');
  });
});
