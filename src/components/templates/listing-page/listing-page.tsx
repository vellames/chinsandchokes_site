import type { ReactNode } from 'react';
import type { Page } from '@/application/pagination';
import type { ArticleSummary } from '@/modules/news';
import { useT } from '@/i18n/server';
import { Kicker } from '@/components/atoms/kicker/kicker';
import { ChipLinks } from '@/components/molecules/chip-links/chip-links';
import { Pagination } from '@/components/molecules/pagination/pagination';
import { ArticleGrid } from '@/components/organisms/article-grid/article-grid';
import { EmptyState } from '@/components/organisms/empty-state/empty-state';

/** Category, tag and "latest" pages share one layout: title block → grid → pagination. */
export function ListingPage({
  kicker,
  title,
  description,
  articles,
  pageHref,
  sections,
}: {
  kicker: string;
  title: string;
  description?: ReactNode;
  articles: Page<ArticleSummary>;
  pageHref: (page: number) => string;
  /** Links to every news section, on the pages that are one of them. */
  sections?: readonly { href: string; label: string }[];
}) {
  const t = useT().parts.listingPage;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <header className="mb-10">
        <Kicker>{kicker}</Kicker>
        <h1 className="headline mt-2 text-5xl sm:text-7xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        )}
        {sections && (
          <div className="mt-7">
            <ChipLinks label={t.sections} links={sections} current={pageHref(1)} />
          </div>
        )}
      </header>
      {articles.items.length > 0 ? (
        <section>
          <h2 className="sr-only">{t.stories}</h2>
          <ArticleGrid articles={articles.items} />
        </section>
      ) : (
        <EmptyState title={t.empty.title}>{t.empty.text}</EmptyState>
      )}
      <Pagination page={articles.page} pageCount={articles.pageCount} href={pageHref} />
    </div>
  );
}
