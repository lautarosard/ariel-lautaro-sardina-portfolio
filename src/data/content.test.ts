import { describe, expect, test } from 'vitest';
import { en } from './en';
import { es } from './es';
import { pickCv } from './pickCv';
import { getContent } from './portfolio';

/** Every string of a dictionary with its path, arrays included. */
function strings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  return Object.entries(value as object).flatMap(([key, child]) =>
    strings(child, `${path}.${key}`),
  );
}
const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe('both languages', () => {
  test('have the same structure', () => {
    const paths = (copy: unknown) => strings(copy).map(([path]) => path);
    expect(paths(en).sort()).toEqual(paths(es).sort());
  });

  test('have the same number of cases, highlights, services, jobs and records', () => {
    const count = (lang: string) => {
      const content = getContent(lang);
      return [
        content.caseStudies.length,
        content.caseStudies.flatMap((study) => study.highlights).length,
        content.services.length,
        content.experience.length,
        content.duplicateDetector.records.length,
      ];
    };
    expect(count('en')).toEqual(count('es'));
    expect(count('es')).toEqual([2, 8, 3, 3, 3]);
  });

  test('use the same placeholders', () => {
    const english = new Map(strings(en));
    for (const [path, text] of strings(es)) {
      expect(placeholders(english.get(path) ?? ''), path).toEqual(placeholders(text));
    }
  });

  test('leave no string empty', () => {
    for (const [path, text] of [...strings(es), ...strings(en)]) {
      expect(text.trim(), path).not.toBe('');
    }
  });
});

describe('pickCv', () => {
  const files = { es: 'es.pdf', en: 'en.pdf' };
  const only =
    (...present: string[]) =>
    (file: string) =>
      present.includes(file);

  test('prefers the PDF of the page language', () => {
    expect(pickCv('en', files, only('es.pdf', 'en.pdf'))).toEqual({ href: 'en.pdf', lang: 'en' });
  });

  test('falls back to the Spanish PDF, and offers nothing without one', () => {
    expect(pickCv('en', files, only('es.pdf'))).toEqual({ href: 'es.pdf', lang: 'es' });
    expect(pickCv('es', files, only('en.pdf'))).toBeNull();
    expect(pickCv('en', files, only())).toBeNull();
  });
});
