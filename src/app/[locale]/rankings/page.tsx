import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Link } from '@/components/atoms/link/link';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { SectionHeading } from '@/components/molecules/section-heading/section-heading';
import { DivisionTop } from '@/components/organisms/division-top/division-top';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';
import { ListPicker } from '@/components/organisms/list-picker/list-picker';
import { RankingList } from '@/components/organisms/ranking-list/ranking-list';
import {
  divisionName,
  getRankings,
  getRankingTrails,
  type RankingTable,
  rating,
} from '@/modules/fights';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).rankings.meta, alternates: await pageAlternates(paths.rankings()) };
}

const POUND_FOR_POUND = 10;
const DIVISION = 5;

function Divisions({
  id,
  title,
  note,
  tables,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  tables: readonly RankingTable[];
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-32">
      <SectionHeading>{title}</SectionHeading>
      {note && <p className="-mt-3 mb-6 max-w-2xl text-sm text-muted">{note}</p>}
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {tables.map((table) => (
          <DivisionTop key={table.slug} table={table} top={DIVISION} />
        ))}
      </div>
    </section>
  );
}

export default async function RankingsPage() {
  const [rankings, trails, t, locale] = await Promise.all([
    getRankings(),
    getRankingTrails(),
    getT().then((messages) => messages.rankings),
    getLocale(),
  ]);
  if (!rankings) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <EmptyState title={t.empty.title}>{t.empty.text}</EmptyState>
      </div>
    );
  }
  const more = [
    { href: paths.leagues(), ...t.more.leagues },
    { href: paths.countries(), ...t.more.countries },
    { href: paths.teams(), ...t.more.teams },
    { href: paths.eras(), ...t.more.eras },
    { href: paths.timeMachine(), ...t.more.timeMachine },
  ];
  const groups = [
    { id: 'men', title: t.divisions.men, women: false },
    { id: 'women', title: t.divisions.women, women: true },
  ]
    .map((group) => ({
      ...group,
      tables: rankings.divisions.filter((table) => rating.isWomens(table.name) === group.women),
    }))
    .filter((group) => group.tables.length > 0);
  const official =
    rankings.officialAsOf &&
    t.divisions.official(DIVISION, formatDay(rankings.officialAsOf, locale));
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="min-w-0">
          <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{t.intro}</p>
        </div>
        <div className="grid justify-items-start gap-1.5">
          <span className="kicker text-muted">{t.through(formatDay(rankings.asOf, locale))}</span>
          <Link href={paths.elo()} className="py-1 link">
            {t.howEloWorks}
          </Link>
        </div>
      </div>
      <div className="mt-8">
        <ChipLinks
          label={t.onThisPage}
          links={[
            { href: '#pound-for-pound', label: t.poundForPound.title },
            ...groups.map(({ id, title }) => ({ href: `#${id}`, label: title })),
            { href: '#more', label: t.more.chip },
          ]}
        />
      </div>
      <section id="pound-for-pound" className="mt-12 scroll-mt-32">
        <SectionHeading>{t.poundForPound.title}</SectionHeading>
        <p className="-mt-3 mb-5 max-w-2xl text-muted">{t.poundForPound.text}</p>
        <ListPicker
          label={t.poundForPound.list}
          initial={rankings.poundForPound[0]?.slug ?? ''}
          lists={rankings.poundForPound.map(({ slug, name, fighters }) => ({
            slug,
            name: rating.isWomens(name) ? t.poundForPound.women : t.poundForPound.men,
            href: paths.ranking(slug),
            more: t.poundForPound.seeAll(fighters.length, divisionName(name, locale)),
            list: (
              <RankingList
                fighters={fighters.slice(0, POUND_FOR_POUND)}
                showDivision
                trails={trails}
              />
            ),
          }))}
        />
      </section>
      {groups.map(({ id, title, tables }, i) => (
        <Divisions key={id} id={id} title={title} tables={tables} note={i === 0 && official} />
      ))}
      <ul
        id="more"
        className="mt-16 grid scroll-mt-32 gap-x-8 border-t-[3px] border-ink sm:grid-cols-2 lg:grid-cols-3"
      >
        {more.map(({ href, title, note }) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="group block py-4 -outline-offset-2 hover:bg-fill">
              <span className="block font-bold group-hover:underline">{title}</span>
              <span className="block text-sm text-muted">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-14 bg-card p-5 sm:p-7">
        <h2 className="title">{t.howEloWorks}</h2>
        <p className="mt-2 max-w-2xl text-muted">{t.elo.text}</p>
        <p className="mt-4">
          <Link href={paths.elo()} className="link">
            {t.elo.link}
          </Link>
        </p>
      </section>
    </div>
  );
}
