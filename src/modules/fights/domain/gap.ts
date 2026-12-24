import type { Locale } from '@/core/locale';
import { type Averages, averages } from './career';
import type { Corner } from './fight';
import type { FighterProfile } from './fighter';
import { type Words, wordsFor } from './words';

/** One thing that sets two fighters apart, said with the two numbers. */
export interface Gap {
  /** "Volume", "Defense", "Accuracy", "Takedowns", "Control", "Age" or "Reach", in the reader's language. */
  readonly topic: string;
  /** The gap at a glance: both numbers in the order of the pair, or the distance between them. */
  readonly figure: string;
  readonly text: string;
}

type Names = Readonly<Record<Corner, string>>;
type Scored = Gap & { readonly size: number };
type Stat = 'volume' | 'defense' | 'accuracy' | 'takedowns' | 'control';

/** Under a quarter of the bigger number, two averages are too close to call a difference. */
const WIDE_ENOUGH = 0.25;
/** The years and the inches that count as much as one average being double the other. */
const [MANY_YEARS, MANY_INCHES] = [15, 10];
const YEAR = 365.25 * 24 * 60 * 60 * 1000;

/**
 * Where two fighters differ the most, widest first: only what the numbers say, never what it means for a fight.
 * Close, equal and unknown numbers are left out, so the list can be empty.
 */
export function widestGaps(
  a: FighterProfile,
  b: FighterProfile,
  names: Names,
  locale: Locale,
  limit = 4,
): Gap[] {
  const w = wordsFor(locale).gap;
  const [x, y] = [averages(a.fights), averages(b.fights)];
  /** The sentence is about the fighter with more, or with less when `fewer`. */
  const stat = (
    topic: Stat,
    pick: (average: Averages) => number | null,
    show: (n: number) => string,
    fewer = false,
  ): Scored[] => {
    const [p, q] = [x && pick(x), y && pick(y)];
    if (p === null || q === null || show(p) === show(q)) return [];
    const aFirst = fewer ? p < q : p > q;
    const [first, second] = aFirst ? (['a', 'b'] as const) : (['b', 'a'] as const);
    const value = { a: show(p), b: show(q) };
    return [
      {
        topic: w.topics[topic],
        figure: w.versus(value.a, value.b),
        text: w[topic](names[first], value[first], names[second], value[second]),
        size: Math.abs(p - q) / Math.max(p, q),
      },
    ];
  };
  const gaps: Scored[] = [
    ...stat('volume', (f) => f.landed, w.rate),
    ...stat('defense', (f) => f.absorbed, w.rate, true),
    ...stat('accuracy', (f) => f.accuracy, w.share),
    ...stat('takedowns', (f) => f.takedowns, w.rate),
    ...stat('control', (f) => f.control, w.share),
    ...age(a, b, names, w),
    ...reach(a, b, names, w),
  ];
  return gaps
    .filter((gap) => gap.size >= WIDE_ENOUGH)
    .sort((p, q) => q.size - p.size)
    .slice(0, limit)
    .map(({ topic, figure, text }) => ({ topic, figure, text }));
}

function age(a: FighterProfile, b: FighterProfile, names: Names, w: Words['gap']): Scored[] {
  if (!a.birthDate || !b.birthDate) return [];
  const years = Math.round(Math.abs(Date.parse(a.birthDate) - Date.parse(b.birthDate)) / YEAR);
  const born = (day: string) => day.slice(0, 4);
  return [
    {
      topic: w.topics.age,
      figure: w.years(years),
      text: w.born(names.a, born(a.birthDate), names.b, born(b.birthDate)),
      size: years / MANY_YEARS,
    },
  ];
}

function reach(a: FighterProfile, b: FighterProfile, names: Names, w: Words['gap']): Scored[] {
  if (!a.reachInches || !b.reachInches) return [];
  const inches = Math.abs(a.reachInches - b.reachInches);
  const [mine, theirs] = [
    { name: names.a, inches: a.reachInches },
    { name: names.b, inches: b.reachInches },
  ];
  const [longer, shorter] = mine.inches > theirs.inches ? [mine, theirs] : [theirs, mine];
  return [
    {
      topic: w.topics.reach,
      figure: w.inches(inches),
      text: w.reach(longer.name, longer.inches, shorter.name, shorter.inches),
      size: inches / MANY_INCHES,
    },
  ];
}
