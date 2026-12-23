import { useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { seatMap } from '../../data/portfolio';
import './seat-map.css';
import {
  BOX_SIZE,
  buildPlaces,
  INITIAL_PLACE_ID,
  SEAT_RADIUS,
  VIEW_BOX,
  type Place,
} from './seatGeometry';
import {
  fill,
  moveFocus,
  nearestPlace,
  selectPlace,
  type Direction,
  type Selection,
} from './seatLogic';

/** Fired on window with `{ name }` when a place is selected. */
export const SELECT_EVENT = 'seatmap:select';

const places = buildPlaces();
const placeById = new Map(places.map((place) => [place.id, place]));
const getPlace = (id: string) => placeById.get(id) as Place;

const nameOf = (place: Place) =>
  fill(seatMap.names[place.section], { row: place.row, number: place.number });

const ARROWS: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
};

const RING_GAP = 6;

/** Converts a mouse or touch position to viewBox units. */
function placeAt(event: MouseEvent<SVGSVGElement>): Place | undefined {
  const matrix = event.currentTarget.getScreenCTM();
  if (!matrix) return undefined;
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
  return nearestPlace(places, point);
}

function Shape({ place, grow = 0, ...props }: { place: Place; grow?: number; className: string }) {
  if (place.section !== 'box') {
    return <circle cx={place.x} cy={place.y} r={SEAT_RADIUS + grow} {...props} />;
  }
  const width = BOX_SIZE.width + grow * 2;
  const height = BOX_SIZE.height + grow * 2;
  return (
    <rect
      x={place.x - width / 2}
      y={place.y - height / 2}
      width={width}
      height={height}
      rx={BOX_SIZE.corner + grow}
      transform={`rotate(${place.angle} ${place.x} ${place.y})`}
      {...props}
    />
  );
}

export default function SeatMap() {
  const [selection, setSelection] = useState<Selection>({
    selectedId: INITIAL_PLACE_ID,
    subjectId: INITIAL_PLACE_ID,
    outcome: 'boxSelected',
  });
  // Changes on every attempt, so screen readers repeat an identical message.
  const [attempt, setAttempt] = useState(0);
  const [focusedId, setFocusedId] = useState(INITIAL_PLACE_ID);
  const [hoveredId, setHoveredId] = useState<string>();
  const [announcement, setAnnouncement] = useState('');

  const focused = getPlace(focusedId);
  const message = fill(seatMap.messages[selection.outcome], {
    name: nameOf(getPlace(selection.subjectId)),
  });

  const describe = (place: Place) => {
    const state = place.sold ? 'sold' : place.id === selection.selectedId ? 'selected' : 'free';
    return fill(seatMap.focusStates[state], { name: nameOf(place) });
  };

  const choose = (place: Place) => {
    const next = selectPlace(selection.selectedId, place);
    setSelection(next);
    setAttempt(attempt + 1);
    setFocusedId(place.id);
    setAnnouncement('');
    if (next.outcome !== 'sold') {
      window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: { name: nameOf(place) } }));
    }
  };

  const handleClick = (event: MouseEvent<SVGSVGElement>) => {
    const place = placeAt(event);
    if (place) choose(place);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (event.pointerType !== 'mouse') return;
    const place = placeAt(event);
    setHoveredId(place && !place.sold ? place.id : undefined);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const direction = ARROWS[event.key];
    if (direction) {
      event.preventDefault();
      const next = moveFocus(places, focused, direction);
      setFocusedId(next.id);
      setAnnouncement(describe(next));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choose(focused);
    }
  };

  return (
    <div className="seat-map" data-selected-name={nameOf(getPlace(selection.selectedId))}>
      <div
        role="application"
        tabIndex={0}
        aria-label={seatMap.label}
        className="seat-map-surface"
        onKeyDown={handleKeyDown}
        onFocus={() => setAnnouncement(describe(focused))}
        onBlur={() => setAnnouncement('')}
      >
        <svg
          viewBox={`${VIEW_BOX.x} ${VIEW_BOX.y} ${VIEW_BOX.width} ${VIEW_BOX.height}`}
          aria-hidden="true"
          data-pointing={hoveredId ? '' : undefined}
          onClick={handleClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoveredId(undefined)}
        >
          {places.map((place) => (
            <Shape
              key={place.id}
              place={place}
              className={
                place.id === selection.selectedId
                  ? 'selected'
                  : place.sold
                    ? 'sold'
                    : place.id === hoveredId
                      ? 'free hovered'
                      : 'free'
              }
            />
          ))}
          <Shape place={focused} grow={RING_GAP} className="focus-ring" />
          <path className="stage" d="M270 558C300 500 340 494 400 494S500 500 530 558Z" />
          <text className="stage-label" x="400" y="548" textAnchor="middle">
            {seatMap.stage}
          </text>
        </svg>
      </div>

      <p role="status" className="seat-map-status">
        <span key={attempt}>{message}</span>
      </p>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
