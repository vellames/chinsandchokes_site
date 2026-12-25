import type { UseCase } from '@/application/use-case';
import type { FighterRef } from '../domain/fight';
import { DIVISIONS, divisionSlug } from '../domain/rating';
import {
  futureLeaders,
  type LeaderRun,
  leaderRuns,
  moveMonth,
  sameDayEachYear,
  type SinceThen,
  sinceThen,
} from '../domain/time-machine';
import type { FightRepository } from './ports/fight.repository';

export interface DayRankingInput {
  /** "2020-07-09"; null opens on a day of our own. */
  readonly day: string | null;
  /** The slug of a division; anything else opens on the first one. */
  readonly division: string | null;
  readonly limit: number;
}

export interface DayRankingOutput {
  readonly day: string;
  /** The day asked is before our first event or after the last one, so the list is of the closest day. */
  readonly moved: boolean;
  readonly first: string;
  readonly last: string;
  readonly division: string;
  /** The same date a month away; null when we have no fights there. */
  readonly before: string | null;
  readonly after: string | null;
  /** Everyone who had fought in the division in the 18 months before. */
  readonly ranked: number;
  readonly list: readonly {
    readonly place: number;
    readonly fighter: FighterRef;
    readonly elo: number;
    readonly now: SinceThen;
  }[];
  /** Points between No. 1 and No. 2. */
  readonly lead: number | null;
  /** In the list that day, and our No. 1 on the same date of a later year. */
  readonly future: readonly FighterRef[];
  /** Our No. 1 on the same date of every year. */
  readonly runs: readonly LeaderRun[];
}

/** Khabib far ahead, with three future No. 1s behind him. */
const OPENING = { day: '2020-07-09', division: 'Lightweight' };

/** Our ranking of a division on any day since the first event. */
export class GetDayRankingUseCase implements UseCase<DayRankingInput, DayRankingOutput | null> {
  constructor(private readonly repository: FightRepository) {}

  async execute({
    day: asked,
    division: slug,
    limit,
  }: DayRankingInput): Promise<DayRankingOutput | null> {
    const events = await this.repository.listEvents();
    const [last, first] = [events[0]?.date, events.at(-1)?.date];
    if (!first || !last) return null;
    const wanted = asked ?? OPENING.day;
    const day = wanted < first ? first : wanted > last ? last : wanted;
    const division = DIVISIONS.find((d) => divisionSlug(d) === slug) ?? OPENING.division;
    const [standings, leaders] = await Promise.all([
      this.repository.listStandingsOn([day], division, null),
      this.repository.listStandingsOn(sameDayEachYear(day, first, last), division, 1),
    ]);
    const shown = standings.slice(0, limit);
    const now = new Map(
      (await this.repository.listWhereabouts(shown.map((s) => s.fighter.slug))).map((w) => [
        w.slug,
        w,
      ]),
    );
    const inside = (other: string) => (other >= first && other <= last ? other : null);
    const [one, two] = standings;
    return {
      day,
      moved: asked !== null && day !== asked,
      first,
      last,
      division,
      before: inside(moveMonth(day, -1)),
      after: inside(moveMonth(day, 1)),
      ranked: standings.length,
      list: shown.map(({ place, fighter, elo }) => ({
        place,
        fighter,
        elo,
        now: sinceThen(place, division, now.get(fighter.slug)),
      })),
      lead: one && two ? one.elo - two.elo : null,
      future: futureLeaders(
        shown.map((s) => s.fighter),
        leaders,
        day,
        [...now.values()].find((w) => w.division === division && w.rank === 1)?.slug,
      ),
      runs: leaderRuns(leaders),
    };
  }
}
