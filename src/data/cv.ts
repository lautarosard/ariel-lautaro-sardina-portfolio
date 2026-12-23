import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pickCv } from './pickCv';
import { cvFiles } from './portfolio';
import type { Lang } from './types';

/** Checked at build time, so the site never offers a download that would fail. */
export const cvFor = (lang: Lang) =>
  pickCv(lang, cvFiles, (file) => existsSync(join(process.cwd(), 'public', file)));
