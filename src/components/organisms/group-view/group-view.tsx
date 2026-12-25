import { Link } from '@/components/atoms/link/link';
import { formatNumber } from '@/core/format';
import type { Locale } from '@/core/locale';
import {
  career,
  divisionName,
  type getGroup,
  type getTeamRecord,
  group as groups,
  type RankedFighter,
  type RatedFighter,
} from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { countryName } from '@/lib/flags';
import { paths } from '@/lib/site';
import type { Messages } from '@/i18n/messages';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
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
  const { common, groupView: t } = useT().fightParts;
  const locale = useLocale();
  const { size, today, ever, men, women, asOf } = view;
  const country = kind === 'country';
  const name = country ? countryName(view.name, locale) : view.name;
  const home = country
    ? { href: paths.countries(), label: t.allCountries }
    : { href: paths.teams(), label: t.allTeams };
  const facts = [
    ...(today
      ? [
          {
            value: t.place(today.place),
            label: country ? t.countryToday(today.points) : t.teamToday(today.points),
          },
        ]
      : []),
    ...(record && record.team.winRate !== null
      ? [{ value: common.percent(Math.round(100 * record.team.winRate)), label: t.fightsWon }]
      : []),
    ...(record
      ? [
          {
            value: career.recordLine({ ...record.team.record, noContests: 0 }, locale),
            label: t.winsAndLosses(record.team.record.draws > 0),
          },
        ]
      : []),
    ...(record?.team.titles
      ? [
          {
            value: career.recordLine({ ...record.team.titles, noContests: 0 }, locale),
            label: t.titleFights,
          },
        ]
      : []),
    { value: String(today?.top.length ?? 0), label: t.inTop(groups.TOP) },
    ...(country
      ? [
          {
            value: String(ever?.best.length ?? 0),
            label: t.amongBest(groups.BEST_MEN, groups.BEST_WOMEN),
          },
        ]
      : []),
    {
      value: formatNumber(size, locale),
      label: t.fighters(size),
    },
  ];
  const lists = [
    { ...men, key: 'men', heading: t.men },
    { ...women, key: 'women', heading: t.women },
  ];
  const ranked = lists.filter((l) => l.ranked.length > 0);
  const best = lists.filter((l) => l.best.length > 0);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <Link href={home.href} className="link">
        {home.label}
      </Link>
      <h1 className="headline mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-5xl sm:text-7xl">
        {country && (
          <span aria-hidden="true" className="contents">
            <Flag country={view.name} className="w-14 sm:w-20" />
          </span>
        )}
        {name}
      </h1>
      <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
        {facts.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end bg-card p-4 sm:p-5">
            <dt className="mt-1 text-sm text-muted">{label}</dt>
            <dd className="figure text-4xl sm:text-5xl">{value}</dd>
          </div>
        ))}
      </dl>
      {!country && (
        <p className="mt-4 max-w-2xl text-sm text-muted">
          {record ? t.recordNote : t.noRecordNote}
        </p>
      )}
      <section className="mt-14">
        <h2 className="title">{t.rankedToday}</h2>
        {ranked.length === 0 ? (
          <p className="mt-2 text-muted">{t.nobodyRanked(name)}</p>
        ) : (
          <>
            <p className="mt-2 mb-6 max-w-2xl text-muted">
              {t.activeByElo(asOf && formatDay(asOf, locale))}
            </p>
            <Columns
              lists={ranked.map(({ key, heading, ranked: rows }) => ({
                key,
                heading: heading(rows.length),
                count: rows.length,
                rows: rows.map((row) => toRanked(row, common, locale)),
              }))}
            />
          </>
        )}
      </section>
      {record && <TeamFights name={name} {...record} />}
      {best.length > 0 && (
        <section className="mt-16">
          <h2 className="title">{country ? t.bestEver : t.everyone}</h2>
          <p className="mt-2 mb-6 max-w-2xl text-muted">{t.byPeak(!country)}</p>
          <Columns
            lists={best.map(({ key, heading, best: rows, total }) => ({
              key,
              heading: heading(total),
              count: total,
              rows: rows.map((row) => toBest(row, t, locale)),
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

type Words = Messages['fightParts'];

const toRanked = (
  { fighter, division, divisionRank, elo }: RankedFighter,
  t: Words['common'],
  locale: Locale,
): Row => ({
  fighter,
  elo,
  note: t.rankAt(divisionRank, divisionName(division, locale)),
});
const toBest = (
  { peak, ...fighter }: RatedFighter,
  t: Words['groupView'],
  locale: Locale,
): Row => ({
  fighter,
  elo: peak.elo,
  note: t.afterEvent(peak.eventName, formatDay(peak.date, locale)),
});

function Columns({
  lists,
}: {
  /** `heading` is the name of the list with its count, the count between `<count>` marks. */
  lists: readonly { key: string; heading: string; count: number; rows: readonly Row[] }[];
}) {
  const t = useT().fightParts.groupView;
  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
      {lists.map(({ key, heading, count, rows }) => {
        const shown = rows.length > FIRST + 3 ? FIRST : rows.length;
        return (
          <div key={key}>
            <h3 className="subtitle mb-4">
              {rich(heading, {
                count: (words) => <span className="font-normal text-muted">{words}</span>,
              })}
            </h3>
            <Folded
              label={rows.length < count ? t.showTop(rows.length) : t.showAll(rows.length)}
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
            <span className="num">{elo}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
