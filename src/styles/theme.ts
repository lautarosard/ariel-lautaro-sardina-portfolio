export type Theme = 'light' | 'dark';

export const STORAGE_KEY = 'theme';

/** Browser bar colours. Meta tags cannot read CSS variables, so a test keeps them equal to --color-brand. */
export const themeColors: Record<Theme, string> = { light: '#1f3fe0', dark: '#1b36c4' };

/**
 * A saved choice wins; anything else follows the system.
 * Self-contained on purpose: Base.astro inlines its source to run before the first paint.
 */
export function resolveTheme(saved: unknown, systemDark: boolean): Theme {
  return saved === 'light' || saved === 'dark' ? saved : systemDark ? 'dark' : 'light';
}
