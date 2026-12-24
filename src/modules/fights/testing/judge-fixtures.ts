import type { JudgeTally } from '../domain/judge';
import { aJudge } from './in-memory-fight-repository';

/** A judge with 100 fights who agreed with the others 87% of the time, with our AI judge 84%, and was alone in 5%. */
export function aTally(name: string, overrides: Partial<JudgeTally> = {}): JudgeTally {
  return {
    judge: aJudge(name),
    fights: 100,
    rounds: 300,
    peers: { same: 522, total: 600 },
    ai: { same: 252, total: 300 },
    alone: { same: 15, total: 300 },
    first: '2012-07-07',
    last: '2026-12-12',
    ...overrides,
  };
}

/** Every judge together: 86%, 83.1% and 6.5%. */
export const A_FIELD = {
  peers: { same: 860, total: 1000 },
  ai: { same: 831, total: 1000 },
  alone: { same: 65, total: 1000 },
};
