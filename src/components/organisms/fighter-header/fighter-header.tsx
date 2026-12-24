import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { career, type FighterProfile, group, rating as elo } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { RECENT_FORM_SIZE, RecentForm } from '@/components/molecules/recent-form/recent-form';

const INLINE_LINK = 'underline decoration-mark decoration-2 underline-offset-4';

interface Fact {
  readonly label: ReactNode;
  readonly value: ReactNode;
}

/**
 * The tale of the tape: the name, the drawing with our Elo under it, the record on one side and the body on the
 * other, then the smaller facts in a row. `children` close the band: the way to each part of the page.
 */
export function FighterHeader({
  fighter,
  teams,
  children,
}: {
  fighter: FighterProfile;
  teams: readonly { name: string; slug: string | null }[];
  children?: ReactNode;
}) {
  const { rating, official } = fighter;
  const division = rating?.division ?? career.divisionOf(fighter.fights);
  const summary = rating && career.eloSummary(rating, career.eloPoints(fighter.fights));
  const record = career.proRecord(fighter);
  const women = division !== null && elo.isWomens(division);
  const pound = rating?.poundForPoundRank ?? null;
  const entries = career.timeline(fighter);
  const recent = Math.min(entries.length, RECENT_FORM_SIZE);
  const ufc = rating?.active && rating.divisionRank ? elo.officialFact(official, division) : null;

  const results: Fact[] = [
    ...(record
      ? [
          {
            label: (
              <>
                Record
                <span className="sr-only">
                  , wins first{record.draws > 0 ? ' and draws last' : ''}
                </span>
              </>
            ),
            value: career.recordLine(record),
          },
        ]
      : []),
    ...career.recordsByPromotion(fighter.fights).map(({ promotion, record: here }) => ({
      label: `In the ${promotion.shortName}`,
      value: career.recordLine(here),
    })),
    ...(recent > 1
      ? [{ label: `Last ${recent}`, value: <RecentForm entries={entries} bare /> }]
      : []),
  ];
  const body: Fact[] = [
    { label: 'Height', value: fighter.heightInches && career.feet(fighter.heightInches) },
    { label: 'Reach', value: fighter.reachInches && `${fighter.reachInches}″` },
    { label: 'Stance', value: fighter.stance },
  ].filter((fact) => fact.value);
  const details: Fact[] = [
    ...(rating?.divisionRank && division
      ? [
          {
            label: 'Our ranking',
            value: (
              <Link href={paths.ranking(elo.divisionSlug(division))} className={INLINE_LINK}>
                No. {rating.divisionRank} at {division}
              </Link>
            ),
          },
        ]
      : []),
    ...(ufc ? [ufc] : []),
    ...(pound !== null && pound <= elo.POUND_FOR_POUND_SIZE
      ? [
          {
            label: `${women ? "Women's" : "Men's"} pound for pound`,
            value: (
              <Link
                href={paths.ranking(women ? 'womens-pound-for-pound' : 'pound-for-pound')}
                className={INLINE_LINK}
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
  ].filter((fact) => fact.value);
  const kicker = [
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
  ].filter(Boolean);

  return (
    <header data-theme="dark" className="band overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-9 sm:px-6 sm:pt-12">
        <div className="flex flex-col text-center">
          <h1 className="headline order-2 text-[clamp(3.25rem,9.4vw,7.75rem)]">{fighter.name}</h1>
          {kicker.length > 0 && (
            <p className="kicker order-1 mb-2.5 text-lime">
              {kicker.map((part, i) => (
                <Fragment key={i}>
                  {i > 0 && ' · '}
                  {part}
                </Fragment>
              ))}
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-7">
          {results.length > 0 && (
            <dl className="grid flex-[1_1_17.5rem] gap-1.5 max-lg:order-2">
              {results.map((fact, i) => (
                <Slab key={i} {...fact} />
              ))}
            </dl>
          )}
          <div className={`relative w-56 shrink-0 sm:w-[18.75rem] ${summary ? 'mb-14' : ''}`}>
            <FighterPhoto fighter={fighter} sizes="(min-width: 640px) 300px, 224px" eager />
            {summary && (
              <dl className="slab absolute inset-x-[6%] top-full -mt-4 bg-lime py-1 text-center text-charcoal">
                <div className="slab-in">
                  <dd className="headline inline text-6xl">{summary.elo}</dd>
                  <dt className="kicker ml-2.5 inline">our Elo</dt>
                </div>
              </dl>
            )}
          </div>
          {body.length > 0 && (
            <dl className="grid flex-[1_1_17.5rem] gap-1.5 max-lg:order-3">
              {body.map((fact, i) => (
                <Slab key={i} {...fact} mirrored />
              ))}
            </dl>
          )}
        </div>
        {details.length > 0 && (
          <dl className="mt-10 flex flex-wrap gap-x-2.5 gap-y-1.5">
            {details.map(({ label, value }, i) => (
              <div key={i} className="slab flex-[1_1_11.25rem] bg-graphite px-5 py-2.5">
                <div className="slab-in">
                  <dt className="kicker text-sm text-muted">{label}</dt>
                  <dd className="mt-0.5 font-bold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        )}
        {summary && (
          <p className="mt-4 text-center text-sm text-muted">
            {career.eloNote(rating, summary, formatDay)}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </header>
  );
}

/** One line of the tape: what it is on one side, the value in the brand's letter on the other. */
function Slab({ label, value, mirrored = false }: Fact & { mirrored?: boolean }) {
  return (
    <div className="slab bg-graphite px-5 py-3">
      <div
        className={`slab-in flex items-center justify-between gap-4 ${mirrored ? 'flex-row-reverse' : ''}`}
      >
        <dt className="kicker text-muted">{label}</dt>
        <dd className="headline text-4xl whitespace-nowrap">{value}</dd>
      </div>
    </div>
  );
}
