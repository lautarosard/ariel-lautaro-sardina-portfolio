import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { profile } from './portfolio';

/** Checked at build time, so the site never offers a download that would fail. */
export const hasCv = existsSync(join(process.cwd(), 'public', profile.cv));
