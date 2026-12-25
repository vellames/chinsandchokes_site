import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { storyAlternates } from '@/lib/alternates';
import { getCategoryPage, getNavigation } from '@/modules/news';
import { aPage, aSummary } from '@/modules/news/testing/article-fixtures';
import { renderServer } from '@/testing/render-server';
import CategoryPage, { generateMetadata, generateStaticParams } from './page';

vi.mock('@/modules/news', () => ({ getCategoryPage: vi.fn(), getNavigation: vi.fn() }));

const FIGHT_IQ = {
  slug: 'fight-iq',
  name: 'Fight IQ',
  description: 'How fights are won, one detail at a time.',
};

const props = (slug: string, searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve(searchParams),
});

describe('/category/[slug]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getNavigation).mockResolvedValue([
      { slug: 'news', name: 'News' },
      { slug: 'fight-iq', name: 'Fight IQ' },
    ]);
    vi.mocked(getCategoryPage).mockResolvedValue({
      category: FIGHT_IQ,
      articles: aPage([aSummary()], { page: 2, pageCount: 3, total: 30 }),
    });
  });

  it('lists the stories of the section on the page asked for', async () => {
    const page = within(await renderServer(<CategoryPage {...props('fight-iq', { page: '2' })} />));

    expect(getCategoryPage).toHaveBeenCalledWith('fight-iq', 2);
    expect(page.getByText('Section')).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Fight IQ');
    expect(page.getByText('How fights are won, one detail at a time.')).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Gane keeps the belt/ })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(page.getByRole('link', { name: /Older/ })).toHaveAttribute(
      'href',
      '/category/fight-iq?page=3',
    );
  });

  it('links to every news section and marks this one', async () => {
    const page = within(await renderServer(<CategoryPage {...props('fight-iq')} />));

    const sections = within(page.getByRole('navigation', { name: 'News sections' }));
    expect(getCategoryPage).toHaveBeenCalledWith('fight-iq', 1);
    expect(sections.getByRole('link', { name: 'Latest' })).toHaveAttribute('href', '/news');
    expect(sections.getByRole('link', { name: 'News' })).toHaveAttribute('href', '/category/news');
    expect(sections.getByRole('link', { name: 'Fight IQ' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('leaves the description out when the section has none', async () => {
    vi.mocked(getCategoryPage).mockResolvedValue({
      category: { ...FIGHT_IQ, description: null },
      articles: aPage([]),
    });

    const page = within(await renderServer(<CategoryPage {...props('fight-iq')} />));

    expect(page.queryByText(FIGHT_IQ.description)).not.toBeInTheDocument();
    expect(page.getByText('Nothing here yet')).toBeInTheDocument();
  });

  it('is not found for a page that is not a number, without asking for it', async () => {
    await expect(
      renderServer(<CategoryPage {...props('fight-iq', { page: 'abc' })} />),
    ).rejects.toMatchObject({ digest: expect.stringContaining('404') });
    expect(getCategoryPage).not.toHaveBeenCalled();
  });

  it('is not found for a section that does not exist', async () => {
    vi.mocked(getCategoryPage).mockResolvedValue(null);

    await expect(renderServer(<CategoryPage {...props('nope')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  describe('generateMetadata', () => {
    it('names the section and points the canonical address at its first page', async () => {
      const metadata = await generateMetadata(props('fight-iq', { page: '2' }));

      expect(getCategoryPage).toHaveBeenCalledWith('fight-iq', 1);
      expect(metadata).toEqual({
        title: 'Fight IQ',
        description: 'How fights are won, one detail at a time.',
        alternates: storyAlternates('/category/fight-iq'),
      });
    });

    it('has no description when the section has none', async () => {
      vi.mocked(getCategoryPage).mockResolvedValue({
        category: { ...FIGHT_IQ, description: null },
        articles: aPage([]),
      });

      const metadata = await generateMetadata(props('fight-iq'));

      expect(metadata.description).toBeUndefined();
    });

    it('is empty for a section that does not exist', async () => {
      vi.mocked(getCategoryPage).mockResolvedValue(null);

      await expect(generateMetadata(props('nope'))).resolves.toEqual({});
    });
  });

  describe('generateStaticParams', () => {
    it('prerenders every section of the navigation', async () => {
      await expect(generateStaticParams()).resolves.toEqual([
        { slug: 'news' },
        { slug: 'fight-iq' },
      ]);
    });

    it('still gives one entry when there is no section yet', async () => {
      vi.mocked(getNavigation).mockResolvedValue([]);

      await expect(generateStaticParams()).resolves.toEqual([{ slug: 'news' }]);
    });
  });
});
