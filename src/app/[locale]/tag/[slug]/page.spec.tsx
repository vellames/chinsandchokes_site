import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { storyAlternates } from '@/lib/alternates';
import { getTagPage } from '@/modules/news';
import { aPage, aSummary } from '@/modules/news/testing/article-fixtures';
import { renderServer } from '@/testing/render-server';
import TagPage, { generateMetadata, generateStaticParams } from './page';

vi.mock('@/modules/news', () => ({ getTagPage: vi.fn() }));

const props = (slug: string, searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve(searchParams),
});

describe('/tag/[slug]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getTagPage).mockResolvedValue({
      tag: { slug: 'ciryl-gane', name: 'Ciryl Gane' },
      articles: aPage([aSummary()], { page: 2, pageCount: 3, total: 30 }),
    });
  });

  it('lists the stories of the topic on the page asked for', async () => {
    const page = within(await renderServer(<TagPage {...props('ciryl-gane', { page: '2' })} />));

    expect(getTagPage).toHaveBeenCalledWith('ciryl-gane', 2);
    expect(page.getByText('Topic')).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Ciryl Gane');
    expect(page.getByRole('link', { name: /Gane keeps the belt/ })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(page.getByRole('link', { name: /Older/ })).toHaveAttribute(
      'href',
      '/tag/ciryl-gane?page=3',
    );
    expect(page.queryByRole('navigation', { name: 'News sections' })).not.toBeInTheDocument();
  });

  it('opens on the first page', async () => {
    await renderServer(<TagPage {...props('ciryl-gane')} />);

    expect(getTagPage).toHaveBeenCalledWith('ciryl-gane', 1);
  });

  it('is not found for a page that is not a number, without asking for it', async () => {
    await expect(
      renderServer(<TagPage {...props('ciryl-gane', { page: '0' })} />),
    ).rejects.toMatchObject({ digest: expect.stringContaining('404') });
    expect(getTagPage).not.toHaveBeenCalled();
  });

  it('is not found for a topic that does not exist', async () => {
    vi.mocked(getTagPage).mockResolvedValue(null);

    await expect(renderServer(<TagPage {...props('nope')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  describe('generateMetadata', () => {
    it('names the topic and points the canonical address at its first page', async () => {
      const metadata = await generateMetadata(props('ciryl-gane', { page: '2' }));

      expect(getTagPage).toHaveBeenCalledWith('ciryl-gane', 1);
      expect(metadata).toEqual({
        title: 'Ciryl Gane',
        alternates: storyAlternates('/tag/ciryl-gane'),
      });
    });

    it('is empty for a topic that does not exist', async () => {
      vi.mocked(getTagPage).mockResolvedValue(null);

      await expect(generateMetadata(props('nope'))).resolves.toEqual({});
    });
  });

  it('prerenders one topic, the rest on the first visit', () => {
    expect(generateStaticParams()).toEqual([{ slug: 'ufc' }]);
  });
});
