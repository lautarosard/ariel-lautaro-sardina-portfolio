import { BOX_SIZE, CENTER, SEAT_RADIUS, type Place } from './seatGeometry';

export interface Point {
  x: number;
  y: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

/** Reach around a place, in viewBox units. A finger is wider than a seat on a phone. */
export const MAX_REACH = 32;

/** Distance from a point to the edge of a place: 0 when the point is on it. */
function distanceTo(place: Place, point: Point): number {
  const dx = point.x - place.x;
  const dy = point.y - place.y;
  if (place.section !== 'box') return Math.max(0, Math.hypot(dx, dy) - SEAT_RADIUS);

  // Undo the box rotation, then measure against an upright rectangle.
  const radians = (-place.angle * Math.PI) / 180;
  const localX = dx * Math.cos(radians) - dy * Math.sin(radians);
  const localY = dx * Math.sin(radians) + dy * Math.cos(radians);
  return Math.hypot(
    Math.max(0, Math.abs(localX) - BOX_SIZE.width / 2),
    Math.max(0, Math.abs(localY) - BOX_SIZE.height / 2),
  );
}

export function nearestPlace(places: Place[], point: Point, reach = MAX_REACH): Place | undefined {
  let best: Place | undefined;
  let bestDistance = reach;
  for (const place of places) {
    const distance = distanceTo(place, point);
    if (distance <= bestDistance && (!best || distance < bestDistance)) {
      best = place;
      bestDistance = distance;
    }
  }
  return best;
}

/** Position of a row counting away from the stage: stalls, then boxes, then upper tier. */
function ringOf(places: Place[], place: Place): number {
  const radius = (p: Place) => Math.round(Math.hypot(p.x - CENTER.x, p.y - CENTER.y));
  const radii = [...new Set(places.map(radius))].sort((a, b) => a - b);
  return radii.indexOf(radius(place));
}

/**
 * The theatre is made of arcs, so the arrows follow them: left and right walk along the row,
 * up and down jump to the next arc at the closest angle. Stays put at the edges.
 */
export function moveFocus(places: Place[], from: Place, direction: Direction): Place {
  if (direction === 'left' || direction === 'right') {
    const number = from.number + (direction === 'left' ? -1 : 1);
    const neighbour = places.find(
      (p) => p.section === from.section && p.row === from.row && p.number === number,
    );
    return neighbour ?? from;
  }

  const target = ringOf(places, from) + (direction === 'up' ? 1 : -1);
  let best = from;
  let bestGap = Infinity;
  for (const place of places) {
    const gap = Math.abs(place.angle - from.angle);
    if (gap < bestGap && ringOf(places, place) === target) {
      best = place;
      bestGap = gap;
    }
  }
  return best;
}

export type Outcome = 'boxSelected' | 'seatSelected' | 'sold';

export interface Selection {
  selectedId: string;
  /** The place the status message talks about. */
  subjectId: string;
  outcome: Outcome;
}

/** Single selection. A box is one place, so choosing it takes all of it. */
export function selectPlace(selectedId: string, place: Place): Selection {
  if (place.sold) return { selectedId, subjectId: place.id, outcome: 'sold' };
  return {
    selectedId: place.id,
    subjectId: place.id,
    outcome: place.section === 'box' ? 'boxSelected' : 'seatSelected',
  };
}

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}

export function placeName(place: Place, templates: Record<Place['section'], string>): string {
  return fill(templates[place.section], { row: place.row, number: place.number });
}
