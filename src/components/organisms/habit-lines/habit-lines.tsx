import type { FighterRef, HabitLine, MainHabit } from '@/modules/fights';
import type { Locale } from '@/core/locale';
import { formatNumber } from '@/core/format';
import { useLocale, useT } from '@/i18n/server';

const SHARES: ReadonlySet<MainHabit> = new Set(['ground', 'control', 'head']);

/** "46%" for a share, "5.9" for what is counted per 15 minutes. */
export function habitNumber(
  habit: MainHabit,
  value: number,
  percent: (share: number) => string,
  locale: Locale,
): string {
  return SHARES.has(habit)
    ? percent(Math.round(100 * value))
    : formatNumber(value, locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

const MARK_A = 'size-3.5 border-2 border-ink bg-lime';
const MARK_B = 'size-[1.375rem] border-4 border-ink bg-page';

/** Two fighters on seven lines, each from the lowest of everyone we compare to the highest. */
export function HabitLines({
  lines,
  a,
  b,
}: {
  lines: readonly HabitLine[];
  a: FighterRef;
  b: FighterRef;
}) {
  const [t, locale] = [useT().similar, useLocale()];
  const show = (line: HabitLine, side: 'a' | 'b') =>
    habitNumber(line.habit, line[side].value, t.percent, locale);
  const last = lines.at(-1);
  return (
    <>
      <p className="mt-2 max-w-2xl text-muted">
        {t.habits.intro}{' '}
        <span className="whitespace-nowrap">
          <span aria-hidden="true" className={`mr-1 inline-block align-[-1px] ${MARK_A}`} />
          {a.shortName}
        </span>{' '}
        <span className="ml-2 whitespace-nowrap">
          <span aria-hidden="true" className={`mr-1 inline-block align-[-5px] ${MARK_B}`} />
          {b.shortName}
        </span>
      </p>
      <ul className="card mt-5">
        {lines.map((line) => {
          const [low, high] = [line.a.place, line.b.place].sort((x, y) => x - y) as [
            number,
            number,
          ];
          return (
            <li
              key={line.habit}
              className={`-mb-px grid items-center gap-x-8 border-b border-line py-3.5 max-sm:gap-y-3 sm:min-h-15 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:px-1 ${line === last ? 'bg-fill max-sm:-mx-4 max-sm:px-4' : ''}`}
            >
              <span>
                <span className="block font-semibold">{t.habit[line.habit]}</span>
                {line === last && (
                  <span className="block text-sm text-muted">{t.habits.biggest}</span>
                )}
                <span className="sr-only">
                  {' '}
                  {t.habits.both(a.shortName, show(line, 'a'), b.shortName, show(line, 'b'))}
                </span>
              </span>
              <span aria-hidden="true" className="relative mx-3 block h-6">
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
                <span
                  className="absolute top-1/2 h-1.5 -translate-y-1/2 bg-edge"
                  style={{ left: `${100 * low}%`, width: `${100 * (high - low)}%` }}
                />
                <span
                  className={`absolute top-1/2 -translate-1/2 ${MARK_B}`}
                  style={{ left: `${100 * line.b.place}%` }}
                />
                <span
                  className={`absolute top-1/2 -translate-1/2 ${MARK_A}`}
                  style={{ left: `${100 * line.a.place}%` }}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
