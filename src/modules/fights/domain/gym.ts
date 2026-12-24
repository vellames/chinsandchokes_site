import { z } from 'zod';
import type { Locale } from '@/core/locale';
import { teamsOf } from './team';
import { wordsFor } from './words';

const year = z.number().int().min(1950).max(2100);

/** Shape of Fighter.gyms. The source gives years, never days. */
export const gymSchema = z
  .object({
    name: z.string().trim().min(1).max(200),
    from: year.nullable(),
    to: year.nullable(),
    /** Still trains there, as far as the source knows. */
    current: z.boolean(),
    /** The source calls it the main gym. */
    main: z.boolean(),
    /** For a gym with no years: the year of the report that has the fighter there. */
    seen: year.nullable(),
  })
  .refine(({ from, to }) => from === null || to === null || from <= to, 'from is after to');
export const gymsSchema = z.array(gymSchema).max(40);

export type Gym = z.infer<typeof gymSchema>;

/** One stay at one gym, with the spellings of the name joined. */
export interface Stint extends Gym {
  readonly key: string;
}

/** A gym on the night of a fight. In the first or last year we can't tell if the move came before the fight, so we say it. */
export interface TeamThen {
  readonly name: string;
  readonly move: 'joined' | 'left' | null;
}

const isDated = ({ from, to, seen }: Gym) => from !== null || to !== null || seen !== null;
/** Known to be there from this year on. */
const start = ({ from, to, seen }: Gym) => from ?? to ?? seen ?? Infinity;

const covers = ({ from, to, current }: Gym, when: number) =>
  from !== null && from <= when && when <= (to ?? (current ? Infinity : from));

/** The stays in order, oldest first, and the ones with no year at the end. The source can list one gym twice, with other spellings. */
export function stints(gyms: readonly Gym[]): Stint[] {
  const all = gyms.flatMap((gym) =>
    teamsOf(gym.name).map(({ key, name }) => ({ ...gym, key, name })),
  );
  const kept: Stint[] = [];
  for (const stay of all.sort(
    (x, y) => Number(isDated(y)) - Number(isDated(x)) || start(x) - start(y),
  )) {
    const i = kept.findLastIndex((k) => k.key === stay.key);
    const last = kept[i];
    if (!last) kept.push(stay);
    // A report from inside a stay we know adds nothing.
    else if (
      !isDated(stay) ||
      (stay.seen !== null && kept.some((k) => k.key === stay.key && covers(k, start(stay))))
    )
      continue;
    else if (
      last.from !== null &&
      stay.from !== null &&
      (last.to === null ? last.current : stay.from <= last.to)
    ) {
      const open = [last, stay].find((s) => s.to === null && s.current);
      kept[i] = {
        ...last,
        to: open ? null : Math.max(last.to ?? 0, stay.to ?? 0) || null,
        current: open !== undefined,
        main: last.main || stay.main,
      };
    } else kept.push(stay);
  }
  return kept.sort((x, y) => start(x) - start(y));
}

/** Where the fighter trained in the year of a fight. Empty when the source doesn't say: never fill it with today's team. */
export function teamsOn(stays: readonly Stint[], date: string): TeamThen[] {
  const fought = Number(date.slice(0, 4));
  // Main gym first, then the newest.
  const order = [...stays].sort(
    (x, y) => Number(y.main) - Number(x.main) || (y.from ?? 0) - (x.from ?? 0),
  );
  const found = order.flatMap(({ name, from, to, current, seen }): TeamThen[] => {
    if (from !== null) {
      // "2017-" for a gym already left: only the first year is sure.
      const last = to ?? (current ? Infinity : from);
      if (fought < from || fought > last) return [];
      return [
        {
          name,
          move: from === to ? null : fought === from ? 'joined' : fought === to ? 'left' : null,
        },
      ];
    }
    if (to !== null) return fought === to ? [{ name, move: 'left' }] : [];
    // Still there: every fight since the report. Gone: only the year of the report.
    return seen !== null && (current ? fought >= seen : fought === seen)
      ? [{ name, move: null }]
      : [];
  });
  return found
    .filter((t, i) => found.findIndex((o) => o.name === t.name) === i)
    .sort((x, y) => Number(x.move !== null) - Number(y.move !== null));
}

/** "American Top Team, Kill Cliff FC (joined that year)" */
export const teamText = ({ name, move }: TeamThen, locale: Locale) =>
  move ? wordsFor(locale).gym.moved(name, move) : name;

/** "2012 to 2020", "Since 2020", "Until 2012". Null when no year is known. */
export function yearsText({ from, to, current, seen }: Gym, locale: Locale): string | null {
  const w = wordsFor(locale).gym.years;
  if (from !== null && to !== null) return from === to ? `${from}` : w.span(from, to);
  if (from !== null) return current ? w.since(from) : w.joined(from);
  if (to !== null) return w.until(to);
  return seen !== null ? w.seen(seen) : null;
}
