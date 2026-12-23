const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Escapa texto externo y sustituye codepoints prohibidos por XML 1.0. */
export const esc = (value: string | number): string => {
  let safe = '';
  for (const character of String(value)) {
    const point = character.codePointAt(0)!;
    safe +=
      (point < 0x20 && point !== 9 && point !== 10 && point !== 13) ||
      (point >= 0xd800 && point <= 0xdfff) ||
      point === 0xfffe ||
      point === 0xffff
        ? '\uFFFD'
        : character;
  }
  return safe.replace(/[&<>"']/g, (ch) => ESCAPES[ch] ?? ch);
};

/** 1234 -> "1.2k", 1_500_000 -> "1.5M", 999_999 -> "1M" */
export function compactNumber(n: number): string {
  if (n < 1000) return String(n);
  const units = [
    { v: 1e3, s: 'k' },
    { v: 1e6, s: 'M' },
  ];
  for (const { v, s } of units) {
    const rounded = Number((n / v).toFixed(1));
    // Rounding can reach 1000, which belongs to the next unit.
    if (rounded < 1000) return `${rounded}${s}`;
  }
  return `${Number((n / 1e9).toFixed(1))}B`;
}

const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

/** Truncates at grapheme boundaries, leaving space for the ellipsis. */
export function truncate(s: string, max: number): string {
  if (max <= 0) return '';
  const characters = Array.from(graphemes.segment(s), ({ segment }) => segment);
  return characters.length <= max
    ? s
    : `${characters
        .slice(0, max - 1)
        .join('')
        .trimEnd()}…`;
}
