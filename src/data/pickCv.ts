import type { Lang } from './types';

/** The PDF to offer in a language: its own, or else the Spanish one. */
export function pickCv(
  lang: Lang,
  files: Record<Lang, string>,
  exists: (file: string) => boolean,
): { href: string; lang: Lang } | null {
  const found = [lang, 'es' as const].find((candidate) => exists(files[candidate]));
  return found ? { href: files[found], lang: found } : null;
}
