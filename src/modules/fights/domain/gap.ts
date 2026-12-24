import { type Averages, averages } from './career';
import type { Corner } from './fight';
import type { FighterProfile } from './fighter';

/** One thing that sets two fighters apart, said with the two numbers. */
export interface Gap {
  readonly topic: 'Volume' | 'Defense' | 'Accuracy' | 'Takedowns' | 'Control' | 'Age' | 'Reach';
  /** The gap at a glance: both numbers in the order of the pair, or the distance between them. */
  readonly figure: string;
  readonly text: string;
}

type Names = Readonly<Record<Corner, string>>;
type Scored = Gap & { readonly size: number };

/** Under a quarter of the bigger number, two averages are too close to call a difference. */
const WIDE_ENOUGH = 0.25;
/** The years and the inches that count as much as one average being double the other. */
const [MANY_YEARS, MANY_INCHES] = [15, 10];
const YEAR = 365.25 * 24 * 60 * 60 * 1000;

const perMinute = (n: number) => n.toFixed(1);
const share = (n: number) => `${Math.round(100 * n)}%`;

/**
 * Where two fighters differ the most, widest first: only what the numbers say, never what it means for a fight.
 * Close, equal and unknown numbers are left out, so the list can be empty.
 */
export function widestGaps(a: FighterProfile, b: FighterProfile, names: Names, limit = 4): Gap[] {
  const [x, y] = [averages(a.fights), averages(b.fights)];
  /** `text` gets the fighter the sentence is about first: the one with more, or with less when `fewer`. */
  const stat = (
    topic: Gap['topic'],
    pick: (average: Averages) => number | null,
    show: (n: number) => string,
    text: (first: string, firstValue: string, second: string, secondValue: string) => string,
    fewer = false,
  ): Scored[] => {
    const [p, q] = [x && pick(x), y && pick(y)];
    if (p === null || q === null || show(p) === show(q)) return [];
    const aFirst = fewer ? p < q : p > q;
    const [first, second] = aFirst ? (['a', 'b'] as const) : (['b', 'a'] as const);
    const value = { a: show(p), b: show(q) };
    return [
      {
        topic,
        figure: `${value.a} vs. ${value.b}`,
        text: text(names[first], value[first], names[second], value[second]),
        size: Math.abs(p - q) / Math.max(p, q),
      },
    ];
  };
  const gaps: Scored[] = [
    ...stat(
      'Volume',
      (f) => f.landed,
      perMinute,
      (one, n, two, m) => `${one} lands ${n} significant strikes a minute, ${two} ${m}.`,
    ),
    ...stat(
      'Defense',
      (f) => f.absorbed,
      perMinute,
      (one, n, two, m) => `${one} takes ${n} significant strikes a minute, ${two} ${m}.`,
      true,
    ),
    ...stat(
      'Accuracy',
      (f) => f.accuracy,
      share,
      (one, n, two, m) => `${one} lands ${n} of the significant strikes thrown, ${two} ${m}.`,
    ),
    ...stat(
      'Takedowns',
      (f) => f.takedowns,
      perMinute,
      (one, n, two, m) => `${one} lands ${n} takedowns per 15 minutes, ${two} ${m}.`,
    ),
    ...stat(
      'Control',
      (f) => f.control,
      share,
      (one, n, two, m) => `${one} spends ${n} of a fight in control, ${two} ${m}.`,
    ),
    ...age(a, b, names),
    ...reach(a, b, names),
  ];
  return gaps
    .filter((gap) => gap.size >= WIDE_ENOUGH)
    .sort((p, q) => q.size - p.size)
    .slice(0, limit)
    .map(({ topic, figure, text }) => ({ topic, figure, text }));
}

function age(a: FighterProfile, b: FighterProfile, names: Names): Scored[] {
  if (!a.birthDate || !b.birthDate) return [];
  const years = Math.round(Math.abs(Date.parse(a.birthDate) - Date.parse(b.birthDate)) / YEAR);
  const born = (day: string) => day.slice(0, 4);
  return [
    {
      topic: 'Age',
      figure: `${years} years`,
      text: `${names.a} was born in ${born(a.birthDate)}, ${names.b} in ${born(b.birthDate)}.`,
      size: years / MANY_YEARS,
    },
  ];
}

function reach(a: FighterProfile, b: FighterProfile, names: Names): Scored[] {
  if (!a.reachInches || !b.reachInches) return [];
  const inches = Math.abs(a.reachInches - b.reachInches);
  const [longer, shorter] = a.reachInches > b.reachInches ? ([a, b] as const) : ([b, a] as const);
  const name = (f: FighterProfile) => (f === a ? names.a : names.b);
  return [
    {
      topic: 'Reach',
      figure: `${inches} inches`,
      text: `${name(longer)} has a ${longer.reachInches}″ reach, ${name(shorter)} ${shorter.reachInches}″.`,
      size: inches / MANY_INCHES,
    },
  ];
}
