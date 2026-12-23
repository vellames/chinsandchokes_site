import type { ReactNode } from 'react';
import type { ArticleSummary, Page } from '@/modules/news';
import { Kicker } from '../atoms/kicker';
import { ChipLinks } from '../molecules/chip-links';
import { Pagination } from '../molecules/pagination';
import { ArticleGrid } from '../organisms/article-grid';
import { EmptyState } from '../organisms/empty-state';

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
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <header className="mb-10">
        <Kicker>{kicker}</Kicker>
        <h1 className="headline mt-2 text-4xl sm:text-6xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>
        )}
        {sections && (
          <div className="mt-7">
            <ChipLinks label="News sections" links={sections} current={pageHref(1)} />
          </div>
        )}
      </header>
      {articles.items.length > 0 ? (
        <section>
          <h2 className="sr-only">Stories</h2>
          <ArticleGrid articles={articles.items} />
        </section>
      ) : (
        <EmptyState title="Nothing here yet">
          New stories land here as soon as they are published.
        </EmptyState>
      )}
      <Pagination page={articles.page} pageCount={articles.pageCount} href={pageHref} />
    </div>
  );
}
