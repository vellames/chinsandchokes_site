import type { UseCase } from '@/application/use-case';
import { longestReign, type Reign, toEras } from '../domain/era';
import type { EventSummary, Fight, FightSummary } from '../domain/fight';
import { closestPeaks, type Mover, movers } from '../domain/headlines';
import {
  type EloPeak,
  POUND_FOR_POUND_SIZE,
  type RankedFighter,
  type Rankings,
} from '../domain/rating';
import { loadRankings } from './load-rankings';
import type { FightRepository } from './ports/fight.repository';

const LEADERS = 5;
const PEAKS = 5;
/** How many climbs and how many drops of the last card. */
const MOVERS = 4;
/** The question picks its pair among these many peaks. */
const QUESTION_PEAKS = 10;
/** A number from one or two nights says little, so beating it is no upset. */
const ENOUGH_NIGHTS = 3;
/** The home page picks its scorecard among the newest fights our AI judge saw differently. */
const RECENT_DISAGREEMENTS = 10;
/** A card can be on the site before its ratings are, so look a few events back. */
const RECENT_EVENTS = 3;

export interface FightsHomeOutput {
  /** Men's pound for pound top five with their Elo after every fight. Null before the first ratings import. */
  readonly leaders: {
    readonly fighters: readonly RankedFighter[];
    readonly listed: number;
    /** The highest Elo each of them ever had right after a fight, by slug. */
    readonly best: Readonly<Record<string, number>>;
  } | null;
  readonly rankings: Rankings | null;
  readonly peaks: readonly EloPeak[];
  /** Who gained and who lost the most on the newest card that moved the ratings. */
  readonly moves: {
    readonly event: EventSummary;
    readonly card: readonly FightSummary[];
    readonly climbs: readonly Mover[];
    readonly drops: readonly Mover[];
  } | null;
  /** The longest time anyone stayed our No. 1 of a division. */
  readonly era: {
    readonly division: { slug: string; name: string; reigns: readonly Reign[] };
    readonly reign: Reign;
  } | null;
  /** Two of the best numbers ever that are hard to tell apart, the higher first. */
  readonly question: readonly [EloPeak, EloPeak] | null;
  /** The win our Elo expected least. */
  readonly upset: FightSummary | null;
  /** A recent fight our AI judge saw differently, with its scorecards, and two more. */
  readonly disagreement: {
    readonly feature: Fight;
    readonly more: readonly FightSummary[];
  } | null;
}

/** What the home page shows about fights: the leaders, the last card and where the AI judge disagreed. */
export class GetFightsHomeUseCase implements UseCase<void, FightsHomeOutput> {
  constructor(private readonly repository: FightRepository) {}

  async execute(): Promise<FightsHomeOutput> {
    const [rankings, events, { items }, peaks, upsets, standings, titleWins] = await Promise.all([
      loadRankings(this.repository),
      this.repository.listEvents(),
      this.repository.search({
        name: null,
        filter: 'disagreed',
        limit: RECENT_DISAGREEMENTS,
        offset: 0,
      }),
      this.repository.listPeaks(QUESTION_PEAKS),
      this.repository.listUpsets(1, ENOUGH_NIGHTS),
      this.repository.listYearStandings(),
      this.repository.listTitleWins(),
    ]);
    const pound = rankings?.poundForPound[0];
    const fighters = pound?.fighters.slice(0, LEADERS) ?? [];
    const best = await this.repository.listPeaksOf(fighters.map((f) => f.fighter.slug));
    return {
      leaders: pound
        ? {
            fighters,
            listed: Math.min(pound.fighters.length, POUND_FOR_POUND_SIZE),
            best: Object.fromEntries(best.map((peak) => [peak.fighter.slug, peak.elo])),
          }
        : null,
      rankings,
      peaks: peaks.slice(0, PEAKS),
      era: longestReign(toEras(standings, titleWins)),
      question: closestPeaks(peaks),
      upset: upsets[0] ?? null,
      moves: await this.latestMoves(events),
      disagreement: await this.pickDisagreement(items),
    };
  }

  private async latestMoves(events: readonly EventSummary[]): Promise<FightsHomeOutput['moves']> {
    for (const event of events.slice(0, RECENT_EVENTS)) {
      const card = await this.repository.listEventFights(event.slug);
      const { climbs, drops } = movers(card, MOVERS);
      if (climbs.length + drops.length > 0) return { event, card, climbs, drops };
    }
    return null;
  }

  /** A title fight when there is a recent one, else the newest. */
  private async pickDisagreement(
    recent: readonly FightSummary[],
  ): Promise<FightsHomeOutput['disagreement']> {
    const pick = recent.find((f) => f.isTitle) ?? recent[0];
    const feature = pick && (await this.repository.findFight(pick.event.slug, pick.slug));
    return feature
      ? { feature, more: recent.filter((f) => f.id !== feature.id).slice(0, 2) }
      : null;
  }
}
