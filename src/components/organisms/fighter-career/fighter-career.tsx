import { Link } from '@/components/atoms/link/link';
import {
  type AnalysedFight,
  career,
  divisionName,
  type FighterProfile,
  headlines,
  rating as elo,
  scoring,
  story,
  type TitleStretch,
} from '@/modules/fights';
import type { Locale } from '@/core/locale';
import { useLocale, useT } from '@/i18n/server';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EloChart } from '@/components/organisms/elo-chart/elo-chart';

const RESULT = { win: 'win', loss: 'loss', draw: 'draw', no_contest: 'noContest' } as const;

/** What the panel of the chart says about a night, and where its rounds are. */
function fightOf(entry: AnalysedFight | undefined, locale: Locale) {
  if (!entry) return {};
  const { fight, corner } = entry;
  const rival = scoring.other(corner);
  return {
    how: story.howItEnded(fight, locale),
    href: paths.fight(fight.event.slug, fight.slug),
    title: fight.isTitle && career.resultOf(entry) === 'win',
    opponentElo: fight.elo?.sides[rival]?.before,
    face: fight.fighters[rival],
  };
}

/**
 * The Elo of a whole career in one chart, then the best wins. Nothing to draw before the second rated night.
 * `stretches` shade the days when the fighter was the last to win a title fight of a division.
 */
export function FighterCareer({
  fighter,
  stretches = [],
}: {
  fighter: FighterProfile;
  stretches?: readonly TitleStretch[];
}) {
  const t = useT().profileParts.fighterCareer;
  const locale = useLocale();
  const day = (date: string) => formatDay(date, locale);
  const points = career.eloPoints(fighter.fights);
  // The same fights as the points, in the same order: oldest first.
  const rated = fighter.fights.filter((entry) => entry.elo).reverse();
  const summary = fighter.rating && career.eloSummary(fighter.rating, points);
  if (!summary || points.length < 2) return null;
  const best = points.reduce((x, y) => (y.change > x.change ? y : x));
  const wins = career.bestWins(fighter.fights);
  const worst = points.reduce((x, y) => (y.change < x.change ? y : x));
  const divisions = [...new Set(stretches.map((stretch) => stretch.division))];
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section id="elo" className="scroll-mt-28 pt-14">
        <h2 className="title">
          {headlines.careerHeadline(summary, fighter.rating?.active ?? false, day, locale)}
        </h2>
        <p className="mt-2 mb-6 text-muted">{t.chartIntro}</p>
        <EloChart
          name={fighter.name}
          stretches={stretches.map((stretch) => ({
            ...stretch,
            label: t.titleStretch(
              divisionName(stretch.division, locale),
              day(stretch.from),
              stretch.to && day(stretch.to),
            ),
            tone: divisions.indexOf(stretch.division),
          }))}
          points={points.map((p, i) => ({
            date: p.date,
            day: day(p.date),
            elo: p.elo,
            change: elo.signed(p.change),
            result: t.results[RESULT[p.result]],
            won: p.result === 'win',
            opponent: p.opponent,
            ...fightOf(rated[i], locale),
          }))}
        >
          <dl className="mt-5 grid grid-cols-2 gap-x-6">
            {best.change > 0 && (
              <Extreme
                label={t.mostWon}
                change={best.change}
                note={t.against(best.opponent, day(best.date))}
              />
            )}
            {worst.change < 0 && (
              <Extreme
                label={t.mostLost}
                change={worst.change}
                note={t.against(worst.opponent, day(worst.date))}
              />
            )}
          </dl>
        </EloChart>
        {stretches.length > 0 && <p className="mt-3 max-w-3xl text-sm text-muted">{t.shaded}</p>}
      </section>
      {wins.length > 0 && (
        <section className="pt-16">
          <h2 className="title">{t.bestWins}</h2>
          <p className="mt-2 mb-4 text-muted">{t.bestWinsIntro(fighter.name)}</p>
          <ol className="card grid gap-x-10 md:grid-cols-3">
            {wins.map(({ fight, opponent, opponentElo }) => (
              <li key={fight.id} className="border-b border-line md:border-b-0">
                <Link
                  href={paths.fight(fight.event.slug, fight.slug)}
                  className="group flex h-full items-center gap-3.5 py-3.5"
                >
                  <FighterThumb fighter={opponent} className="h-[4.25rem] w-14" />
                  <span className="min-w-0 grow">
                    <span className="block font-bold group-hover:underline">{opponent.name}</span>
                    <span className="block text-sm text-muted">
                      {t.win(story.howItEnded(fight, locale), day(fight.event.date))}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="num block text-[2.125rem]">{opponentElo}</span>
                    <span className="kicker text-sm text-muted">{t.eloThatNight}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

/** The night with the most points won or lost: `note` says who it was against and when. */
function Extreme({ label, change, note }: { label: string; change: number; note: string }) {
  return (
    <div className="border-t-[3px] border-ink pt-2.5">
      <dt className="kicker text-sm text-muted">{label}</dt>
      <dd className="mt-1">
        <span className="figure block text-[2.75rem]">{elo.signed(change)}</span>
        <span className="block text-sm text-muted">{note}</span>
      </dd>
    </div>
  );
}
