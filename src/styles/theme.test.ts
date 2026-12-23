import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { resolveTheme, themeColors } from './theme';

describe('resolveTheme', () => {
  test.each(['light', 'dark'] as const)('keeps a saved %s choice over the system', (saved) => {
    expect(resolveTheme(saved, true)).toBe(saved);
    expect(resolveTheme(saved, false)).toBe(saved);
  });

  test('follows the system without a saved choice', () => {
    expect(resolveTheme(null, true)).toBe('dark');
    expect(resolveTheme(null, false)).toBe('light');
  });

  test.each(['', 'blue', 'DARK', undefined])('ignores the invalid saved value %j', (saved) => {
    expect(resolveTheme(saved, true)).toBe('dark');
    expect(resolveTheme(saved, false)).toBe('light');
  });
});

test('the browser bar colours match the brand token', () => {
  const css = readFileSync(new URL('./global.css', import.meta.url), 'utf8');
  const brand = css.match(/--color-brand: light-dark\((#\w+), (#\w+)\)/);
  expect(brand?.slice(1)).toEqual([themeColors.light, themeColors.dark]);
});
