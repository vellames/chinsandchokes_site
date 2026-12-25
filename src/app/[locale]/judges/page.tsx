import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { ShareFacts, shareText } from '@/components/molecules/share-facts/share-facts';
import { getJudges } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getLocale, getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await getT()).judges.meta, alternates: await pageAlternates(paths.judges()) };
}

export default async function JudgesPage() {
  const { judges, field, total, fights, rounds, enough } = await getJudges();
  const { judges: t, chrome } = await getT();
  const locale = await getLocale();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {rich(t.intro, {
          link: (words) => (
            <Link href={paths.judge()} className="link">
              {words}
            </Link>
          ),
        })}
      </p>
      <p className="mt-2">
        <Link href={paths.closest()} className="link inline-flex min-h-11 items-center">
          {chrome.footer.links.closest}
        </Link>
      </p>
      {judges.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">{t.empty}</p>
      ) : (
        <>
          <section className="mt-12">
            <h2 className="title">{t.field.title}</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">{t.field.text(rounds, fights, total)}</p>
            <ShareFacts
              label={t.field.title}
              facts={[
                { share: field.peers, text: t.field.facts.peers },
                { share: field.ai, text: t.field.facts.ai },
                { share: field.alone, text: t.field.facts.alone },
              ]}
            />
          </section>
          <section className="mt-14">
            <h2 className="title">{t.table.title}</h2>
            <p className="mt-2 mb-5 max-w-2xl text-muted">{t.table.text(enough)}</p>
            <div className="card">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-line text-sm text-muted">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      {t.table.columns.judge}
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-semibold">
                      {t.table.columns.peers}
                    </th>
                    <th scope="col" className="px-2 py-3 text-right font-semibold">
                      {t.table.columns.ai}
                    </th>
                    <th scope="col" className="py-3 pr-4 pl-2 text-right font-semibold">
                      {t.table.columns.alone}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {judges.map(({ judge, fights: scored, peers, ai, alone, first, last }) => (
                    <tr key={judge.slug} className="border-b border-line last:border-b-0">
                      <th scope="row" className="px-4 py-3 font-normal">
                        <Link
                          href={paths.officialJudge(judge.slug)}
                          className="font-semibold hover:underline"
                        >
                          {judge.name}
                        </Link>
                        <span className="block text-sm text-muted">
                          {t.table.career(scored, first.slice(0, 4), last.slice(0, 4))}
                        </span>
                      </th>
                      <td className="px-2 py-3 text-right num">{shareText(peers, locale)}</td>
                      <td className="px-2 py-3 text-right text-lg tabular-nums">
                        {shareText(ai, locale)}
                      </td>
                      <td className="py-3 pr-4 pl-2 text-right text-lg tabular-nums">
                        {shareText(alone, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {total > judges.length && (
              <p className="mt-4 text-sm text-muted">
                {t.table.more(total - judges.length, enough)}
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
