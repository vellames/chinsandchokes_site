import { Link } from '@/components/atoms/link/link';
import type { EventSummary } from '@/modules/fights';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';
import { useLocale, useT } from '@/i18n/server';

/** Events as rows, in two columns on wide screens. */
export function EventList({ events }: { events: readonly EventSummary[] }) {
  const locale = useLocale();
  return (
    <ul className="card grid md:grid-cols-2">
      {events.map((event) => (
        <li key={event.slug} className="-mb-px border-b border-line">
          <Link
            href={paths.fightEvent(event.slug)}
            className="flex min-h-12 items-center justify-between gap-4 px-4 py-2.5 -outline-offset-2 hover:bg-fill"
          >
            <b className="font-semibold">{event.name}</b>
            <span className="shrink-0 text-muted">{formatDay(event.date, locale)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One link per year with events, newest first. */
export function YearLinks({ years, current }: { years: readonly string[]; current?: string }) {
  const t = useT().fightParts.eventList;
  return (
    <ul className="flex flex-wrap gap-2" aria-label={t.byYear}>
      {years.map((year) => (
        <li key={year}>
          <Link
            href={paths.fightYear(year)}
            aria-current={year === current ? 'page' : undefined}
            className="chip"
          >
            {year}
          </Link>
        </li>
      ))}
    </ul>
  );
}
