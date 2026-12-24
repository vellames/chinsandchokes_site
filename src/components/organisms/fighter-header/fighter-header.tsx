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
    <header data-theme="dark" className="band">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex items-center gap-5 sm:items-end sm:gap-9">
          <div className="w-28 shrink-0 sm:w-52 lg:w-64">
            <FighterPhoto
              fighter={fighter}
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 208px, 112px"
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <h1 className="headline order-2 text-5xl sm:text-7xl lg:text-8xl">{fighter.name}</h1>
            <p className="kicker order-1 mb-3 text-muted">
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
            <div className="order-3 mt-4">
              <RecentForm entries={career.timeline(fighter)} />
            </div>
          </div>
        </div>
        {facts.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-0.5 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none max-sm:[&>:last-child:nth-child(odd)]:col-span-2">
            {facts.map((fact, i) => (
              <Fact key={fact.label} {...fact} first={i === 0} />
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
      </div>
    </header>
  );
}

/** One slab per fact. The first one, our Elo, is the lime one. */
function Fact({
  value,
  label,
  href,
  first,
}: {
  value: ReactNode;
  label: string;
  href?: string;
  first: boolean;
}) {
  return (
    <div
      className={`flex grow flex-col-reverse justify-end p-4 sm:p-5 ${first ? 'bg-lime text-charcoal' : 'bg-graphite'}`}
    >
      <dt className={`kicker mt-2 text-sm ${first ? '' : 'text-muted'}`}>{label}</dt>
      <dd className="figure text-4xl sm:text-5xl">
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
