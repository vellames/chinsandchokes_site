import type { ReactNode } from 'react';
import { Link } from '@/components/atoms/link/link';
import {
  career,
  type Corner,
  divisionName,
  type FighterProfile,
  type Matchup,
  matchups,
  story,
} from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { paths } from '@/lib/site';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';

const SIDES = {
  a: {
    name: '[grid-area:na] lg:text-right',
    photo: '[grid-area:pa]',
    facts: '[grid-area:sa] lg:text-right',
  },
  b: {
    name: '[grid-area:nb] max-lg:text-right',
    photo: '[grid-area:pb]',
    facts: '[grid-area:sb] max-lg:text-right',
  },
} as const;

/**
 * The top of a matchup: the two face to face, then who our Elo favors as one bar that says whose side is whose.
 * `children` close the band: the way to each part of the page and the share buttons.
 */
export function MatchupHeader({
  a,
  b,
  matchup,
  children,
}: {
  a: FighterProfile;
  b: FighterProfile;
  matchup: Matchup;
  children?: ReactNode;
}) {
  const { matchupHeader: t, shared } = useT().profileParts;
  const locale = useLocale();
  const { chance, elo, caveats } = matchup;
  const fighters = { a, b };
  const short = story.names(fighters);
  const named = (f: FighterProfile) => {
    const division = matchups.divisionNow(f);
    return division && divisionName(division, locale);
  };
  const division = { a: named(a), b: named(b) };
  const rank = { a: a.rating?.divisionRank ?? null, b: b.rating?.divisionRank ?? null };
  const kicker =
    division.a !== division.b
      ? division.a && division.b && t.divisions(division.a, division.b)
      : division.a && rank.a && rank.b
        ? t.ranked(division.a, rank.a, rank.b)
        : division.a;
  const facts = (corner: Corner) => {
    const record = career.proRecord(fighters[corner]);
    return [t.place(rank[corner], division[corner]), record && career.recordLine(record, locale)]
      .filter(Boolean)
      .join(' · ');
  };
  // Both numbers or no bar: a fighter we don't rate has no chance to show.
  const points = elo.a !== null && elo.b !== null ? { a: elo.a, b: elo.b } : null;
  const favorite = chance && chance.a !== chance.b ? (chance.a > chance.b ? 'a' : 'b') : null;

  return (
    <header data-theme="dark" className="band overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-7 pb-9 sm:px-6 sm:pt-9 sm:pb-12">
        <div className="flex flex-wrap items-center justify-between gap-x-6">
          <p className="kicker text-lime">{kicker}</p>
          <Link href={paths.compare()} className="inline-flex min-h-11 items-center link">
            {t.compareOthers}
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 items-center gap-x-4 gap-y-3 [grid-template-areas:'pa_pb'_'na_nb'_'sa_sb'] sm:gap-x-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_13rem_auto_13rem_minmax(0,1fr)] lg:gap-y-2.5 lg:[grid-template-areas:'na_pa_vs_pb_nb'_'sa_pa_vs_pb_sb']">
          <h1 className="contents">
            <Name fighter={a} corner="a" />{' '}
            <span className="headline text-5xl text-edge [grid-area:vs] max-lg:sr-only">
              {shared.versus}
            </span>{' '}
            <Name fighter={b} corner="b" />
          </h1>
          {(['a', 'b'] as const).map((corner) => (
            <div key={corner} className="contents">
              <div className={SIDES[corner].photo}>
                <FighterPhoto
                  fighter={fighters[corner]}
                  sizes="(min-width: 1024px) 208px, 45vw"
                  eager
                />
              </div>
              <p className={`self-start text-muted ${SIDES[corner].facts}`}>{facts(corner)}</p>
            </div>
          ))}
        </div>
        {chance && points && (
          <div className="mt-9 lg:mt-11">
            <p className="kicker text-center text-muted">{t.favors}</p>
            <h2 className="headline mt-1.5 text-center text-[clamp(2.25rem,5vw,4rem)] text-balance">
              {matchups.matchupHeadline(chance, short, locale)}
            </h2>
            <div className="mt-6 flex gap-1">
              {(['a', 'b'] as const).map((corner) => (
                <p
                  key={corner}
                  style={{ flexGrow: chance[corner] }}
                  className={`flex min-w-max basis-0 flex-col gap-x-3.5 px-4 py-3 sm:items-baseline sm:px-5 ${
                    corner === 'b' ? 'items-end sm:flex-row-reverse' : 'sm:flex-row'
                  } ${favorite === corner ? 'bg-lime text-charcoal' : 'bg-graphite'}`}
                >
                  <span className="figure sm:text-6xl">{shared.percent(chance[corner])}</span>{' '}
                  <span className={favorite === corner ? 'font-semibold' : 'text-muted'}>
                    {rich(t.side(short[corner], points[corner]), {
                      sr: (text) => <span className="sr-only">{text}</span>,
                    })}
                  </span>
                </p>
              ))}
            </div>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-pretty text-muted">
              {matchups.chanceLine(points, chance, short, locale)}
            </p>
          </div>
        )}
        {caveats.length > 0 && (
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-muted">
            {caveats.join(' ')}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </header>
  );
}

function Name({ fighter, corner }: { fighter: FighterProfile; corner: Corner }) {
  return (
    <Link
      href={paths.fighter(fighter.slug)}
      className={`headline self-start text-[clamp(2rem,5.6vw,4.75rem)] text-balance hover:underline lg:self-end ${SIDES[corner].name}`}
    >
      {fighter.name}
    </Link>
  );
}
