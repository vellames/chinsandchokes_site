import Link from "next/link";
import type { ReactNode } from "react";
import { career, type FighterProfile, rating as elo } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";
import { ChampionBadge } from "../atoms/champion-badge";
import { FighterPhoto } from "../atoms/fighter-photo";

/** Name and number side by side, then the facts a fan looks for first. */
export function FighterHeader({ fighter }: { fighter: FighterProfile }) {
  const { rating, official } = fighter;
  const division = rating?.division ?? career.divisionOf(fighter.fights);
  const summary = rating && career.eloSummary(rating, career.eloPoints(fighter.fights));
  const record = career.proRecord(fighter);
  const inside = career.recordsByPromotion(fighter.fights);
  const women = division !== null && elo.isWomens(division);
  const pound = rating?.poundForPoundRank ?? null;
  const facts: { value: ReactNode; label: string; href?: string }[] = [
    ...(rating?.divisionRank && division ? [{ value: `No. ${rating.divisionRank}`, label: `at ${division}, our ranking`, href: paths.ranking(elo.divisionSlug(division)) }] : []),
    ...(rating?.active && rating.divisionRank ? [elo.officialFact(official, division)] : []),
    ...(pound !== null && pound <= elo.POUND_FOR_POUND_SIZE
      ? [{ value: `No. ${pound}`, label: `${women ? "women's" : "men's"} pound for pound, our ranking`, href: paths.ranking(women ? "womens-pound-for-pound" : "pound-for-pound") }]
      : []),
    ...(summary ? [{ value: summary.peak, label: `highest Elo, ${summary.peakDate ? formatDay(summary.peakDate) : "right now"}` }] : []),
    ...(record ? [{ value: career.recordLine(record), label: `professional record, wins first${record.draws > 0 ? " and draws last" : ""}` }] : []),
    ...inside.map(({ promotion, record: here }) => ({ value: career.recordLine(here), label: `in the ${promotion.shortName}` })),
  ];
  const body = [
    ["Height", fighter.heightInches && career.feet(fighter.heightInches)],
    ["Reach", fighter.reachInches && `${fighter.reachInches}″`],
    ["Stance", fighter.stance],
    ["Born", fighter.birthDate && formatDay(fighter.birthDate)],
    ["Team", fighter.team],
  ] as const;
  return (
    <header className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-7">
        <div className="flex min-w-0 flex-[1_1_20rem] items-end gap-7">
          {fighter.photo && (
            <div className="hidden w-44 shrink-0 sm:block">
              <FighterPhoto fighter={fighter} sizes="176px" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[0.95rem] text-muted">{[division, fighter.country, fighter.nickname && `“${fighter.nickname}”`].filter(Boolean).join(", ")}</p>
            <h1 className="headline mt-2 text-6xl leading-[0.88] sm:text-8xl xl:text-9xl">
              {fighter.name} {elo.isChampion(official) && <ChampionBadge className="ml-1 -translate-y-[0.12em] !text-[0.3em]" />}
            </h1>
          </div>
        </div>
        {summary && (
          <div>
            <p className="headline text-8xl leading-[0.8] text-lime sm:text-9xl">{summary.elo}</p>
            <p className="mt-3 max-w-[18rem] text-muted">{career.eloNote(rating, summary, formatDay)}</p>
          </div>
        )}
      </div>
      <dl className="mt-9 grid grid-cols-2 gap-x-7 gap-y-5 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
        {facts.map(({ value, label, href }) => (
          <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-3">
            <dt className="mt-1 text-[0.95rem] text-muted">{label}</dt>
            <dd className="headline text-3xl sm:text-4xl">
              {href ? (
                <Link href={href} className="underline decoration-line decoration-2 underline-offset-4 hover:text-lime">
                  {value}
                </Link>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-2 text-[0.95rem]">
        {body.map(
          ([label, value]) =>
            value && (
              <div key={label} className="flex gap-2">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ),
        )}
      </dl>
      <p className="mt-5">
        <Link
          href={`${paths.compare()}?a=${fighter.slug}`}
          className="inline-flex min-h-11 items-center border border-lime px-5 font-semibold text-lime hover:bg-lime hover:text-charcoal"
        >
          Compare with another fighter
        </Link>
      </p>
    </header>
  );
}
