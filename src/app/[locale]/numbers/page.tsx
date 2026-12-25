import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { shareText } from '@/components/molecules/share-facts/share-facts';
import { EndingBars } from '@/components/organisms/ending-bars/ending-bars';
import { getNumbers } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).numbers.meta, alternates: await pageAlternates(paths.numbers()) };
}

export default async function NumbersPage() {
  const { fights, since, years, divisions, elo } = await getNumbers();
  const t = (await getT()).numbers;
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{t.intro(fights, since)}</p>
      {years.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">{t.empty}</p>
      ) : (
        <>
          {elo.bands.length > 0 && (
            <section className="mt-12">
              <h2 className="title">{t.elo.title}</h2>
              <p className="mt-2 max-w-2xl text-muted">{t.elo.text}</p>
              <p className="mt-4 mb-5 font-semibold">
                {t.elo.favored(shareText(elo.favorites, locale), elo.favorites.total)}
              </p>
              <div className="card">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-line text-sm text-muted">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {t.elo.columns.chance}
                      </th>
                      <th scope="col" className="px-2 py-3 text-right font-semibold">
                        {t.elo.columns.fights}
                      </th>
                      <th scope="col" className="px-2 py-3 text-right font-semibold">
                        {t.elo.columns.said}
                      </th>
                      <th scope="col" className="py-3 pr-4 pl-2 text-right font-semibold">
                        {t.elo.columns.won}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {elo.bands.map(({ from, to, fights: tested, said, won }) => (
                      <tr key={from} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-4 py-3 font-semibold">
                          {t.elo.band(from, to)}
                        </th>
                        <td className="px-2 py-3 text-right text-muted tabular-nums">
                          {t.count(tested)}
                        </td>
                        <td className="px-2 py-3 text-right tabular-nums">{t.percent(said)}</td>
                        <td className="py-3 pr-4 pl-2 text-right num">{t.percent(won / tested)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 max-w-2xl text-sm text-muted">
                {rich(t.elo.note(elo.nights), {
                  link: (words) => (
                    <Link href={paths.elo()} className="link">
                      {words}
                    </Link>
                  ),
                })}
              </p>
            </section>
          )}
          <section className="mt-14">
            <h2 className="title">{t.divisions.title}</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">{t.divisions.text}</p>
            <EndingBars name={t.divisions.name} rows={divisions} />
          </section>
          <section className="mt-14">
            <h2 className="title">{t.years.title}</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">{t.years.text}</p>
            <EndingBars name={t.years.name} rows={years.toReversed()} />
          </section>
        </>
      )}
    </div>
  );
}
