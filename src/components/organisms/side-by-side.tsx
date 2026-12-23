import Link from "next/link";
import { career, type FighterProfile, matchups, rating } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterThumb } from "../atoms/fighter-thumb";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const percent = (share: number | null) => (share === null ? null : `${Math.round(100 * share)}%`);

/** 1 when the first number is higher, -1 when the second is, 0 when they tie or one is missing. */
const ahead = (a: number | null, b: number | null) => (a === null || b === null ? 0 : Math.sign(a - b));

/** The facts and averages both fighters have, one row each. The better number of a stat is in lime. */
export function SideBySide({ a, b, comparable }: { a: FighterProfile; b: FighterProfile; comparable: boolean }) {
  const facts = (f: FighterProfile) => {
    const record = career.proRecord(f);
    const average = career.averages(f.fights);
    const division = matchups.divisionNow(f);
    return {
      elo: matchups.currentElo(f),
      peak: Math.max(0, ...career.eloPoints(f.fights).map((p) => p.elo), matchups.currentElo(f) ?? 0) || null,
      rank: f.rating?.divisionRank ? `No. ${f.rating.divisionRank}` : "Not ranked",
      official: capitalize(rating.officialLine(f.official, division)?.replace("UFC ", "") ?? "not ranked"),
      division,
      record: record && career.recordLine(record),
      born: f.birthDate && formatDay(f.birthDate),
      height: f.heightInches && career.feet(f.heightInches),
      reach: f.reachInches,
      stance: f.stance,
      average,
    };
  };
  const [x, y] = [facts(a), facts(b)];
  type Row = { label: string; a: string | number | null; b: string | number | null; better?: number };
  const stat = (label: string, pick: (f: NonNullable<typeof x.average>) => number | null, show: (n: number) => string, more = true): Row => {
    const [p, q] = [x.average && pick(x.average), y.average && pick(y.average)];
    const [left, right] = [p === null ? null : show(p), q === null ? null : show(q)];
    return { label, a: left, b: right, better: left === right ? 0 : ahead(p, q) * (more ? 1 : -1) };
  };
  const rows: Row[] = [
    { label: "Our Elo", a: x.elo, b: y.elo, better: comparable ? ahead(x.elo, y.elo) : 0 },
    { label: "Highest Elo", a: x.peak, b: y.peak, better: comparable ? ahead(x.peak, y.peak) : 0 },
    { label: "Division", a: x.division, b: y.division },
    { label: "Our ranking", a: x.rank, b: y.rank },
    { label: "UFC ranking", a: x.official, b: y.official },
    { label: "Professional record", a: x.record, b: y.record },
    { label: "Born", a: x.born, b: y.born },
    { label: "Height", a: x.height, b: y.height },
    { label: "Reach", a: x.reach && `${x.reach}″`, b: y.reach && `${y.reach}″` },
    { label: "Stance", a: x.stance, b: y.stance },
    stat("Significant strikes landed per minute", (f) => f.landed, (n) => n.toFixed(1)),
    stat("Significant strikes taken per minute", (f) => f.absorbed, (n) => n.toFixed(1), false),
    stat("Significant strikes that land", (f) => f.accuracy, (n) => percent(n) ?? ""),
    stat("Takedowns per 15 minutes", (f) => f.takedowns, (n) => n.toFixed(1)),
    stat("Time in control", (f) => f.control, (n) => percent(n) ?? ""),
  ];
  return (
    <section className="border-y border-line bg-graphite-2">
      <div className="mx-auto max-w-7xl px-4 py-11 sm:px-6 sm:py-14">
        <h2 className="sr-only">Side by side</h2>
        <table className="w-full table-fixed">
          <colgroup>
            <col />
            <col className="w-24 sm:w-72" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <Name fighter={a} />
              <td />
              <Name fighter={b} right />
            </tr>
          </thead>
          <tbody>
            {rows
              .filter((row) => row.a !== null || row.b !== null)
              .map((row) => (
                <tr key={row.label} className="border-t border-line">
                  <td className={`py-3 font-semibold sm:text-lg ${row.better === 1 ? "text-lime" : ""}`}>{row.a ?? <Missing />}</td>
                  <th scope="row" className="px-2 py-3 text-center text-sm font-normal text-muted sm:text-[0.95rem]">
                    {row.label}
                  </th>
                  <td className={`py-3 text-right font-semibold sm:text-lg ${row.better === -1 ? "text-lime" : ""}`}>{row.b ?? <Missing />}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">Lime marks the better number. Averages cover the UFC, Contender Series and Road to UFC fights on this site.</p>
      </div>
    </section>
  );
}

function Name({ fighter, right = false }: { fighter: FighterProfile; right?: boolean }) {
  return (
    <th scope="col" className={`pb-5 align-top ${right ? "text-right" : "text-left"}`}>
      <FighterThumb shortName={fighter.shortName} className={`mb-4 w-24 sm:w-44 ${right ? "ml-auto" : ""}`} />
      <Link href={paths.fighter(fighter.slug)} className="headline text-[1.3rem] hover:text-lime sm:text-4xl">
        {fighter.name} {rating.isChampion(fighter.official) && <ChampionBadge className="-translate-y-0.5" />}
      </Link>
    </th>
  );
}

const Missing = () => <span className="font-normal text-muted">Unknown</span>;
