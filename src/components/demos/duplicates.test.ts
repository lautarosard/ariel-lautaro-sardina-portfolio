import { describe, expect, test } from 'vitest';
import { checkEntry, gdeCore } from './duplicates';

describe('gdeCore', () => {
  test.each([
    'EX-2026-00481502',
    'ex 2026 481502',
    'EX202600481502',
    '2026/481502',
    ' EX - 2026 - 00481502- ',
  ])('reads the same core from %j', (text) => {
    expect(gdeCore(text)).toBe('2026-481502');
  });

  test('tells years and numbers apart', () => {
    expect(gdeCore('EX-2025-00481502')).not.toBe(gdeCore('EX-2026-00481502'));
    expect(gdeCore('EX-2026-00481503')).not.toBe(gdeCore('EX-2026-00481502'));
  });

  test.each(['', 'EX', 'EX-2026', 'EX-2026-', 'hola', '2026-0000'])(
    'returns null for %j',
    (text) => {
      expect(gdeCore(text)).toBeNull();
    },
  );
});

describe('checkEntry', () => {
  const records = [{ code: 'EX-2026-00481502' }, { code: 'EX-2025-00913077' }];

  test('finds a duplicate written another way', () => {
    expect(checkEntry('ex202500913077', records)).toEqual({
      status: 'duplicate',
      record: records[1],
    });
  });

  test('reports a new number with its core', () => {
    expect(checkEntry('EX-2026-00500123', records)).toEqual({ status: 'new', core: '2026-500123' });
  });

  test('reports an incomplete entry', () => {
    expect(checkEntry('EX-2026-', records)).toEqual({ status: 'incomplete' });
  });
});
