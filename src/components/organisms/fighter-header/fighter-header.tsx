import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { career, type FighterProfile, group, rating as elo } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { RecentForm } from '@/components/molecules/recent-form/recent-form';

const INLINE_LINK = 'underline decoration-mark decoration-2 underline-offset-4';

/** Name, the facts a fan looks for first, then the details. */
export function FighterHeader({
  fighter,
  teams,
}: {
  fighter: FighterProfile;
  teams: readonly { name: string; slug: string | null }[];
}) {
  const { rating, official } = fighter;
  const division = rating?.division ?? career.divisionOf(fighter.fights);
  const summary = rating && career.eloSummary(rating, career.eloPoints(fighter.fights));
  const record = career.proRecord(fighter);
  const inside = career.recordsByPromotion(fighter.fights);
  const women = division !== null && elo.isWomens(division);
  const pound = rating?.poundForPoundRank ?? null;
  // The four things a fan looks for first. Everything else is one line of details under them.
  const facts: { value: ReactNode; label: string; href?: string }[] = [
    ...(summary ? [{ value: summary.elo, label: 'our Elo' }] : []),
    ...(rating?.divisionRank && division
      ? [
          {
            value: `No. ${rating.divisionRank}`,
            label: `at ${division}, our ranking`,
            href: paths.ranking(elo.divisionSlug(division)),
          },
        ]
      : []),
    ...(rating?.active && rating.divisionRank ? [elo.officialFact(official, division)] : []),
    ...(record
      ? [
          {
            value: career.recordLine(record),
            label: `professional record, wins first${record.draws > 0 ? ' and draws last' : ''}`,
          },
        ]
      : []),
  ];
  const details: { label: string; value: ReactNode }[] = [
    ...(pound !== null && pound <= elo.POUND_FOR_POUND_SIZE
      ? [
          {
            label: `${women ? "Women's" : "Men's"} pound for pound`,
            value: (
              <Link
                href={paths.ranking(women ? 'womens-pound-for-pound' : 'pound-for-pound')}
                className="underline decoration-mark decoration-2 underline-offset-4"
              >
                No. {pound}
              </Link>
            ),
          },
        ]
      : []),
    ...(summary
      ? [
          {
            label: 'Highest Elo',
            value: `${summary.peak}${summary.peakDate ? `, ${formatDay(summary.peakDate)}` : ''}`,
          },
        ]
      : []),
    ...inside.map(({ promotion, record: here }) => ({
      label: `In the ${promotion.shortName}`,
      value: career.recordLine(here),
    })),
    { label: 'Height', value: fighter.heightInches && career.feet(fighter.heightInches) },
    { label: 'Reach', value: fighter.reachInches && `${fighter.reachInches}″` },
    { label: 'Stance', value: fighter.stance },
    { label: 'Born', value: fighter.birthDate && formatDay(fighter.birthDate) },
    {
      label: teams.length > 1 ? 'Teams' : 'Team',
      value:
        teams.length > 0 &&
        teams.map(({ name, slug }, i) => (
          <Fragment key={name}>
            {i > 0 && ', '}
            {slug ? (
              <Link href={paths.team(slug)} className={INLINE_LINK}>
                {name}
              </Link>
            ) : (
              name
            )}
          </Fragment>
        )),
    },
  ];
  return (
    <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
      <div className="flex items-center gap-5 sm:items-end sm:gap-7">
        <div className="w-24 shrink-0 overflow-hidden rounded-xl sm:w-40">
          <FighterPhoto fighter={fighter} sizes="160px" />
        </div>
        <div className="min-w-0">
          <h1 className="headline text-4xl sm:text-6xl">{fighter.name}</h1>
          <p className="mt-2 text-muted">
            {[
              division,
              // "England" stays as the fighter's country and opens the page of the United Kingdom.
              ...(fighter.country?.split(' / ') ?? []).map((name) => (
                <Link
                  key={name}
                  href={paths.country(group.groupSlug(group.countriesOf(name)[0] ?? name))}
                  className={INLINE_LINK}
                >
                  {name}
                </Link>
              )),
              fighter.nickname && `“${fighter.nickname}”`,
            ]
              .filter(Boolean)
              .map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && ', '}
                  {part}
                </Fragment>
              ))}
          </p>
          <div className="mt-3">
            <RecentForm entries={career.timeline(fighter)} />
          </div>
        </div>
      </div>
      {facts.length > 0 && (
        <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-[0.625rem] border border-line bg-line sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
          {facts.map((fact) => (
            <Fact key={fact.label} {...fact} />
          ))}
        </dl>
      )}
      <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-1.5">
        {details.map(
          ({ label, value }) =>
            value && (
              <div key={label} className="flex gap-2">
                <dt className="text-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ),
        )}
      </dl>
      {summary && (
        <p className="mt-3 text-sm text-muted">{career.eloNote(rating, summary, formatDay)}</p>
      )}
    </header>
  );
}

/** The gray of the grid shows through the 1px gaps and draws the lines between the facts. */
function Fact({ value, label, href }: { value: ReactNode; label: string; href?: string }) {
  return (
    <div className="flex grow flex-col-reverse justify-end bg-card p-4 sm:p-5">
      <dt className="mt-1 text-sm text-muted">{label}</dt>
      <dd className="text-2xl font-bold tabular-nums sm:text-[2rem] sm:leading-tight">
        {href ? (
          <Link
            href={href}
            className="underline decoration-mark decoration-2 underline-offset-4 hover:decoration-[3px]"
          >
            {value}
          </Link>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}
