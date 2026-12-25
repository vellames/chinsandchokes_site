import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Form } from '@/components/atoms/form/form';
import { Link } from '@/components/atoms/link/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { LinkMenu } from '@/components/molecules/link-menu/link-menu';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { LeaderBar } from '@/components/organisms/leader-bar/leader-bar';
import { TimeMachineSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import {
  type DayRanking,
  divisionName,
  getDayRanking,
  parseDay,
  rating,
  type SinceThen,
  story,
} from '@/modules/fights';
import { getLocale, getT, useLocale, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay, formatLongDay, formatMonth } from '@/lib/dates';
import { paths } from '@/lib/site';

const SHOWN = 15;

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).timeMachine.meta;
  return {
    title: t.title,
    description: t.description,
    alternates: await pageAlternates(paths.timeMachine()),
  };
}

/** Where the fighter is in our ranking today. */
function Now({ now }: { now: SinceThen }) {
  const [t, locale] = [useT().timeMachine.list, useLocale()];
  const lines = {
    ranked: (n: Extract<SinceThen, { kind: 'ranked' }>) => [t.rank(n.rank), t.moved(n.moved)],
    elsewhere: (n: Extract<SinceThen, { kind: 'elsewhere' }>) => [
      t.rank(n.rank),
      divisionName(n.division, locale),
    ],
  };
  const [main, note] =
    now.kind === 'ranked'
      ? lines.ranked(now)
      : now.kind === 'elsewhere'
        ? lines.elsewhere(now)
        : now.kind === 'retired'
          ? [t.retired]
          : [t.unranked, now.last && t.lastFought(formatMonth(now.last, locale))];
  return (
    <span className="w-24 shrink-0 sm:w-56">
      <span className="block font-semibold">{main}</span>
      {note && <span className="block text-sm text-muted">{note}</span>}
    </span>
  );
}

/** Who was ahead that day, and who among the others came to lead later. */
function Summary({ view }: { view: DayRanking }) {
  const [t, locale] = [useT().timeMachine, useLocale()];
  const { list, lead, future } = view;
  const [one, two] = list;
  if (!one) return null;
  const first = one.fighter.shortName;
  const names = story.list(
    future.map((f) => f.shortName),
    locale,
  );
  return [
    two && lead !== null ? t.lead(first, lead, two.fighter.shortName) : t.alone(first),
    future.length > 0 && t.future(names, future.length),
  ]
    .filter(Boolean)
    .join(' ');
}

async function View({
  searchParams,
}: Pick<PageProps<'/[locale]/rankings/time-machine'>, 'searchParams'>) {
  const params = await searchParams;
  const asked = typeof params.division === 'string' ? params.division : null;
  const view = await getDayRanking(parseDay(params.day), asked, SHOWN);
  const [t, locale] = [(await getT()).timeMachine, await getLocale()];
  if (!view) {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <EmptyState title={t.empty} />
      </div>
    );
  }
  const { day, division, before, after, first, last, list, ranked } = view;
  const name = divisionName(division, locale);
  const slug = rating.divisionSlug(division);
  const here = paths.timeMachine(day, slug);
  const divisions = rating.DIVISIONS.map((d) => ({
    href: paths.timeMachine(day, rating.divisionSlug(d)),
    label: divisionName(d, locale),
  }));
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
          <p className="kicker text-lime">{t.kicker(name)}</p>
          <h1 className="headline mt-3 text-5xl sm:text-7xl">
            {t.title(formatLongDay(day, locale))}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {view.moved && `${t.moved(formatDay(first, locale), formatDay(last, locale))} `}
            <Summary view={view} />
          </p>
          <div className="mt-9">
            <LeaderBar runs={view.runs} year={Number(day.slice(0, 4))} />
          </div>
          <div
            role="group"
            aria-label={t.days.label}
            className="mt-6 flex flex-wrap items-end gap-2"
          >
            {before && (
              <Link href={paths.timeMachine(before, slug)} scroll={false} className="chip">
                {t.days.before}
              </Link>
            )}
            {after && (
              <Link href={paths.timeMachine(after, slug)} scroll={false} className="chip">
                {t.days.after}
              </Link>
            )}
            <Form
              action={paths.timeMachine()}
              scroll={false}
              className="flex flex-wrap items-end gap-2 sm:ml-4"
            >
              <input type="hidden" name="division" value={slug} />
              <div>
                <label htmlFor="day" className="mb-1.5 block text-sm text-muted">
                  {t.days.any}
                </label>
                <input
                  key={day}
                  id="day"
                  name="day"
                  type="date"
                  required
                  min={first}
                  max={last}
                  defaultValue={day}
                  className="h-11 field px-3"
                />
              </div>
              <button type="submit" className="btn h-11 px-5">
                {t.days.go}
              </button>
            </Form>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <h2 id="that-day" className="title">
          {t.list.title(name)}
        </h2>
        {/* Twelve chips would push the list off a phone: there they are a menu. */}
        <div className="mt-5 sm:hidden">
          <LinkMenu compact label={t.divisions} links={divisions} current={here} />
        </div>
        <div className="mt-5 max-sm:hidden">
          <ChipLinks label={t.divisions} links={divisions} current={here} />
        </div>
        {list.length === 0 ? (
          <p className="card mt-6 py-8 text-muted">{t.list.none}</p>
        ) : (
          <>
            <p className="kicker mt-6 mb-2 text-right text-muted">{t.list.columns}</p>
            <ol aria-labelledby="that-day" className="card">
              {list.map(({ place, fighter, elo, now }) => (
                <li key={fighter.slug} className="-mb-px border-b border-line">
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="group flex items-center gap-3 py-3 -outline-offset-2 hover:bg-fill sm:gap-4 sm:px-1"
                  >
                    <span className="num w-8 shrink-0">{place}</span>
                    <FighterThumb fighter={fighter} className="max-sm:hidden" />
                    <span className="min-w-0 grow font-semibold group-hover:underline">
                      {fighter.name}
                    </span>
                    <span className="num shrink-0 sm:mr-3">{elo}</span>
                    <Now now={now} />
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
        <p className="mt-4 max-w-3xl text-sm text-muted">{t.note(ranked)}</p>
      </section>
    </>
  );
}

export default function TimeMachinePage({
  searchParams,
}: PageProps<'/[locale]/rankings/time-machine'>) {
  return (
    <Suspense fallback={<TimeMachineSkeleton />}>
      <View searchParams={searchParams} />
    </Suspense>
  );
}
