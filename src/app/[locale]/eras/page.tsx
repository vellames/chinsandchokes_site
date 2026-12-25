import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { EraStrip } from '@/components/molecules/era-strip/era-strip';
import { type DivisionEras, divisionName, eras as era, getEras, rating } from '@/modules/fights';
import type { Messages } from '@/i18n/messages';
import { getT, useLocale, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).eras.meta, alternates: await pageAlternates(paths.eras()) };
}

const COLUMNS = 'lg:grid-cols-[11rem_15rem_minmax(0,1fr)_15rem]';

/** "2 years in a row, since 2025", or that the division has had no fights lately. */
function standing(
  { years, reigns }: DivisionEras,
  latest: number,
  t: Messages['eras']['standing'],
) {
  const last = years.at(-1)?.year;
  const now = reigns.at(-1);
  if (!now || last === undefined) return null;
  if (last < latest) return t.lastYear(last);
  return now.years === 1 ? t.fresh(now.from) : t.streak(now.years, now.from);
}

function Divisions({
  title,
  divisions,
  from,
  to,
}: {
  title: string;
  divisions: readonly DivisionEras[];
  from: number;
  to: number;
}) {
  const t = useT().eras;
  const locale = useLocale();
  if (divisions.length === 0) return null;
  return (
    <section>
      <h2 className="title mb-4">{title}</h2>
      <div className="card">
        <div
          aria-hidden="true"
          className={`hidden gap-x-6 border-b border-line py-2.5 text-sm text-muted lg:grid ${COLUMNS}`}
        >
          <span>{t.columns.division}</span>
          <span>{t.columns.now}</span>
          <span className="flex justify-between tabular-nums">
            <span>{from}</span>
            <span>{to}</span>
          </span>
          <span>{t.columns.longest}</span>
        </div>
        <ul>
          {divisions.map((division) => {
            const { slug, name, reigns, eras } = division;
            const now = reigns.at(-1);
            const longest = eras.reduce<(typeof eras)[number] | null>(
              (best, e) => (best && best.years >= e.years ? best : e),
              null,
            );
            return (
              <li key={slug} className="-mb-px border-b border-line">
                <Link
                  href={paths.era(slug)}
                  className={`group grid grid-cols-2 items-center gap-x-6 gap-y-3 py-3.5 -outline-offset-2 hover:bg-fill ${COLUMNS}`}
                >
                  <span className="headline text-2xl group-hover:underline max-lg:col-span-2">
                    {divisionName(name, locale)}
                  </span>
                  {now && (
                    <span className="flex items-center gap-3">
                      <FighterThumb fighter={now.fighter} />
                      <span className="flex min-w-0 flex-col">
                        <span className="text-sm text-muted lg:hidden">{t.columns.now}</span>
                        <span className="font-bold">{now.fighter.name}</span>
                        <span className="text-sm text-muted">
                          {standing(division, to, t.standing)}
                        </span>
                      </span>
                    </span>
                  )}
                  <EraStrip
                    division={division}
                    from={from}
                    to={to}
                    className="max-lg:order-last max-lg:col-span-2"
                  />
                  <span className="flex flex-col">
                    <span className="text-sm text-muted lg:hidden">{t.columns.longest}</span>
                    {longest ? (
                      <>
                        <span className="font-bold">{longest.fighter.name}</span>
                        <span className="text-sm text-muted">
                          {t.longest(longest.years, longest.from, longest.to)}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-bold">{t.noEra.title}</span>
                        <span className="text-sm text-muted">{t.noEra.text(era.ERA_YEARS)}</span>
                      </>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default async function ErasPage() {
  const eras = await getEras();
  const t = (await getT()).eras;
  const all = eras.flatMap((d) => d.years.map((y) => y.year));
  const from = Math.min(...all);
  const to = Math.max(...all);
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12">
          <p className="kicker text-lime">{t.kicker}</p>
          <h1 className="headline mt-3 text-5xl sm:text-7xl">{t.title}</h1>
          <dl className="mt-8 grid gap-x-8 gap-y-5 border-t-2 border-ink pt-5 sm:grid-cols-3">
            <div>
              <dt className="kicker">{t.legend.no1.term}</dt>
              <dd className="mt-1.5 text-muted">{t.legend.no1.text}</dd>
            </div>
            <div>
              <dt className="kicker flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-7 bg-mark" />
                {t.legend.era.term}
              </dt>
              <dd className="mt-1.5 text-muted">{t.legend.era.text(era.ERA_YEARS)}</dd>
            </div>
            <div>
              <dt className="kicker flex items-center gap-2.5">
                <span aria-hidden="true" className="h-3.5 w-7 bg-edge" />
                {t.legend.none.term}
              </dt>
              <dd className="mt-1.5 text-muted">{t.legend.none.text(era.ERA_YEARS)}</dd>
            </div>
          </dl>
        </div>
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-12 sm:px-6">
        {eras.length === 0 ? (
          <p className="border-t border-line py-8 text-muted">{t.empty}</p>
        ) : (
          <>
            <Divisions
              title={t.men}
              divisions={eras.filter((d) => !rating.isWomens(d.name))}
              from={from}
              to={to}
            />
            <Divisions
              title={t.women}
              divisions={eras.filter((d) => rating.isWomens(d.name))}
              from={from}
              to={to}
            />
            <p className="max-w-3xl text-sm text-muted">{t.note}</p>
          </>
        )}
      </div>
    </>
  );
}
