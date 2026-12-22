import Link from "next/link";
import type { EventSummary } from "@/modules/fights";
import { formatDay } from "@/lib/dates";
import { paths } from "@/lib/site";

/** Events as rows, in two columns on wide screens. */
export function EventList({ events }: { events: readonly EventSummary[] }) {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {events.map((event) => (
        <li key={event.slug} className="border-b border-line">
          <Link href={paths.fightEvent(event.slug)} className="flex min-h-11 justify-between gap-4 py-3.5 hover:text-lime">
            <b className="font-semibold">{event.name}</b>
            <span className="shrink-0 text-muted">{formatDay(event.date)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One link per year with events, newest first. */
export function YearLinks({ years, current }: { years: readonly string[]; current?: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Events by year">
      {years.map((year) => (
        <li key={year}>
          <Link
            href={paths.fightYear(year)}
            aria-current={year === current ? "page" : undefined}
            className={`flex min-h-11 items-center border px-4 font-semibold ${
              year === current ? "border-lime bg-lime text-charcoal" : "border-muted/50 text-bone hover:border-lime"
            }`}
          >
            {year}
          </Link>
        </li>
      ))}
    </ul>
  );
}
