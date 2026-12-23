import type { UseCase } from '@/application/use-case';
import type { EventSummary, Fight, FightSummary } from '../domain/fight';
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
const HOME_FIGHTS = 4;
/** The home page picks its scorecard among the newest fights our AI judge saw differently. */
const RECENT_DISAGREEMENTS = 10;
/** A card can be on the site before its ratings are, so look a few events back. */
const RECENT_EVENTS = 3;

export interface FightsHomeOutput {
  /** Men's pound for pound top five with their Elo after every fight. Null before the first ratings import. */
  readonly leaders: {
    readonly fighters: readonly RankedFighter[];
    readonly listed: number;
  } | null;
  readonly rankings: Rankings | null;
  readonly peaks: readonly EloPeak[];
  /** The top of the newest card that moved the ratings. */
  readonly moves: {
    readonly event: EventSummary;
    readonly card: readonly FightSummary[];
    readonly top: readonly FightSummary[];
  } | null;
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
    const [rankings, events, { items }, peaks] = await Promise.all([
      loadRankings(this.repository),
      this.repository.listEvents(),
      this.repository.search({
        name: null,
        filter: 'disagreed',
        limit: RECENT_DISAGREEMENTS,
        offset: 0,
      }),
      this.repository.listPeaks(PEAKS),
    ]);
    const pound = rankings?.poundForPound[0];
    const fighters = pound?.fighters.slice(0, LEADERS) ?? [];
    return {
      leaders: pound
        ? { fighters, listed: Math.min(pound.fighters.length, POUND_FOR_POUND_SIZE) }
        : null,
      rankings,
      peaks,
      moves: await this.latestMoves(events),
      disagreement: await this.pickDisagreement(items),
    };
  }

  private async latestMoves(events: readonly EventSummary[]): Promise<FightsHomeOutput['moves']> {
    for (const event of events.slice(0, RECENT_EVENTS)) {
      const card = await this.repository.listEventFights(event.slug);
      const top = card.filter((f) => f.elo?.sides.a && f.elo.sides.b).slice(0, HOME_FIGHTS);
      if (top.length > 0) return { event, card, top };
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
