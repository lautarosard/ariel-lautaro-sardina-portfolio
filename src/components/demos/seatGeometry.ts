/** Schematic theatre: every arc shares one centre, and angle 0 points up. */

export type SectionKind = 'stalls' | 'box' | 'upper';

export interface Place {
  id: string;
  section: SectionKind;
  /** 1 is the row closest to the stage. Boxes are a single row. */
  row: number;
  /** Numbered from left to right. */
  number: number;
  x: number;
  y: number;
  /** Degrees from vertical. Only boxes are drawn rotated. */
  angle: number;
  sold: boolean;
}

export const VIEW_BOX = { x: 12, y: 52, width: 776, height: 508 };
export const CENTER = { x: 400, y: 520 };
export const SEAT_RADIUS = 9;
export const BOX_SIZE = { width: 52, height: 30, corner: 7 };
export const INITIAL_PLACE_ID = 'box-7';

const SECTIONS: {
  section: SectionKind;
  spread: number;
  rows: [radius: number, count: number][];
}[] = [
  {
    section: 'stalls',
    spread: 52,
    rows: [
      [118, 9],
      [148, 11],
      [178, 13],
      [208, 15],
      [238, 17],
      [268, 19],
    ],
  },
  { section: 'box', spread: 78, rows: [[322, 15]] },
  {
    section: 'upper',
    spread: 56,
    rows: [
      [384, 23],
      [414, 25],
      [444, 27],
    ],
  },
];

const SOLD_PERCENT = 40;

/** FNV-1a: spreads the sold places evenly and gives the same result on every build. */
function hash(text: string): number {
  let value = 0x811c9dc5;
  for (const char of text) {
    value = Math.imul(value ^ char.charCodeAt(0), 0x01000193);
  }
  return value >>> 0;
}

// Rounded so server and browser render identical attributes.
const round = (value: number) => Math.round(value * 100) / 100;

export function buildPlaces(): Place[] {
  return SECTIONS.flatMap(({ section, spread, rows }) =>
    rows.flatMap(([radius, count], rowIndex) =>
      Array.from({ length: count }, (_, index) => {
        const angle = -spread + (2 * spread * index) / (count - 1);
        const radians = (angle * Math.PI) / 180;
        const row = rowIndex + 1;
        const number = index + 1;
        const id = section === 'box' ? `box-${number}` : `${section}-${row}-${number}`;
        return {
          id,
          section,
          row,
          number,
          x: round(CENTER.x + radius * Math.sin(radians)),
          y: round(CENTER.y - radius * Math.cos(radians)),
          angle: round(angle),
          sold: id !== INITIAL_PLACE_ID && hash(id) % 100 < SOLD_PERCENT,
        };
      }),
    ),
  );
}
