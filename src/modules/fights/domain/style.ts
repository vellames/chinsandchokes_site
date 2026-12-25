import type { FighterRef } from './fight';

/** How a fighter fights, from where each round took place, and who fights the same way. Nothing here says who is better. */

export const CONTROLS = [
  'halfGuard',
  'back',
  'guard',
  'side',
  'mount',
  'ground',
  'clinch',
] as const;
/** Where one holds the other. `ground` is the rest of the ground: no position named. */
export type ControlPlace = (typeof CONTROLS)[number];
export const TARGETS = ['head', 'body', 'leg'] as const;
export type Target = (typeof TARGETS)[number];
export const PLACES = ['distance', 'clinch', 'ground'] as const;
export type Place = (typeof PLACES)[number];

/** Everything a fighter did in the rounds whose positions were timed, added up. Times are in seconds. */
export interface StyleTotals extends Readonly<Record<Place, number>> {
  readonly fighter: FighterRef;
  readonly women: boolean;
  /** Weight class of the last fight. */
  readonly division: string;
  readonly team: string | null;
  /** Highest Elo ever. */
  readonly best: number | null;
  readonly fights: number;
  readonly control: Readonly<Record<ControlPlace, number>>;
  /** Under the opponent's control. */
  readonly controlled: number;
  /** Every strike that landed, the light ones too. */
  readonly strikes: Readonly<Record<Target, number>>;
  readonly significant: Readonly<Record<Target, number>>;
  /** Strikes of the opponent that landed. */
  readonly taken: number;
  readonly knockdowns: number;
  readonly takedownsTried: number;
  readonly submissionsTried: number;
}

/** What a style is made of. Shares go from 0 to 1; the rest is per 15 minutes. */
export const HABITS = [
  'distance',
  'clinch',
  'ground',
  'head',
  'body',
  'leg',
  'control',
  'controlled',
  'landed',
  'taken',
  'takedowns',
  'submissions',
  'knockdowns',
] as const;
export type Habit = (typeof HABITS)[number];
type Habits = Readonly<Record<Habit, number>>;

/** The ones a page puts side by side. */
export const MAIN_HABITS = [
  'ground',
  'control',
  'taken',
  'takedowns',
  'submissions',
  'head',
  'landed',
] as const satisfies readonly Habit[];
export type MainHabit = (typeof MAIN_HABITS)[number];

/** Under this many fights or seconds a style is a guess. */
const [MIN_FIGHTS, MIN_SECONDS] = [6, 2400];
/** An Elo this high once in a career makes a name most fans know. */
export const STAR_ELO = 2200;
const FIGHT = 900;
/** More than 60% of the others is "more than most"; less than 40% is "less than most". */
const [MOST, FEW] = [0.6, 0.4];

const sum = (numbers: Iterable<number>) => [...numbers].reduce((total, n) => total + n, 0);
const mean = (numbers: readonly number[]) => sum(numbers) / numbers.length;
const share = (part: number, whole: number) => (whole > 0 ? part / whole : 0);
const secondsOf = (style: StyleTotals) => sum(PLACES.map((place) => style[place]));
const controlOf = (style: StyleTotals) => sum(Object.values(style.control));

export const enoughSeen = (style: StyleTotals): boolean =>
  style.fights >= MIN_FIGHTS && secondsOf(style) >= MIN_SECONDS;

export function habitsOf(style: StyleTotals): Habits {
  const seconds = secondsOf(style);
  const landed = sum(Object.values(style.strikes));
  const per15 = (count: number) => share(count * FIGHT, seconds);
  return {
    distance: share(style.distance, seconds),
    clinch: share(style.clinch, seconds),
    ground: share(style.ground, seconds),
    head: share(style.strikes.head, landed),
    body: share(style.strikes.body, landed),
    leg: share(style.strikes.leg, landed),
    control: share(controlOf(style), seconds),
    controlled: share(style.controlled, seconds),
    landed: per15(landed),
    taken: per15(style.taken),
    takedowns: per15(style.takedownsTried),
    submissions: per15(style.submissionsTried),
    knockdowns: per15(style.knockdowns),
  };
}

/** The fighter and everyone it can be compared with: men with men, women with women. */
function poolOf(all: readonly StyleTotals[], slug: string) {
  const seen = all.filter(enoughSeen);
  const own = seen.find((style) => style.fighter.slug === slug);
  return own && { own, pool: seen.filter((style) => style.women === own.women) };
}

interface Compared {
  readonly value: number;
  /** Of every fighter we compare, each one counting the same. */
  readonly average: number;
}

export interface StyleMap {
  /** Share of the time in each place. */
  readonly where: Readonly<Record<Place, Compared>>;
  /** Seconds in control in a 15-minute fight: all of it, then by position. */
  readonly controlled: Compared;
  readonly control: Readonly<Record<ControlPlace, Compared>>;
  /** Share of the significant strikes. */
  readonly strikes: Readonly<Record<Target, Compared>>;
  /** Next to the others, how much time these fights spend on the ground. */
  readonly onGround: 'more' | 'less' | 'same';
}

/** Where a fighter's fights take place. Null when we saw too little. */
export function styleMap(all: readonly StyleTotals[], slug: string): StyleMap | null {
  const found = poolOf(all, slug);
  if (!found) return null;
  const { own, pool } = found;
  const compare = (pick: (style: StyleTotals) => number): Compared => ({
    value: pick(own),
    average: mean(pool.map(pick)),
  });
  const each = <K extends string>(
    keys: readonly K[],
    pick: (style: StyleTotals, key: K) => number,
  ) =>
    Object.fromEntries(keys.map((key) => [key, compare((style) => pick(style, key))])) as Record<
      K,
      Compared
    >;
  const place = placeOf(pool, own, 'ground');
  return {
    where: each(PLACES, (style, key) => share(style[key], secondsOf(style))),
    controlled: compare((style) => share(controlOf(style) * FIGHT, secondsOf(style))),
    control: each(CONTROLS, (style, key) => share(style.control[key] * FIGHT, secondsOf(style))),
    strikes: each(TARGETS, (style, key) =>
      share(style.significant[key], sum(Object.values(style.significant))),
    ),
    onGround: place > MOST ? 'more' : place < FEW ? 'less' : 'same',
  };
}

/** Share of the others with less of this habit: 0 is the lowest, 1 the highest. */
function placeOf(pool: readonly StyleTotals[], style: StyleTotals, habit: Habit): number {
  const own = habitsOf(style)[habit];
  return share(pool.filter((s) => habitsOf(s)[habit] < own).length, pool.length - 1);
}

export interface Similar {
  readonly style: StyleTotals;
  /** Had an Elo of 2200 or more. */
  readonly star: boolean;
  /** Share of the others whose style is farther away. */
  readonly closerThan: number;
  /** What sets the two apart the most, and if this one does it more. */
  readonly gap: { readonly habit: Habit; readonly more: boolean };
}

/** Everyone we compare with a fighter, the most alike first. */
export function closestTo(all: readonly StyleTotals[], slug: string): Similar[] {
  const found = poolOf(all, slug);
  if (!found) return [];
  const { own, pool } = found;
  const habits = new Map(pool.map((style) => [style, habitsOf(style)]));
  // Each habit counts the same: its distance is measured in how much fighters usually differ in it.
  const usual = Object.fromEntries(
    HABITS.map((habit) => {
      const values = [...habits.values()].map((h) => h[habit]);
      const middle = mean(values);
      return [habit, Math.sqrt(mean(values.map((v) => (v - middle) ** 2)))];
    }),
  ) as Record<Habit, number>;
  const mine = habitsOf(own);
  const others = pool
    .filter((style) => style !== own)
    .map((style) => {
      const theirs = habits.get(style) ?? habitsOf(style);
      const steps = HABITS.map((habit) => ({
        habit,
        by: share(theirs[habit] - mine[habit], usual[habit]),
      }));
      const [widestStep] = [...steps].sort((x, y) => Math.abs(y.by) - Math.abs(x.by));
      return {
        style,
        distance: Math.sqrt(mean(steps.map((s) => s.by ** 2))),
        gap: { habit: widestStep?.habit ?? HABITS[0], more: (widestStep?.by ?? 0) > 0 },
      };
    })
    .sort((x, y) => x.distance - y.distance);
  return others.map(({ style, gap, distance }) => ({
    style,
    gap,
    star: (style.best ?? 0) >= STAR_ELO,
    closerThan: share(others.filter((o) => o.distance > distance).length, others.length),
  }));
}

export interface HabitLine {
  readonly habit: MainHabit;
  /** `place` is where it is among everyone, 0 to 1; `value` is the number itself. */
  readonly a: { readonly value: number; readonly place: number };
  readonly b: { readonly value: number; readonly place: number };
}

/** The main habits of two fighters, from the most alike to the most different. Empty when we saw too little of one. */
export function sideBySide(all: readonly StyleTotals[], a: string, b: string): HabitLine[] {
  const found = poolOf(all, a);
  const other = found?.pool.find((style) => style.fighter.slug === b);
  if (!found || !other) return [];
  const { own, pool } = found;
  const at = (style: StyleTotals, habit: MainHabit) => ({
    value: habitsOf(style)[habit],
    place: placeOf(pool, style, habit),
  });
  const spread = (line: HabitLine) => Math.abs(line.a.place - line.b.place);
  return MAIN_HABITS.map((habit) => ({ habit, a: at(own, habit), b: at(other, habit) })).sort(
    (x, y) => spread(x) - spread(y),
  );
}

/** Where two fighters differ the most, widest first. */
export const widest = (all: readonly StyleTotals[], a: string, b: string, count: number) =>
  sideBySide(all, a, b).reverse().slice(0, count);
