import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { JsonLd } from '@/components/atoms/json-ld/json-ld';
import { ShareBar } from '@/components/organisms/share-bar/share-bar';
import { rich } from '@/i18n/rich';
import { getT, useLocale, useT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { formatDay } from '@/lib/dates';
import { paths, site, pageUrl } from '@/lib/site';

// Every number on this page is logged with its source in referee_model/docs/pagina_juiz.md. The texts, with their
// numbers, are in the `aiJudge` messages.
const UPDATED = '2026-12-22';

export async function generateMetadata(): Promise<Metadata> {
  const { title, dek, metaDescription } = (await getT()).aiJudge;
  return {
    title,
    description: metaDescription,
    alternates: await pageAlternates(paths.judge()),
    openGraph: { type: 'article', title, description: dek },
  };
}

/** How often each one picked the same round winner as an official judge, in the test. */
const AGREEMENT = [
  { who: 'judge', share: 86.4 },
  { who: 'ai', share: 83.1 },
  { who: 'strikes', share: 72.2 },
] as const;

const EXAMPLE = paths.fight('ufc-333-volkanovski-vs-evloev', 'petr-yan-vs-merab-dvalishvili');
const UNIFIED_RULES =
  'https://www.abcboxing.com/wp-content/uploads/2020/02/unified-rules-mma-2019.pdf';

const strong = (words: string) => <strong>{words}</strong>;

const linkTo = (href: string) =>
  function link(words: string) {
    return <Link href={href}>{words}</Link>;
  };

const credit = (href: string) =>
  function link(words: string) {
    return (
      <a href={href} className="underline underline-offset-2">
        {words}
      </a>
    );
  };

export default function JudgePage() {
  const t = useT().aiJudge;
  const locale = useLocale();
  const url = pageUrl(locale, paths.judge());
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
        <p>{t.intro}</p>

        <h2>{t.looks.title}</h2>
        <p>{t.looks.intro}</p>
        <ul>
          {t.looks.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t.looks.striking}</p>
        <p>{t.looks.blind}</p>

        <h2>{t.trained.title}</h2>
        <p>{t.trained.rounds}</p>
        <p>{t.trained.recent}</p>
        <p>{t.trained.disagreed}</p>

        <h2>{t.agrees.title}</h2>
        <p>{t.agrees.intro}</p>
      </div>

      <dl className="card mt-6 space-y-5 p-5">
        {AGREEMENT.map(({ who, share }) => (
          <div key={who}>
            <div className="flex items-baseline justify-between gap-6">
              <dt className={who === 'ai' ? 'font-semibold' : ''}>{t.agrees.who[who]}</dt>
              <dd className="font-bold tabular-nums">{t.agrees.percent(share)}</dd>
            </div>
            <div className="mt-2 h-2 bg-fill" aria-hidden="true">
              <div
                className={`h-full ${who === 'ai' ? 'bg-ink' : 'bg-edge'}`}
                style={{ width: `${share}%` }}
              />
            </div>
          </div>
        ))}
      </dl>

      <div className="prose-cc mt-8">
        <p>{t.agrees.close}</p>
        <p>{rich(t.agrees.everyFight, { link: linkTo(paths.fights()) })}</p>
        <p>{rich(t.agrees.humans, { link: linkTo(paths.judges()) })}</p>

        <h2>{t.percentage.title}</h2>
        <p>{rich(t.percentage.example, { link: linkTo(EXAMPLE) })}</p>
        <p>{t.percentage.near}</p>

        <h2>{t.blind.title}</h2>
        <ul>
          <li>
            {rich(t.blind.damage, {
              strong,
              link: (words) => <a href={UNIFIED_RULES}>{words}</a>,
            })}
          </li>
          <li>{rich(t.blind.when, { strong })}</li>
          <li>{rich(t.blind.tenEight, { strong })}</li>
          <li>{rich(t.blind.deserved, { strong })}</li>
        </ul>

        <h2>{t.scores.title}</h2>
        <p>{t.scores.text}</p>

        <h2>{t.tryIt.title}</h2>
        <p>{t.tryIt.text}</p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ShareBar url={url} title={t.title} />
      </div>
      <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-muted">
        {rich(t.credits, {
          data: credit('https://github.com/nlbair/ufc-data'),
          license: credit('https://creativecommons.org/licenses/by/4.0/'),
        })}
      </p>
    </article>
  );
}
