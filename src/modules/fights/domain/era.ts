import type { FighterRef } from './fight';
import { DIVISIONS, divisionSlug } from './rating';

/** One of the two best Elos of a division at the end of a year, among the fighters still active in it. */
export interface YearLeader {
  readonly year: number;
  readonly division: string;
  readonly place: 1 | 2;
  readonly fighter: FighterRef;
  readonly elo: number;
}

/** Someone won a title fight. We don't know about belts that were vacated or taken away. */
export interface TitleWin {
  /** Calendar day, "2026-05-09". */
  readonly date: string;
  readonly division: string;
  readonly fighter: FighterRef;
}

export interface EraYear {
  readonly year: number;
  readonly first: { readonly fighter: FighterRef; readonly elo: number };
  readonly second: { readonly fighter: FighterRef; readonly elo: number } | null;
  /** Points between our No. 1 and our No. 2. */
  readonly lead: number | null;
  /** Whoever won the division's most recent title fight by the end of the year. */
  readonly belt: FighterRef | null;
  /** Our No. 1 is not the last title-fight winner. False while the division had no title fight. */
  readonly differs: boolean;
}

/** The same name on top for one or more years in a row. */
export interface Reign {
  readonly fighter: FighterRef;
  readonly from: number;
  readonly to: number;
  readonly years: number;
}

export interface Era extends Reign {
  readonly bestElo: number;
  readonly widestLead: number | null;
}

export interface DivisionEras {
  readonly slug: string;
  readonly name: string;
  /** Oldest first. */
  readonly years: readonly EraYear[];
  /** Our No. 1, year after year. */
  readonly reigns: readonly Reign[];
  /** The last title-fight winner, year after year. */
  readonly belts: readonly Reign[];
  /** Reigns of at least ERA_YEARS years, oldest first. */
  readonly eras: readonly Era[];
  readonly longest: Reign | null;
  /** The year with the most points between our No. 1 and No. 2. */
  readonly widest: EraYear | null;
  /** Years that had a title-fight winner, and in how many of them it was our No. 1. */
  readonly compared: number;
  readonly agreed: number;
}

/** A stretch as the last title-fight winner of a division. Days are "2026-05-09". */
export interface TitleStretch {
  readonly division: string;
  readonly from: string;
  /** The day someone else won a title fight there. Null while nobody has. */
  readonly to: string | null;
}

/**
 * When a fighter was the last to win a title fight of a division, oldest first. A belt that was vacated or
 * taken away isn't in the data: the stretch runs until someone else wins a title fight there.
 */
export function titleStretches(titleWins: readonly TitleWin[], slug: string): TitleStretch[] {
  const divisions = new Set(titleWins.map((w) => w.division));
  return [...divisions]
    .flatMap((division) => {
      const wins = titleWins
        .filter((w) => w.division === division)
        .sort((x, y) => x.date.localeCompare(y.date));
      return wins.flatMap((win, i): TitleStretch[] => {
        const mine = win.fighter.slug === slug;
        const already = wins[i - 1]?.fighter.slug === slug;
        if (!mine || already) return [];
        const next = wins.slice(i + 1).find((w) => w.fighter.slug !== slug);
        return [{ division, from: win.date, to: next?.date ?? null }];
      });
    })
    .sort((x, y) => x.from.localeCompare(y.from));
}

/** One good year is a peak; three in a row is an era. */
export const ERA_YEARS = 3;

/** "3 years in a row, 2018 to 2020", or "1 year, 2021". */
export const reignText = ({ years, from, to }: Reign) =>
  years === 1 ? `1 year, ${from}` : `${years} years in a row, ${from} to ${to}`;

function runs(years: readonly EraYear[], who: (year: EraYear) => FighterRef | null): Reign[] {
  const out: Reign[] = [];
  for (const year of years) {
    const fighter = who(year);
    if (!fighter) continue;
    const last = out.at(-1);
    if (last && last.fighter.slug === fighter.slug && last.to === year.year - 1) {
      out[out.length - 1] = { ...last, to: year.year, years: last.years + 1 };
    } else {
      out.push({ fighter, from: year.year, to: year.year, years: 1 });
    }
  }
  return out;
}

/** Who led each division year by year, next to the title fights. Divisions lightest first, men before women. */
export function toEras(
  leaders: readonly YearLeader[],
  titleWins: readonly TitleWin[],
): DivisionEras[] {
  return DIVISIONS.flatMap((name) => {
    const mine = leaders.filter((l) => l.division === name);
    const wins = titleWins
      .filter((w) => w.division === name)
      .sort((x, y) => x.date.localeCompare(y.date));
    const years = mine
      .filter((l) => l.place === 1)
      .sort((x, y) => x.year - y.year)
      .map(({ year, fighter, elo }): EraYear => {
        const second = mine.find((l) => l.year === year && l.place === 2) ?? null;
        const belt = wins.findLast((w) => w.date <= `${year}-12-31`)?.fighter ?? null;
        return {
          year,
          first: { fighter, elo },
          second: second && { fighter: second.fighter, elo: second.elo },
          lead: second && elo - second.elo,
          belt,
          differs: belt !== null && belt.slug !== fighter.slug,
        };
      });
    if (years.length === 0) return [];
    const reigns = runs(years, (y) => y.first.fighter);
    const compared = years.filter((y) => y.belt);
    const led = years.filter((y) => y.lead !== null);
    return [
      {
        slug: divisionSlug(name),
        name,
        years,
        reigns,
        belts: runs(years, (y) => y.belt),
        eras: reigns
          .filter((r) => r.years >= ERA_YEARS)
          .map((reign) => {
            const span = years.filter((y) => y.year >= reign.from && y.year <= reign.to);
            const leads = span.flatMap((y) => (y.lead === null ? [] : [y.lead]));
            return {
              ...reign,
              bestElo: Math.max(...span.map((y) => y.first.elo)),
              widestLead: leads.length > 0 ? Math.max(...leads) : null,
            };
          }),
        longest: reigns.reduce<Reign | null>((x, y) => (x && x.years >= y.years ? x : y), null),
        widest: led.reduce<EraYear | null>(
          (x, y) => (x && (x.lead ?? 0) >= (y.lead ?? 0) ? x : y),
          null,
        ),
        compared: compared.length,
        agreed: compared.filter((y) => !y.differs).length,
      },
    ];
  });
}

/** The longest reign of them all, and where. */
export function longestReign(
  divisions: readonly DivisionEras[],
): { division: Pick<DivisionEras, 'slug' | 'name' | 'reigns'>; reign: Reign } | null {
  return divisions.reduce<ReturnType<typeof longestReign>>(
    (best, { slug, name, reigns, longest }) =>
      longest && (!best || longest.years > best.reign.years)
        ? { division: { slug, name, reigns }, reign: longest }
        : best,
    null,
  );
}

/** One spell as our No. 1, with what the years inside it say. */
export interface ReignStory extends Reign {
  /** At least ERA_YEARS years in a row. */
  readonly era: boolean;
  readonly bestElo: number;
  readonly widestLead: number | null;
  /** The years of the reign, newest first. */
  readonly span: readonly EraYear[];
  /** Who else had won the last title fight, and in which years, oldest first. */
  readonly others: readonly { readonly fighter: FighterRef; readonly years: readonly number[] }[];
  /** Years of the reign before the division had a title fight. */
  readonly untitled: number;
}

/** Every spell as our No. 1, newest first: one line per fighter instead of one per year. */
export function reignStories({ years, reigns }: DivisionEras): ReignStory[] {
  return reigns
    .map((reign): ReignStory => {
      const span = years.filter((y) => y.year >= reign.from && y.year <= reign.to);
      const leads = span.flatMap((y) => (y.lead === null ? [] : [y.lead]));
      const others: { fighter: FighterRef; years: number[] }[] = [];
      for (const { year, belt, differs } of span) {
        if (!belt || !differs) continue;
        const known = others.find((o) => o.fighter.slug === belt.slug);
        if (known) known.years.push(year);
        else others.push({ fighter: belt, years: [year] });
      }
      return {
        ...reign,
        era: reign.years >= ERA_YEARS,
        bestElo: Math.max(...span.map((y) => y.first.elo)),
        widestLead: leads.length > 0 ? Math.max(...leads) : null,
        span: span.toReversed(),
        others,
        untitled: span.filter((y) => !y.belt).length,
      };
    })
    .toReversed();
}

/** Whether our No. 1 had also won the division's last title fight during the reign. Never "the champion". */
export function titleNote({ years, from, others, untitled }: ReignStory): string {
  if (untitled === years) return 'No title fight in the division yet.';
  const differed = others.reduce((sum, o) => sum + o.years.length, 0);
  if (differed > 0) {
    if (years === 1) return `${others[0]?.fighter.name} had won it.`;
    const who = others.map((o) => `${o.fighter.name} (${o.years.join(', ')})`).join(', ');
    const when = differed === years ? 'every year' : `in ${differed} of ${years} years`;
    return `Someone else had won it ${when}: ${who}.`;
  }
  if (untitled > 0) {
    return `The same fighter had won it from ${from + untitled}. No title fight before that.`;
  }
  return years === 1 ? 'The same fighter had won it.' : 'The same fighter had won it, every year.';
}

const COUNT: Record<number, string> = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six' };

/** The page's opening line: how many eras, and who is on top in the latest year we have. */
export function eraSummary({ eras, years }: DivisionEras): string {
  const count = eras.length;
  const held =
    count === 0
      ? 'Nobody has been our No. 1 for three years in a row yet.'
      : `${count === 1 ? 'One fighter was' : `${COUNT[count] ?? count} fighters were`} our No. 1 for three years in a row or more.`;
  const latest = years.at(-1);
  if (!latest) return held;
  const ahead =
    latest.lead === null
      ? ''
      : `, ${latest.lead} ${latest.lead === 1 ? 'point' : 'points'} ahead of our No. 2`;
  return `${held} The latest No. 1 is ${latest.first.fighter.name}${ahead}.`;
}
