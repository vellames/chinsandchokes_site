import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aPage, aSummary } from '@/modules/news/testing/article-fixtures';
import { ListingPage } from './listing-page';

const pageHref = (page: number) => (page > 1 ? `/category/news?page=${page}` : '/category/news');
const stories = aPage([
  aSummary(),
  aSummary({
    id: '22222222-2222-4222-8222-222222222222',
    slug: 'yan-is-back',
    title: 'Yan is back',
  }),
]);

describe('ListingPage', () => {
  it('shows the title block and every story of the page', () => {
    render(<ListingPage kicker="Section" title="News" articles={stories} pageHref={pageHref} />);

    expect(screen.getByRole('heading', { level: 1, name: 'News' })).toBeInTheDocument();
    expect(screen.getByText('Section')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Stories' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Gane keeps the belt' })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(screen.getByRole('link', { name: 'Yan is back' })).toHaveAttribute(
      'href',
      '/news/yan-is-back',
    );
    expect(screen.queryByText('Nothing here yet')).not.toBeInTheDocument();
  });

  it('shows the description only when there is one', () => {
    const { rerender } = render(
      <ListingPage
        kicker="Section"
        title="News"
        description="Results and what they mean."
        articles={stories}
        pageHref={pageHref}
      />,
    );
    expect(screen.getByText('Results and what they mean.')).toBeInTheDocument();

    rerender(<ListingPage kicker="Section" title="News" articles={stories} pageHref={pageHref} />);
    expect(screen.queryByText('Results and what they mean.')).not.toBeInTheDocument();
  });

  it('links to the other sections and marks the open one, whatever the page number', () => {
    render(
      <ListingPage
        kicker="Section"
        title="News"
        articles={aPage([aSummary()], { page: 2, pageCount: 3 })}
        pageHref={pageHref}
        sections={[
          { href: '/news', label: 'Latest' },
          { href: '/category/news', label: 'News' },
        ]}
      />,
    );

    const sections = within(screen.getByRole('navigation', { name: 'News sections' }));
    expect(sections.getByRole('link', { name: 'News' })).toHaveAttribute('aria-current', 'page');
    expect(sections.getByRole('link', { name: 'Latest' })).not.toHaveAttribute('aria-current');
  });

  it('has no section links on a page that is not a section', () => {
    render(<ListingPage kicker="Tag" title="Gane" articles={stories} pageHref={pageHref} />);

    expect(screen.queryByRole('navigation', { name: 'News sections' })).not.toBeInTheDocument();
  });

  it('says so when there is no story yet', () => {
    render(<ListingPage kicker="Section" title="News" articles={aPage([])} pageHref={pageHref} />);

    expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
    expect(
      screen.getByText('New stories land here as soon as they are published.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Stories' })).not.toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('links to the pages around the current one', () => {
    render(
      <ListingPage
        kicker="Section"
        title="News"
        articles={aPage([aSummary()], { page: 2, pageCount: 3 })}
        pageHref={pageHref}
      />,
    );

    const pages = within(screen.getByRole('navigation', { name: 'Pagination' }));
    expect(pages.getByRole('link', { name: /Newer/ })).toHaveAttribute('href', '/category/news');
    expect(pages.getByRole('link', { name: /Older/ })).toHaveAttribute(
      'href',
      '/category/news?page=3',
    );
  });
});
