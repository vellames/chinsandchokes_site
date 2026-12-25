'use client';

import Image from 'next/image';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import type { Locale } from '@/core/locale';
import { localePath } from '@/core/locale';
import { useLocale, useT } from '@/i18n/client';
import {
  type DailyRecord,
  minutesToMidnight,
  readRecord,
  RECORD_KEY,
  squares,
  tally,
} from '@/lib/daily-record';
import type { DailyView } from '@/lib/daily-view';
import { paths } from '@/lib/site';
import { useShare } from '@/lib/use-share';

type Guess = (input: {
  day: string;
  guesses: readonly string[];
  locale: Locale;
}) => Promise<DailyView | null>;
type Message = 'unknown' | 'repeated' | 'failed';

const plain = (name: string) =>
  name.normalize('NFD').replace(/\p{M}/gu, '').trim().replace(/\s+/g, ' ').toLowerCase();

/** What this browser remembers; nothing when its storage is blocked. */
function stored(): DailyRecord {
  try {
    return readRecord(localStorage.getItem(RECORD_KEY));
  } catch {
    return {};
  }
}

/** The numbers of this browser's games, and what it knew when the page opened. */
function useRecord(day: string) {
  const [record, setRecord] = useState<DailyRecord>({});
  const save = (view: DailyView) => {
    const next = {
      ...stored(),
      [day]: { guesses: view.rows.map((row) => row.fighter.slug), state: view.state },
    };
    setRecord(next);
    try {
      localStorage.setItem(RECORD_KEY, JSON.stringify(next));
    } catch {
      // Storage blocked or full: the game goes on, it just isn't remembered.
    }
  };
  return { record, setRecord, save };
}

/** Hours and minutes to the next fighter, once there is something to wait for. */
function useWait(waiting: boolean) {
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    if (!waiting) return;
    const tick = () => setMinutes(minutesToMidnight(new Date()));
    const first = setTimeout(tick);
    const every = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [waiting]);
  return minutes;
}

function Marks({ marks }: { marks: DailyView['rows'][number]['marks'] }) {
  const t = useT().daily;
  return (
    <ul className="mt-2 grid grid-cols-3 gap-1 sm:max-md:grid-cols-6 xl:grid-cols-6">
      {marks.map(({ label, value, hit, answer }) => (
        <li
          key={label}
          className={`flex min-h-16 flex-col items-center justify-center px-1 py-2 text-center leading-tight ${hit ? 'bg-lime text-charcoal' : 'bg-fill'}`}
        >
          <span className={`text-sm ${hit ? '' : 'text-muted'}`}>{label}</span>{' '}
          <span className="mt-1 font-bold">
            {value}
            {answer && <span aria-hidden="true">{answer === 'higher' ? ' ↑' : ' ↓'}</span>}
          </span>
          <span className="sr-only">, {hit ? t.right : answer ? t[answer] : t.wrong}</span>
        </li>
      ))}
    </ul>
  );
}

/** The squares of the game, and the button that sends them to a friend. */
function ShareCard({ view }: { view: DailyView }) {
  const t = useT().daily;
  const hits = view.rows.map((row) => row.marks.map((mark) => mark.hit));
  const score = view.state === 'solved' ? String(view.rows.length) : 'X';
  const url = new URL(localePath(useLocale(), paths.daily()), window.location.origin).href;
  const text = `${t.shared(view.dayLabel, score)}\n${squares(hits)}`;
  const [copied, share] = useShare({ text, url }, `${text}\n${url}`);
  return (
    <div>
      <div className="flex items-center gap-5">
        <div aria-hidden="true" className="grid shrink-0 gap-1">
          {hits.map((row, i) => (
            <div key={i} className="flex gap-1">
              {row.map((hit, j) => (
                <span key={j} className={`h-6 w-4 ${hit ? 'bg-lime' : 'bg-tile'}`} />
              ))}
            </div>
          ))}
        </div>
        <p className="text-muted">{t.card}</p>
      </div>
      <button type="button" onClick={share} className="btn mt-6 min-h-12 px-7 max-sm:w-full">
        {copied ? t.copied : t.share}
      </button>
    </div>
  );
}

/**
 * The fighter of the day. The browser keeps the guesses and the server says what each one got right, so the
 * answer is never in the page before the end.
 */
export function DailyGame({
  start,
  names,
  guess,
}: {
  start: DailyView;
  names: readonly string[];
  guess: Guess;
}) {
  const [t, locale] = [useT().daily, useLocale()];
  const { day } = start;
  const [view, setView] = useState(start);
  const [typed, setTyped] = useState('');
  const [message, setMessage] = useState<{ kind: Message; name: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLInputElement>(null);
  const { record, setRecord, save } = useRecord(day);
  const over = view.state !== 'playing';
  const minutes = useWait(over);

  useEffect(() => {
    let here = true;
    const resume = async () => {
      const kept = stored();
      const guesses = kept[day]?.guesses ?? [];
      const then =
        guesses.length > 0 ? await guess({ day, guesses, locale }).catch(() => null) : null;
      if (!here) return;
      setRecord(kept);
      // A guess made in the meantime already brought these back.
      if (then) setView((now) => (then.rows.length > now.rows.length ? then : now));
    };
    void resume();
    return () => {
      here = false;
    };
  }, [day, guess, locale, setRecord]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const name = typed.trim();
    if (!name || busy) return;
    if (view.rows.some((row) => plain(row.fighter.name) === plain(name))) {
      setMessage({ kind: 'repeated', name });
      return;
    }
    setBusy(true);
    // Before the game of before is back on the page, its guesses are only in the browser.
    const before =
      view.rows.length > 0
        ? view.rows.map((row) => row.fighter.slug)
        : (stored()[day]?.guesses ?? []);
    const guesses = before.length < start.left ? [...before, name] : before;
    const next = await guess({ day, guesses, locale }).catch(() => null);
    setBusy(false);
    if (!next) setMessage({ kind: 'failed', name });
    else {
      const taken = next.rows.length > before.length || next.state !== 'playing';
      const repeated = next.rows.some((row) => plain(row.fighter.name) === plain(name));
      setMessage(taken ? null : { kind: repeated ? 'repeated' : 'unknown', name });
      if (taken) setTyped('');
      setView(next);
      save(next);
    }
    box.current?.focus();
  }

  const { inARow, solved, played, best } = tally(record, day);
  const title =
    view.state === 'solved'
      ? t.solved(view.rows.length)
      : view.answer
        ? t.lost(view.answer.fighter.name)
        : t.title;
  const words = message && (message.kind === 'failed' ? t.failed : t[message.kind](message.name));

  return (
    <>
      <div data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
          <p className="kicker text-lime">{view.kicker}</p>
          <h1 className="headline mt-3 text-5xl sm:text-7xl">{title}</h1>
          {!over && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{t.intro}</p>}
          <div className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-[minmax(0,21.25rem)_minmax(0,1fr)]">
            <div className={over ? '' : 'max-md:max-w-52'}>
              <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
                {view.answer?.fighter.photo ? (
                  <Image
                    src={view.answer.fighter.photo.url}
                    alt={view.answer.fighter.name}
                    fill
                    sizes="(min-width: 768px) 340px, 100vw"
                    loading="eager"
                    className="object-cover"
                  />
                ) : (
                  <Image
                    src={paths.dailyPicture(day, Math.min(view.rows.length, 5))}
                    alt={t.picture}
                    fill
                    unoptimized
                    loading="eager"
                    className="object-cover [image-rendering:pixelated]"
                  />
                )}
              </div>
              {view.answer ? (
                <p className="slab relative mx-4 -mt-6 bg-lime px-4 py-3 text-center text-charcoal">
                  <span className="slab-in num block uppercase">{view.answer.fighter.name}</span>
                </p>
              ) : (
                <p className="mt-3 text-sm text-muted">{t.sharper}</p>
              )}
            </div>
            <div>
              {view.answer ? (
                <div className="mb-9">
                  <p className="mb-7 text-lg">
                    {view.answer.facts}{' '}
                    <Link href={paths.fighter(view.answer.fighter.slug)} className="link">
                      {t.seeFights}
                    </Link>
                  </p>
                  <ShareCard view={view} />
                </div>
              ) : (
                <form onSubmit={submit}>
                  <label htmlFor="daily-guess" className="sr-only">
                    {t.field}
                  </label>
                  <div className="flex">
                    <input
                      ref={box}
                      id="daily-guess"
                      list="daily-names"
                      value={typed}
                      onChange={(event) => setTyped(event.target.value)}
                      placeholder={t.field}
                      autoComplete="off"
                      maxLength={60}
                      required
                      className="h-12 w-full min-w-0 field px-4 placeholder:text-muted"
                    />
                    <button type="submit" disabled={busy} className="btn h-12 shrink-0 px-5">
                      {t.submit}
                    </button>
                  </div>
                  <datalist id="daily-names">
                    {names.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                  <p className="mt-3 text-sm text-muted">{t.left(view.left)}</p>
                </form>
              )}
              <p role="status" className="font-semibold">
                {words}
              </p>
              {view.rows.length > 0 && (
                <ol reversed aria-label={t.yourGuesses} className="mt-4 grid gap-5">
                  {view.rows
                    .map((row, i) => ({ ...row, number: i + 1 }))
                    .reverse()
                    .map(({ fighter, marks, number }) => (
                      <li key={fighter.slug}>
                        <div className="flex items-center gap-3">
                          <FighterThumb fighter={fighter} />
                          <b className="min-w-0 grow">{fighter.name}</b>{' '}
                          <span className="text-sm text-muted">{t.guess(number)}</span>
                        </div>
                        <Marks marks={marks} />
                      </li>
                    ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <h2 className="title">
          {over && minutes !== null ? t.next(Math.floor(minutes / 60), minutes % 60) : t.run}
        </h2>
        <dl className="card mt-5">
          {[
            [t.inARow, String(inARow)],
            [t.solvedOf, t.ofPlayed(solved, played)],
            [t.best, best === null ? '–' : t.guesses(best)],
          ].map(([label, value]) => (
            <div
              key={label}
              className="-mb-px flex min-h-14 items-center justify-between gap-4 border-b border-line sm:px-1"
            >
              <dt>{label}</dt>
              <dd className="num uppercase">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">{t.note}</p>
      </section>
    </>
  );
}
