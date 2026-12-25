import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { EloExample } from '@/components/molecules/elo-example/elo-example';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { rating } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getT, useLocale, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths, site, pageUrl } from '@/lib/site';

// Every number on this page is logged with its source in referee_model/docs/pagina_elo.md. The Elo before and after a
// fight uses only the fights up to that night, so it stays the same until the method changes (today: ranking v5).
// The texts, with their numbers, are in the `elo` messages.
const UPDATED = '2026-12-25';
/** The days the method changed. */
const CHANGED = { outside: '2026-12-25', ceiling: '2026-12-24', finishes: '2026-12-22' };

export async function generateMetadata(): Promise<Metadata> {
  const { title, dek, metaDescription } = (await getT()).elo;
  return {
    title,
    description: metaDescription,
    alternates: await pageAlternates(paths.elo()),
    openGraph: { type: 'article', title, description: dek },
  };
}

const GAPS = [50, 100, 200, 300, 450, 725];

/** Out of 100, the most a result can count. */
const WEIGHTS = [
  { how: 'clearFinish', weight: 100 },
  { how: 'typicalFinish', weight: 76 },
  { how: 'evenFinish', weight: 50 },
  { how: 'comebackFinish', weight: 25 },
  { how: 'wideDecision', weight: 81 },
  { how: 'closeDecision', weight: 27 },
  { how: 'splitDecision', weight: 8 },
  { how: 'draw', weight: 5 },
] as const;

const strong = (words: string) => <strong>{words}</strong>;

const linkTo = (href: string) =>
  function link(words: string) {
    return <Link href={href}>{words}</Link>;
  };

export default function EloPage() {
  const t = useT().elo;
  const locale = useLocale();
  const url = pageUrl(locale, paths.elo());
  return (
    <article className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: t.title,
          description: t.dek,
          dateModified: UPDATED,
          url,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        }}
      />
      <header>
        <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{t.dek}</p>
        <p className="mt-4 text-sm text-muted">{t.updated(formatDay(UPDATED, locale))}</p>
      </header>

      <div className="prose-cc mt-10">
        <h2>{t.short.title}</h2>
        <p>{t.short.what}</p>
        <p>{t.short.start}</p>
        <ul>
          {t.short.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p>{t.short.rest}</p>

        <h2>{t.gap.title}</h2>
        <p>{t.gap.intro}</p>
      </div>

      <table aria-label={t.gap.table} className="card mt-6 w-full text-left text-base">
        <thead>
          <tr className="kicker text-muted">
            <th scope="col" className="px-5 py-3 font-semibold">
              {t.gap.columns.gap}
            </th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">
              {t.gap.columns.chance}
            </th>
          </tr>
        </thead>
        <tbody>
          {GAPS.map((gap) => (
            <tr key={gap} className="border-t border-line">
              <th scope="row" className="px-5 py-3 font-normal">
                {t.gap.points(gap)}
              </th>
              <td className="num px-5 py-3 text-right">
                {t.gap.percent(Math.round(rating.winChance(gap, 0) * 100))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="prose-cc mt-8">
        <p>{t.gap.coinFlip}</p>
        <p>{t.gap.chess}</p>
        <p>{rich(t.gap.favors, { link: linkTo(paths.numbers()) })}</p>

        <h2>{t.surprise.title}</h2>
        <p>{t.surprise.text}</p>
      </div>

      <div className="mt-6 space-y-6">
        <EloExample
          title={t.surprise.serra.title}
          href={paths.fight('ufc-69-shootout', 'matt-serra-vs-georges-st-pierre')}
          date="2007-04-07"
          result={t.surprise.serra.result}
          sides={[
            { name: 'Matt Serra', before: 1703, after: 2018 },
            { name: 'Georges St-Pierre', before: 2231, after: 2012 },
          ]}
        >
          {t.surprise.serra.text}
        </EloExample>
        <EloExample
          title={t.surprise.jones.title}
          href={paths.fight('ufc-247-jones-vs-reyes', 'jon-jones-vs-dominick-reyes')}
          date="2020-02-08"
          result={t.surprise.jones.result}
          sides={[
            { name: 'Jon Jones', before: 2682, after: 2694 },
            { name: 'Dominick Reyes', before: 2195, after: 2185 },
          ]}
        >
          {t.surprise.jones.text}
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>{t.how.title}</h2>
        <p>{t.how.intro}</p>
      </div>

      <dl className="card mt-6 space-y-5 p-5">
        {WEIGHTS.map(({ how, weight }) => (
          <div key={how}>
            <div className="flex items-baseline justify-between gap-6">
              <dt className={weight === 100 ? 'font-semibold' : ''}>{t.how.weights[how]}</dt>
              <dd className="font-bold tabular-nums">{weight}</dd>
            </div>
            <div className="mt-2 h-2 bg-fill" aria-hidden="true">
              <div
                className={`h-full ${weight === 100 ? 'bg-lime' : 'bg-ink'}`}
                style={{ width: `${weight}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <div className="prose-cc mt-8">
        <p>{rich(t.how.decisions, { strong })}</p>
        <p>{rich(t.how.finishes, { strong, link: linkTo(paths.judge()) })}</p>
        <p>{t.how.comeback}</p>
        <p>{t.how.same}</p>
      </div>

      <div className="mt-6 space-y-6">
        <EloExample
          title={t.how.first.title}
          href={paths.fight(
            'ufc-284-makhachev-vs-volkanovski',
            'islam-makhachev-vs-alexander-volkanovski',
          )}
          date="2023-02-11"
          result={t.how.first.result}
          sides={[
            { name: 'Islam Makhachev', before: 2455, after: 2514 },
            { name: 'Alexander Volkanovski', before: 2514, after: 2462 },
          ]}
        >
          {t.how.first.text}
        </EloExample>
        <EloExample
          title={t.how.second.title}
          href={paths.fight(
            'ufc-294-makhachev-vs-volkanovski-2',
            'islam-makhachev-vs-alexander-volkanovski',
          )}
          date="2023-10-21"
          result={t.how.second.result}
          sides={[
            { name: 'Islam Makhachev', before: 2537, after: 2645 },
            { name: 'Alexander Volkanovski', before: 2526, after: 2445 },
          ]}
        >
          {t.how.second.text}
        </EloExample>
        <EloExample
          title={t.how.silva.title}
          href={paths.fight('ufc-117-silva-vs-sonnen', 'anderson-silva-vs-chael-sonnen')}
          date="2010-08-07"
          result={t.how.silva.result}
          sides={[
            { name: 'Anderson Silva', before: 2358, after: 2359 },
            { name: 'Chael Sonnen', before: 2104, after: 2102 },
          ]}
        >
          {t.how.silva.text}
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>{t.clear.title}</h2>
        <p>{t.clear.rule}</p>
        <p>{t.clear.means}</p>
        <p>{t.clear.ends}</p>
        <ul>
          {t.clear.endings.map((ending) => (
            <li key={ending}>{ending}</li>
          ))}
        </ul>
        <p>{t.clear.others}</p>
      </div>

      <div className="mt-6">
        <EloExample
          title={t.clear.yan.title}
          href={paths.fight('ufc-333-volkanovski-vs-evloev', 'petr-yan-vs-merab-dvalishvili')}
          date="2026-10-24"
          result={t.clear.yan.result}
          sides={[
            { name: 'Petr Yan', before: 2408, after: 2443 },
            { name: 'Merab Dvalishvili', before: 2461, after: 2435 },
          ]}
        >
          {t.clear.yan.text}
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>{t.old.title}</h2>
        <p>{t.old.again}</p>
        <p>{t.old.between}</p>
      </div>

      <div className="mt-6">
        <EloExample
          title={t.old.khabib.title}
          result={t.old.khabib.result}
          sides={[{ name: 'Khabib Nurmagomedov', before: 2234, after: 2364 }]}
        >
          {t.old.khabib.text}
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <p>{t.old.thatNight}</p>

        <h2>{t.away.title}</h2>
        <p>{t.away.text}</p>
        <p>{t.away.ceiling}</p>
      </div>

      <div className="prose-cc mt-8">
        <h2>{t.outside.title}</h2>
        <p>{t.outside.text}</p>
        <p>{t.outside.arrive}</p>
      </div>

      <div className="mt-6">
        <EloExample
          title={t.outside.gaethje.title}
          href={paths.fight(
            'ufc-fight-night-johnson-vs-gaethje',
            'michael-johnson-vs-justin-gaethje',
          )}
          date="2017-07-07"
          result={t.outside.gaethje.result}
          sides={[
            { name: 'Justin Gaethje', before: 1964, after: 2106 },
            { name: 'Michael Johnson', before: 1998, after: 1942 },
          ]}
        >
          {t.outside.gaethje.text}
        </EloExample>
      </div>

      <div className="prose-cc mt-8">
        <h2>{t.ranked.title}</h2>
        <p>{t.ranked.intro}</p>
        <ul>
          {t.ranked.needs.map((need) => (
            <li key={need}>{need}</li>
          ))}
        </ul>
        <p>{t.ranked.division}</p>
        <p>{t.ranked.active}</p>
        <p>{t.ranked.only}</p>

        <h2>{t.blind.title}</h2>
        <ul>
          {t.blind.items.map((item) => (
            <li key={item}>{rich(item, { strong })}</li>
          ))}
        </ul>

        <h2>{t.chess.title}</h2>
        <p>
          {rich(t.chess.method, {
            link: (words) => <a href="https://www.remi-coulom.fr/WHR/">{words}</a>,
          })}
        </p>
        <p>{t.chess.tested}</p>

        <h2>{t.changed.title}</h2>
        <ul>
          <li>{rich(t.changed.outside(formatDay(CHANGED.outside, locale)), { strong })}</li>
          <li>{rich(t.changed.ceiling(formatDay(CHANGED.ceiling, locale)), { strong })}</li>
          <li>{rich(t.changed.finishes(formatDay(CHANGED.finishes, locale)), { strong })}</li>
        </ul>

        <h2>{t.see.title}</h2>
        <ul>
          <li>{rich(t.see.rankings, { link: linkTo(paths.rankings()) })}</li>
          <li>{rich(t.see.records, { link: linkTo(paths.records()) })}</li>
          <li>{rich(t.see.compare, { link: linkTo(paths.compare()) })}</li>
        </ul>
        <p>{t.see.fights}</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ShareBar url={url} title={t.title} />
      </div>
    </article>
  );
}
