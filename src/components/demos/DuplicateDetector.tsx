import { Fragment, useEffect, useState } from 'react';
import type { Content } from '../../data/portfolio';
import { checkEntry } from './duplicates';
import { fill } from './seatLogic';

/** How long typing has to pause before screen readers hear the status. */
const ANNOUNCE_DELAY = 800;

type Copy = Content['duplicateDetector'];

const statusFor = (value: string, copy: Copy) => {
  const check = checkEntry(value, copy.records);
  const message =
    check.status === 'duplicate'
      ? fill(copy.messages.duplicate, { code: check.record.code })
      : check.status === 'new'
        ? fill(copy.messages.new, { core: check.core })
        : copy.messages.incomplete;
  return { check, message };
};

const statusStyles = {
  duplicate: 'border-accent bg-accent text-on-accent',
  new: 'border-ink bg-background',
  incomplete: 'border-line bg-surface',
};

export default function DuplicateDetector({ copy }: { copy: Copy }) {
  const [value, setValue] = useState(copy.initialValue);
  const [announcement, setAnnouncement] = useState('');
  // Stays false until the visitor acts, so nothing is announced on load.
  const [touched, setTouched] = useState(false);
  const { check, message } = statusFor(value, copy);

  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => setAnnouncement(message), ANNOUNCE_DELAY);
    return () => clearTimeout(timer);
  }, [value, message, touched]);

  const enter = (next: string) => {
    setValue(next);
    setTouched(true);
    setAnnouncement('');
  };

  return (
    <div className="rounded-2xl border border-line p-4 sm:p-7">
      <label htmlFor="file-number" className="font-semibold">
        {copy.label}
      </label>
      <input
        id="file-number"
        type="text"
        value={value}
        maxLength={32}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        onChange={(event) => enter(event.target.value)}
        // No <form>: without JavaScript, Enter must not reload the page.
        onKeyDown={(event) => {
          // Announces at once instead of waiting for the typing pause.
          if (event.key === 'Enter') setAnnouncement(message);
        }}
        className="mt-2 min-h-12 w-full rounded-md border-2 border-muted bg-background px-3.5 text-base transition-colors duration-200 hover:border-ink"
      />

      <div className="mt-2.5 flex flex-wrap gap-2">
        {copy.examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              enter(example);
              setAnnouncement(statusFor(example, copy).message);
              setTouched(false);
            }}
            className="min-h-11 cursor-pointer rounded-md border border-line bg-surface px-3 text-sm transition-colors duration-200 hover:border-link hover:text-link active:bg-line"
          >
            {example}
          </button>
        ))}
      </div>

      {/* Two lines are reserved (three on very narrow screens), so nothing jumps. */}
      <p
        data-status={check.status}
        className={`mt-4 flex min-h-[calc(3lh+1.5rem)] items-center rounded-md border-2 px-3.5 py-2.5 font-semibold transition-colors duration-200 min-[400px]:min-h-[calc(2lh+1.5rem)] ${statusStyles[check.status]}`}
      >
        {/* Words stay whole, so a file number never breaks at its hyphens. */}
        <span>
          {message.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span className="whitespace-nowrap">{word}</span>
            </Fragment>
          ))}
        </span>
      </p>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      <ul className="mt-4 divide-y divide-line border-t border-line">
        {copy.records.map((record) => {
          const match = check.status === 'duplicate' && check.record.code === record.code;
          return (
            <li
              key={record.code}
              aria-current={match ? 'true' : undefined}
              className={`flex justify-between gap-3 border-l-4 px-2.5 py-2.5 text-sm transition-colors duration-200 ${match ? 'border-l-ink bg-accent-soft' : 'border-l-transparent'}`}
            >
              <span>
                <span className="block font-semibold">{record.code}</span>
                <span className="block text-muted">{record.title}</span>
              </span>
              <span className="text-muted">{record.date}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
