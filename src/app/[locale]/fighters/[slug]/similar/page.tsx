import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Link } from '@/components/atoms/link/link';
import { FighterPhoto } from '@/components/atoms/fighter-photo/fighter-photo';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { PhotoCredits } from '@/components/molecules/photo-credits/photo-credits';
import { HabitLines, habitNumber } from '@/components/organisms/habit-lines/habit-lines';
import { SimilarSkeleton } from '@/components/templates/poster-skeleton/poster-skeleton';
import { formatNumber } from '@/core/format';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';
import { getFightsHub, getSimilarFighters, type SimilarFighters, STAR_ELO } from '@/modules/fights';

type Props = PageProps<'/[locale]/fighters/[slug]/similar'>;

const SHOWN = 5;

export async function generateStaticParams() {
  // One is enough to prerender the shell; every other page renders on its first visit.
  const { latest } = await getFightsHub();
  return [{ slug: latest?.fights[0]?.fighters.a.slug ?? 'none' }];
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { slug } = await params;
  const found = await getSimilarFighters(slug, false, SHOWN);
  if (!found) return {};
  const t = (await getT()).similar.meta;
  return {
    title: t.title(found.fighter.name),
    description: t.description(found.fighter.name, found.hero.fighter.name),
    alternates: await pageAlternates(paths.similar(slug)),
  };
}

async function View({ params, searchParams }: Props) {
  const [{ slug }, { list }] = await Promise.all([params, searchParams]);
  const everyone = list === 'everyone';
  const found = await getSimilarFighters(slug, everyone, SHOWN);
  if (!found) notFound();
  const [{ similar: t }, locale] = [await getT(), await getLocale()];
  const { fighter, hero, about } = found;
  /** Cut, not rounded: nobody is closer than 100% of the others. */
  const closer = (share: number) =>
    t.percent(
      formatNumber(Math.floor(1000 * share) / 10, locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
    );
  const [stars, all] = [paths.similar(slug), paths.similar(slug, true)];
  return (
    <>
      <header data-theme="dark" className="band">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 text-center sm:px-6 sm:pt-12 sm:pb-14">
          <p className="kicker text-lime">
            <Link href={paths.fighter(slug)}>{t.kicker(fighter.name)}</Link>
          </p>
          <h1 className="headline mx-auto mt-3 max-w-4xl text-balance text-5xl sm:text-7xl">
            {(hero.star ? t.title.star : t.title.anyone)(hero.fighter.name)}
          </h1>
          <div className="relative mx-auto mt-8 flex max-w-3xl justify-center gap-3 sm:gap-24">
            {[fighter, hero.fighter].map((one) => (
              <Link
                key={one.slug}
                href={paths.fighter(one.slug)}
                className="min-w-0 max-w-xs flex-1"
              >
                <FighterPhoto fighter={one} sizes="(min-width: 640px) 330px, 50vw" eager />
              </Link>
            ))}
            <p className="slab absolute top-1/2 left-1/2 -translate-1/2 bg-lime px-4 py-3 text-charcoal max-sm:top-auto max-sm:-bottom-6 max-sm:translate-y-0">
              <span className="slab-in block">
                <span className="block text-sm font-semibold whitespace-nowrap">
                  {t.closerThan}
                </span>{' '}
                <span className="num block text-4xl">{closer(hero.closerThan)}</span>
              </span>
            </p>
          </div>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted max-sm:mt-12">
            {(found.women ? t.women : t.men)(
              hero.fighter.shortName,
              fighter.shortName,
              closer(hero.closerThan),
            )}{' '}
            {t.notQuality}
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <h2 className="title">{t.habits.title}</h2>
        <HabitLines lines={found.lines} a={fighter} b={hero.fighter} />
      </section>
      <section className="mx-auto flex max-w-6xl flex-wrap gap-x-14 gap-y-12 px-4 pt-14 sm:px-6">
        <div className="min-w-0 flex-[1_1_26rem]">
          <h2 className="title mb-4">{everyone ? t.list.everyone : t.list.stars}</h2>
          <ChipLinks
            label={t.list.label}
            links={[
              { href: stars, label: t.list.elo(STAR_ELO) },
              { href: all, label: t.list.all },
            ]}
            current={everyone ? all : stars}
          />
          {found.list.length > 0 ? (
            <ol className="card mt-5">
              {found.list.map(({ fighter: other, gap, closerThan }) => (
                <li key={other.slug} className="-mb-px border-b border-line">
                  <Link
                    href={paths.fighter(other.slug)}
                    className="group flex items-center gap-4 py-3 -outline-offset-2 hover:bg-fill sm:px-1"
                  >
                    <FighterThumb fighter={other} />
                    <span className="min-w-0 grow">
                      <span className="block font-semibold group-hover:underline">
                        {other.name}
                      </span>{' '}
                      <span className="block text-sm text-muted">
                        {(gap.more ? t.more : t.less)[gap.habit]}
                      </span>
                    </span>{' '}
                    <span className="num text-2xl">{closer(closerThan)}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-5 text-muted">{t.list.none}</p>
          )}
        </div>
        {about && <About fighter={fighter} about={about} closer={closer} />}
      </section>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <p className="mb-4 max-w-3xl text-sm text-muted">{t.note}</p>
        <PhotoCredits fighters={[fighter, hero.fighter]} />
      </div>
    </>
  );
}

/** The one a fan would ask about, with the two numbers of each of the widest differences. */
async function About({
  fighter,
  about,
  closer,
}: {
  fighter: SimilarFighters['fighter'];
  about: NonNullable<SimilarFighters['about']>;
  closer: (share: number) => string;
}) {
  const [{ similar: t }, locale] = [await getT(), await getLocale()];
  const other = about.fighter;
  return (
    <div className="min-w-0 flex-[1_1_26rem]">
      <h2 className="title mb-4">{t.about.title(other.shortName)}</h2>
      <div className="flex gap-5">
        <Link href={paths.fighter(other.slug)} className="w-32 shrink-0 sm:w-36">
          <FighterPhoto fighter={other} sizes="144px" />
        </Link>
        <p>{t.about.text(other.shortName, closer(about.closerThan))}</p>
      </div>
      <div className="card mt-5">
        <table className="w-full">
          <tbody>
            {about.gaps.map(({ habit, a, b }) => (
              <tr key={habit} className="border-b border-line last:border-0">
                <th scope="row" className="py-3 text-left font-semibold">
                  {t.habit[habit]}
                </th>
                <td
                  aria-hidden="true"
                  className="py-3 pl-3 text-right text-sm leading-7 text-muted"
                >
                  {fighter.shortName}
                  <br />
                  {other.shortName}
                </td>
                <td className="num py-3 pl-3 text-right text-[1.375rem] leading-7">
                  {habitNumber(habit, a.value, t.percent, locale)}
                  <br />
                  {habitNumber(habit, b.value, t.percent, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function SimilarPage(props: Props) {
  return (
    <Suspense fallback={<SimilarSkeleton />}>
      <View {...props} />
    </Suspense>
  );
}
