/** A file number reduced to year and number, so spacing and leading zeros do not matter. */
export function gdeCore(text: string): string | null {
  const m = text.match(/(?<!\d)(20\d{2})[\s\-_/.]*(\d{1,9})(?!\d)/);
  if (!m) return null;
  const number = Number(m[2]);
  return number > 0 ? `${m[1]}-${number}` : null;
}

export type Check<T> =
  { status: 'duplicate'; record: T } | { status: 'new'; core: string } | { status: 'incomplete' };

export function checkEntry<T extends { code: string }>(text: string, records: T[]): Check<T> {
  const core = gdeCore(text);
  if (!core) return { status: 'incomplete' };
  const record = records.find((candidate) => gdeCore(candidate.code) === core);
  return record ? { status: 'duplicate', record } : { status: 'new', core };
}
