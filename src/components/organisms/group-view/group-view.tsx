import Link from 'next/link';
import {
  career,
  type getGroup,
  type getTeamRecord,
  group as groups,
  type RankedFighter,
  type RatedFighter,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { Flag } from '@/components/atoms/flag/flag';
import { Folded } from '@/components/organisms/standings-table/standings-table';
import { TeamFights } from '@/components/organisms/team-fights/team-fights';

type View = NonNullable<Awaited<ReturnType<typeof getGroup>>>;

const FIRST = 10;

/** One country or team: its place, who is ranked today and its best ever. A team also has its fights. */
export function GroupView({
  view,
  kind,
  record = null,
}: {
  view: View;
  kind: groups.GroupKind;
  record?: Awaited<ReturnType<typeof getTeamRecord>>;
}) {
  const { name, size, today, ever, men, women, asOf } = view;
  const country = kind === 'country';
  const home = country
    ? { href: paths.countries(), label: 'All countries' }
    : { href: paths.teams(), label: 'All teams' };
  const facts = [
    ...(today
      ? [
          {
            value: `No. ${today.place}`,
            label: `${country ? 'country' : 'team'} today, with ${today.points} points`,
          },
        ]
      : []),
    ...(record && record.team.winRate !== null
      ? [{ value: `${Math.round(100 * record.team.winRate)}%`, label: 'of the fights won' }]
      : []),
    ...(record
      ? [
          {
            value: career.recordLine({ ...record.team.record, noContests: 0 }),
            label: `wins and losses${record.team.record.draws > 0 ? ', draws last' : ''}`,
          },
        ]
      : []),
    ...(record?.team.titles
      ? [
          {
            value: career.recordLine({ ...record.team.titles, noContests: 0 }),
            label: 'in title fights',
          },
        ]
      : []),
    { value: String(today?.top.length ?? 0), label: `in our top ${groups.TOP} of a division` },
    ...(country
      ? [
          {
            value: String(ever?.best.length ?? 0),
            label: `among the ${groups.BEST_MEN} best men and ${groups.BEST_WOMEN} best women ever`,
          },
        ]
      : []),
    {
      value: size.toLocaleString('en-US'),
      label: size === 1 ? 'fighter on this site' : 'fighters on this site',
    },
  ];
  const lists = [
    { ...men, label: 'Men' },
    { ...women, label: 'Women' },
  ];
  const ranked = lists.filter((l) => l.ranked.length > 0);
  const best = lists.filter((l) => l.best.length > 0);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <Link href={home.href} className="link">
        {home.label}
      </Link>
      <h1 className="headline mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-4xl sm:text-6xl">
        {country && (
          <span aria-hidden="true" className="contents">
            <Flag country={name} className="w-14 rounded-md sm:w-20" />
          </span>
        )}
        {name}
      </h1>
      <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[0.625rem] border border-line bg-line sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
        {facts.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-card p-4 sm:p-5">
            <dt className="mt-1 text-sm text-muted">{label}</dt>
            <dd className="text-2xl font-bold tabular-nums sm:text-[2rem] sm:leading-tight">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {!country && (
        <p className="mt-4 max-w-2xl text-sm text-muted">
          {record
            ? 'The record counts only the fights when we know the fighter trained here. The other numbers use the latest team listed for each fighter.'
            : "We don't know in which years the fighters trained here, so there's no record. The lists use the latest team listed for each fighter."}
        </p>
      )}
      <section className="mt-14">
        <h2 className="title">Ranked today</h2>
        {ranked.length === 0 ? (
          <p className="mt-2 text-muted">Nobody from {name} is in our rankings right now.</p>
        ) : (
          <>
            <p className="mt-2 mb-6 max-w-2xl text-muted">
              Active UFC fighters by our Elo{asOf && `, fights through ${formatDay(asOf)}`}.
            </p>
            <Columns
              lists={ranked.map(({ label, ranked: rows }) => ({
                label,
                count: rows.length,
                rows: rows.map(toRanked),
              }))}
            />
          </>
        )}
      </section>
      {record && <TeamFights name={name} {...record} />}
      {best.length > 0 && (
        <section className="mt-16">
          <h2 className="title">{country ? 'The best ever' : 'Everyone listed here'}</h2>
          <p className="mt-2 mb-6 max-w-2xl text-muted">
            By the highest Elo each fighter reached right after a fight. It counts everyone, active
            or not{!country && ', even when that night came before or after this gym'}.
          </p>
          <Columns
            lists={best.map(({ label, best: rows, total }) => ({
              label,
              count: total,
              rows: rows.map(toBest),
            }))}
          />
        </section>
      )}
    </div>
  );
}

interface Row {
  readonly fighter: Pick<RatedFighter, 'slug' | 'name' | 'shortName' | 'country' | 'photo'>;
  readonly note: string;
  readonly elo: number;
}

const toRanked = ({ fighter, division, divisionRank, elo }: RankedFighter): Row => ({
  fighter,
  elo,
  note: `No. ${divisionRank} at ${division}`,
});
const toBest = ({ peak, ...fighter }: RatedFighter): Row => ({
  fighter,
  elo: peak.elo,
  note: `After ${peak.eventName}, ${formatDay(peak.date)}`,
});

function Columns({
  lists,
}: {
  lists: readonly { label: string; count: number; rows: readonly Row[] }[];
}) {
  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
      {lists.map(({ label, count, rows }) => {
        const shown = rows.length > FIRST + 3 ? FIRST : rows.length;
        return (
          <div key={label}>
            <h3 className="subtitle mb-4">
              {label}{' '}
              <span className="font-normal text-muted">({count.toLocaleString('en-US')})</span>
            </h3>
            <Folded
              label={
                rows.length < count ? `Show the top ${rows.length}` : `Show all ${rows.length}`
              }
              more={shown < rows.length && <Fighters rows={rows.slice(shown)} from={shown} />}
            >
              <Fighters rows={rows.slice(0, shown)} from={0} />
            </Folded>
          </div>
        );
      })}
    </div>
  );
}

function Fighters({ rows, from }: { rows: readonly Row[]; from: number }) {
  return (
    <ol className="card" start={from + 1}>
      {rows.map(({ fighter, note, elo }, i) => (
        <li key={fighter.slug} className="-mb-px border-b border-line">
          <Link
            href={paths.fighter(fighter.slug)}
            className="group grid grid-cols-[1.75rem_auto_1fr_auto] items-center gap-x-3 px-4 py-3 -outline-offset-2 hover:bg-fill"
          >
            <span className="text-muted tabular-nums">{from + i + 1}</span>
            <FighterThumb fighter={fighter} />
            <span className="min-w-0">
              <span className="block font-semibold group-hover:underline">{fighter.name}</span>
              <span className="block text-sm text-muted">{note}</span>
            </span>
            <span className="text-lg font-bold tabular-nums">{elo}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
