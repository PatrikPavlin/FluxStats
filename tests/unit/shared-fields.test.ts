import { describe, expect, it } from 'bun:test';

const script = new URL('../../public/assets/shared-fields.js', import.meta.url).href;
const { applySharedValue } = await import(script);

describe('shared Studio form fields', () => {
  it('keeps a default select option when the URL value is unknown', () => {
    const field = { value: 'default', options: [{ value: 'default' }, { value: 'dark' }] };
    applySharedValue(field, 'bad-theme');
    expect(field.value).toBe('default');
    applySharedValue(field, 'dark');
    expect(field.value).toBe('dark');
  });

  it('still permits an intentionally blank text field', () => {
    const field = { value: 'BUILD' };
    applySharedValue(field, '');
    expect(field.value).toBe('');
  });
});
