import { describe, expect, test } from 'vitest';
import {
  BOX_SIZE,
  buildPlaces,
  INITIAL_PLACE_ID,
  SEAT_RADIUS,
  VIEW_BOX,
  type Place,
} from './seatGeometry';
import { fill, MAX_REACH, moveFocus, nearestPlace, selectPlace, type Direction } from './seatLogic';

const places = buildPlaces();
const byId = (id: string): Place => {
  const place = places.find((candidate) => candidate.id === id);
  if (!place) throw new Error(`Unknown place ${id}`);
  return place;
};

describe('geometry', () => {
  test('has 174 places with unique ids', () => {
    expect(places).toHaveLength(174);
    expect(new Set(places.map((place) => place.id)).size).toBe(174);
  });

  test('keeps every shape, not only its centre, inside the viewBox', () => {
    for (const place of places) {
      let halfWidth = SEAT_RADIUS;
      let halfHeight = SEAT_RADIUS;
      if (place.section === 'box') {
        const radians = (Math.abs(place.angle) * Math.PI) / 180;
        halfWidth = (BOX_SIZE.width * Math.cos(radians) + BOX_SIZE.height * Math.sin(radians)) / 2;
        halfHeight = (BOX_SIZE.width * Math.sin(radians) + BOX_SIZE.height * Math.cos(radians)) / 2;
      }
      expect(place.x - halfWidth).toBeGreaterThanOrEqual(VIEW_BOX.x);
      expect(place.x + halfWidth).toBeLessThanOrEqual(VIEW_BOX.x + VIEW_BOX.width);
      expect(place.y - halfHeight).toBeGreaterThanOrEqual(VIEW_BOX.y);
      expect(place.y + halfHeight).toBeLessThanOrEqual(VIEW_BOX.y + VIEW_BOX.height);
    }
  });

  test('gives the same output on every call', () => {
    expect(buildPlaces()).toEqual(places);
  });

  test('sells about 40% and leaves the initial box free', () => {
    const share = places.filter((place) => place.sold).length / places.length;
    expect(share).toBeGreaterThan(0.35);
    expect(share).toBeLessThan(0.45);
    expect(byId(INITIAL_PLACE_ID).sold).toBe(false);
  });
});

describe('nearestPlace', () => {
  test('returns the place under the point, including a rotated box corner', () => {
    const seat = byId('stalls-3-8');
    expect(nearestPlace(places, seat)).toBe(seat);
    const box = byId('box-1');
    const radians = (box.angle * Math.PI) / 180;
    const along = BOX_SIZE.width / 2 - 2;
    const corner = { x: box.x + along * Math.cos(radians), y: box.y + along * Math.sin(radians) };
    expect(nearestPlace(places, corner)).toBe(box);
  });

  test('picks the closer of two seats', () => {
    const left = byId('stalls-1-4');
    const right = byId('stalls-1-5');
    const at = (ratio: number) => ({
      x: left.x + (right.x - left.x) * ratio,
      y: left.y + (right.y - left.y) * ratio,
    });
    expect(nearestPlace(places, at(0.4))).toBe(left);
    expect(nearestPlace(places, at(0.6))).toBe(right);
  });

  test('returns nothing when the point is too far from everything', () => {
    expect(nearestPlace(places, { x: VIEW_BOX.x, y: VIEW_BOX.y })).toBeUndefined();
    const front = byId('stalls-1-5');
    const below = { x: front.x, y: front.y + SEAT_RADIUS + MAX_REACH + 1 };
    expect(nearestPlace(places, below)).toBeUndefined();
  });
});

describe('moveFocus', () => {
  const middle = byId('stalls-3-7');

  test('moves in each direction', () => {
    expect(moveFocus(places, middle, 'left').id).toBe('stalls-3-6');
    expect(moveFocus(places, middle, 'right').id).toBe('stalls-3-8');
    expect(moveFocus(places, middle, 'up').id).toBe('stalls-4-8');
    expect(moveFocus(places, middle, 'down').id).toBe('stalls-2-6');
  });

  test('stays put at the edges', () => {
    expect(moveFocus(places, byId('upper-3-14'), 'up').id).toBe('upper-3-14');
    expect(moveFocus(places, byId('stalls-1-5'), 'down').id).toBe('stalls-1-5');
    expect(moveFocus(places, byId('box-1'), 'left').id).toBe('box-1');
  });

  test('can reach every place with the arrows alone', () => {
    const seen = new Set([INITIAL_PLACE_ID]);
    const queue = [byId(INITIAL_PLACE_ID)];
    const directions: Direction[] = ['up', 'down', 'left', 'right'];
    for (const place of queue) {
      for (const direction of directions) {
        const next = moveFocus(places, place, direction);
        if (!seen.has(next.id)) {
          seen.add(next.id);
          queue.push(next);
        }
      }
    }
    expect(places.filter((place) => !seen.has(place.id)).map((place) => place.id)).toEqual([]);
  });
});

describe('selectPlace', () => {
  const freeSeat = places.find((place) => place.section === 'stalls' && !place.sold) as Place;
  const soldSeat = places.find((place) => place.sold) as Place;

  test('selects a single seat', () => {
    expect(selectPlace(INITIAL_PLACE_ID, freeSeat)).toEqual({
      selectedId: freeSeat.id,
      subjectId: freeSeat.id,
      outcome: 'seatSelected',
    });
  });

  test('takes a whole box', () => {
    expect(selectPlace(freeSeat.id, byId(INITIAL_PLACE_ID))).toMatchObject({
      selectedId: INITIAL_PLACE_ID,
      outcome: 'boxSelected',
    });
  });

  test('keeps the current selection when the place is sold', () => {
    expect(selectPlace(INITIAL_PLACE_ID, soldSeat)).toEqual({
      selectedId: INITIAL_PLACE_ID,
      subjectId: soldSeat.id,
      outcome: 'sold',
    });
  });
});

test('fill replaces the placeholders it knows', () => {
  expect(fill('Palco {number} {other}', { number: 7 })).toBe('Palco 7 {other}');
});
