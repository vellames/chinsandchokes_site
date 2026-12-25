import type { Clock } from '@/application/ports/clock';
import { dayBefore, easternDay, type FighterCard, fighterOfTheDay } from '../domain/daily';
import type { FightRepository } from './ports/fight.repository';

export type FighterCardSource = Pick<FightRepository, 'listFighterCards'>;

export interface DailyPuzzle {
  readonly day: string;
  readonly promotion: string;
  readonly cards: readonly FighterCard[];
  readonly answer: FighterCard;
}

/** The puzzle of a day (null for today's). Whoever started before midnight can finish; nobody gets tomorrow's. */
export async function loadPuzzle(
  source: FighterCardSource,
  clock: Clock,
  asked: string | null,
): Promise<DailyPuzzle | null> {
  const today = easternDay(clock.now());
  const day = asked ?? today;
  if (day !== today && day !== dayBefore(today)) return null;
  const { promotion, cards } = await source.listFighterCards();
  const answer = fighterOfTheDay(cards, day);
  return answer && { day, promotion, cards, answer };
}
