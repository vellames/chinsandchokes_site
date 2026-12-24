import type { ReactNode } from 'react';
import { career, type FighterProfile, matchups, rating, story } from '@/modules/fights';
import { formatDay } from '@/lib/dates';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const percent = (share: number) => `${Math.round(100 * share)}%`;
const perMinute = (n: number) => n.toFixed(1);

/** 1 when the first number is higher, -1 when the second is, 0 when they tie or one is missing. */
const ahead = (a: number | null, b: number | null) =>
  a === null || b === null ? 0 : Math.sign(a - b);

type Value = string | number | null;
interface Row {
  readonly label: string;
  /** Which way is better, or what the number is a share of. */
  readonly hint?: string;
  readonly a: Value;
  readonly b: Value;
  /** A line under each value: what goes with it. */
  readonly under?: readonly [string | null, string | null];
  readonly better?: number;
  /** How much of its side each bar fills, 0 to 100. */
  readonly bars?: readonly [number, number];
}
interface Group {
  readonly title: string;
  readonly note?: string;
  readonly rows: readonly Row[];
}

/**
 * The tale of the tape of two fighters: one row for each fact both could have, in groups, the values next to the
 * name of the row. The better number of a contest is in lime, and the averages are also drawn as bars.
 */
export function SideBySide({
  a,
  b,
  comparable,
}: {
  a: FighterProfile;
  b: FighterProfile;
  comparable: boolean;
}) {
  const short = story.names({ a, b });
  const facts = (f: FighterProfile) => {
    const record = career.proRecord(f);
    const division = matchups.divisionNow(f);
    const elo = matchups.currentElo(f);
    return {
      elo,
      peak: Math.max(0, ...career.eloPoints(f.fights).map((p) => p.elo), elo ?? 0) || null,
      rank: f.rating?.divisionRank ? `No. ${f.rating.divisionRank}` : 'Not ranked',
      division,
      official: capitalize(
        rating.officialLine(f.official, division)?.replace('UFC ', '') ?? 'not ranked',
      ),
      record: record && career.recordLine(record),
      promotions: career.recordsByPromotion(f.fights),
      born: f.birthDate && formatDay(f.birthDate),
      height: f.heightInches && career.feet(f.heightInches),
      reach: f.reachInches && `${f.reachInches}″`,
      stance: f.stance,
      average: career.averages(f.fights),
    };
  };
  const [x, y] = [facts(a), facts(b)];
  const stat = (
    label: string,
    hint: string | undefined,
    pick: (f: career.Averages) => number | null,
    show: (n: number) => string,
    { more = true, share = false } = {},
  ): Row => {
    const [p, q] = [x.average && pick(x.average), y.average && pick(y.average)];
    const [left, right] = [p === null ? null : show(p), q === null ? null : show(q)];
    const whole = share ? 1 : Math.max(p ?? 0, q ?? 0) || 1;
    return {
      label,
      hint,
      a: left,
      b: right,
      better: left === right ? 0 : ahead(p, q) * (more ? 1 : -1),
      ...(p !== null &&
        q !== null && { bars: [Math.round((100 * p) / whole), Math.round((100 * q) / whole)] }),
    };
  };
  const inPromotion = (f: typeof x, slug: string) => {
    const here = f.promotions.find(({ promotion }) => promotion.slug === slug);
    return here ? career.recordLine(here.record) : null;
  };
  const promotions = new Map(
    [...x.promotions, ...y.promotions].map(({ promotion }) => [promotion.slug, promotion]),
  );
  const all: Group[] = [
    {
      title: 'Our Elo',
      rows: [
        { label: 'Our Elo', a: x.elo, b: y.elo, better: comparable ? ahead(x.elo, y.elo) : 0 },
        {
          label: 'Highest Elo',
          a: x.peak,
          b: y.peak,
          better: comparable ? ahead(x.peak, y.peak) : 0,
        },
        { label: 'Our ranking', a: x.rank, b: y.rank, under: [x.division, y.division] },
        {
          label: 'UFC ranking',
          hint: 'For reference. It never feeds our Elo.',
          a: x.official,
          b: y.official,
        },
      ],
    },
    {
      title: 'Record',
      rows: [
        { label: 'Professional record', a: x.record, b: y.record },
        ...[...promotions.values()].map(({ slug, shortName }) => ({
          label: `In the ${shortName}`,
          a: inPromotion(x, slug),
          b: inPromotion(y, slug),
        })),
      ],
    },
    {
      title: 'Body',
      note: 'No better or worse here',
      rows: [
        { label: 'Born', a: x.born, b: y.born },
        { label: 'Height', a: x.height, b: y.height },
        { label: 'Reach', a: x.reach, b: y.reach },
        { label: 'Stance', a: x.stance, b: y.stance },
      ],
    },
    {
      title: 'In an average fight',
      note: 'UFC, Contender Series and Road to UFC fights on this site',
      rows: [
        stat('Significant strikes landed per minute', 'More is better', (f) => f.landed, perMinute),
        stat(
          'Significant strikes taken per minute',
          'Fewer is better',
          (f) => f.absorbed,
          perMinute,
          { more: false },
        ),
        stat('Significant strikes that land', 'Of the ones thrown', (f) => f.accuracy, percent, {
          share: true,
        }),
        stat('Takedowns per 15 minutes', undefined, (f) => f.takedowns, perMinute),
        stat('Time in control', 'Of the fight', (f) => f.control, percent, { share: true }),
      ],
    },
  ];
  const groups = all
    .map((group) => ({
      ...group,
      rows: group.rows.filter((row) => row.a !== null || row.b !== null),
    }))
    .filter((group) => group.rows.length > 0);

  return (
    <section id="tape" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">Tale of the tape</h2>
      <p className="mt-2 text-muted">
        {short.a} on the left, {short.b} on the right. Lime marks the better number, where one is
        better.
      </p>
      <table className="mt-7 w-full table-fixed">
        <colgroup>
          <col />
          <col className="w-28 sm:w-64" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className="headline pb-1 text-right text-2xl sm:text-3xl">
              {short.a}
            </th>
            <td />
            <th scope="col" className="headline pb-1 text-left text-2xl sm:text-3xl">
              {short.b}
            </th>
          </tr>
        </thead>
        {groups.map(({ title, note, rows }) => (
          <tbody key={title}>
            <tr>
              <th
                scope="colgroup"
                colSpan={3}
                className="border-t-[3px] border-ink pt-3 pb-3 text-center font-normal [tbody+tbody_&]:border-t-[3px]"
              >
                <span className="kicker">{title}</span>
                {note && <span className="block text-sm text-muted sm:ml-3 sm:inline">{note}</span>}
              </th>
            </tr>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <Side row={row} side={0} />
                <th scope="row" className="px-2 py-3.5 text-center align-middle font-semibold">
                  {row.label}
                  {row.hint && (
                    <span className="block text-sm font-normal text-muted">{row.hint}</span>
                  )}
                </th>
                <Side row={row} side={1} />
              </tr>
            ))}
            <tr aria-hidden="true">
              <td colSpan={3} className="h-9" />
            </tr>
          </tbody>
        ))}
      </table>
    </section>
  );
}

/** One fighter's cell of a row: the value next to the middle, its bar growing away from it. */
function Side({ row, side }: { row: Row; side: 0 | 1 }) {
  const value = side === 0 ? row.a : row.b;
  const better = row.better === (side === 0 ? 1 : -1);
  const fill = row.bars?.[side];
  return (
    <td className="py-3.5 align-middle">
      <div className={`flex items-center gap-4 ${side === 0 ? 'flex-row-reverse' : ''}`}>
        <div className={`min-w-0 shrink-0 max-sm:shrink ${side === 0 ? 'text-right' : ''}`}>
          <Shown better={better}>{value}</Shown>
          {row.under?.[side] && (
            <span className="mt-0.5 block text-sm text-muted">{row.under[side]}</span>
          )}
        </div>
        {fill !== undefined && (
          <div
            aria-hidden="true"
            className={`flex min-w-0 flex-1 max-sm:hidden ${side === 0 ? 'justify-end' : ''}`}
          >
            <span
              data-bar
              className={`h-3.5 ${better ? 'bg-lime' : 'bg-edge'}`}
              style={{ width: `${fill}%` }}
            />
          </div>
        )}
      </div>
    </td>
  );
}

function Shown({ better, children }: { better: boolean; children: ReactNode }) {
  if (children === null)
    return (
      <span data-value className="text-muted">
        Unknown
      </span>
    );
  return (
    <span
      data-value
      className={`num text-2xl wrap-break-word sm:text-[1.75rem] ${better ? 'bg-lime box-decoration-clone px-2.5 py-0.5 text-charcoal' : ''}`}
    >
      {children}
    </span>
  );
}
