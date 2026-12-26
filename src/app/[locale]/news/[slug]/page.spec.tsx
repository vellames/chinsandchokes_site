import { within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { storyAlternates } from '@/lib/alternates';
import type * as fightsModule from '@/modules/fights';
import { getFightersNamed } from '@/modules/fights';
import { aFighter, aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { type Article, getArticle, getFeed } from '@/modules/news';
import { anArticle, aSummary } from '@/modules/news/testing/article-fixtures';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import ArticlePage, { generateMetadata, generateStaticParams } from './page';

vi.mock('@/modules/fights', async (importOriginal) => ({
  ...(await importOriginal<typeof fightsModule>()),
  getFightersNamed: vi.fn(),
}));
vi.mock('@/modules/news', () => ({ getArticle: vi.fn(), getFeed: vi.fn() }));

const SITE = 'https://www.chinsandchokes.com';
const ADDRESS = `${SITE}/news/gane-keeps-belt`;
const COVER = { url: 'https://example.com/gane.jpg', alt: 'Gane with the belt', credit: null };
const AUTHOR = { slug: 'alex-doe', name: 'Alex Doe', bio: null, avatarUrl: null };

const props = (slug = 'gane-keeps-belt') => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

const NEXT = aSummary({ id: 'next', slug: 'next-up', title: 'Next up', dek: 'Another story.' });

const show = (extra: Partial<Article> = {}, related = [NEXT]) => {
  vi.mocked(getArticle).mockResolvedValue({ article: anArticle(extra), related });
};

const structuredData = (container: HTMLElement): unknown =>
  JSON.parse(container.querySelector('script[type="application/ld+json"]')?.textContent ?? '');

describe('/news/[slug]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
    vi.mocked(getFightersNamed).mockResolvedValue([]);
    show();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('shows the story: section, headline, dek, when it went out and the text', async () => {
    show({ body: 'Gane won **two** of the three cards.' }, []);

    const page = within(await renderServer(<ArticlePage {...props()} />));

    expect(getArticle).toHaveBeenCalledWith('gane-keeps-belt');
    expect(page.getByRole('link', { name: 'News' })).toHaveAttribute('href', '/category/news');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Gane keeps the belt');
    expect(page.getByText('A split decision in Paris.')).toBeInTheDocument();
    expect(page.getByText('Dec 1, 2026')).toBeInTheDocument();
    expect(page.getByText('2 min read')).toBeInTheDocument();
    expect(page.getByText('two', { selector: 'strong' })).toBeInTheDocument();
  });

  it('is not found for a story that does not exist or is not out yet', async () => {
    vi.mocked(getArticle).mockResolvedValue(null);

    await expect(renderServer(<ArticlePage {...props('nope')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(getFightersNamed).not.toHaveBeenCalled();
  });

  it('is shared at the address of the language the reader is in', async () => {
    testLocale.set('pt');

    const container = await renderServer(<ArticlePage {...props()} />);

    const shared = [...container.querySelectorAll('a[href^="https://wa.me/"]')];
    expect(shared).toHaveLength(2);
    for (const link of shared) {
      expect(decodeURIComponent(link.getAttribute('href') ?? '')).toContain(
        `${SITE}/pt/news/gane-keeps-belt`,
      );
    }
    expect(structuredData(container)).toMatchObject({ mainEntityOfPage: ADDRESS });
  });

  it('asks the reader to send it to the friend they argued with, on WhatsApp', async () => {
    const page = within(await renderServer(<ArticlePage {...props()} />));

    expect(page.getByText('Know someone who argued about this?')).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'Send it to them →' })).toHaveAttribute(
      'href',
      `https://wa.me/?text=${encodeURIComponent(`Gane keeps the belt ${ADDRESS}`)}`,
    );
  });

  describe('cover and video', () => {
    it('shows the cover with its credit', async () => {
      show({ cover: { ...COVER, credit: 'Photo: Jane Doe / CC BY 4.0' } });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByRole('img', { name: 'Gane with the belt' })).toHaveAttribute(
        'src',
        COVER.url,
      );
      expect(page.getByText('Photo: Jane Doe / CC BY 4.0')).toBeInTheDocument();
    });

    it('shows a cover without a credit with no caption', async () => {
      show({ cover: COVER });

      const container = await renderServer(<ArticlePage {...props()} />);

      expect(within(container).getByRole('img', { name: 'Gane with the belt' })).toBeVisible();
      expect(container.querySelector('figcaption')).not.toBeInTheDocument();
    });

    it('plays the video in place of the cover', async () => {
      show({ cover: COVER, video: { youtubeId: 'dQw4w9WgXcQ', orientation: 'portrait' } });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByTitle('Gane keeps the belt')).toHaveAttribute(
        'src',
        expect.stringContaining('youtube-nocookie.com/embed/dQw4w9WgXcQ'),
      );
      expect(page.queryByRole('img', { name: 'Gane with the belt' })).not.toBeInTheDocument();
    });

    it('goes straight to the text when the story has neither', async () => {
      const container = await renderServer(<ArticlePage {...props()} />);

      expect(container.querySelector('figure, iframe')).not.toBeInTheDocument();
    });
  });

  describe('fighters, sources and topics', () => {
    it('looks for fighters named in the headline, the dek or the text, six at most', async () => {
      show({ body: 'Body text.' });
      vi.mocked(getFightersNamed).mockResolvedValue([
        { ...aFighter('Ciryl Gane'), ranked: aRanked('Ciryl Gane', { division: 'Heavyweight' }) },
      ]);

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(getFightersNamed).toHaveBeenCalledWith(
        'Gane keeps the belt\nA split decision in Paris.\nBody text.',
        6,
      );
      expect(page.getByRole('heading', { name: 'The fighter in this story' })).toBeInTheDocument();
      expect(page.getByRole('link', { name: /Ciryl Gane.*No\. 1 at Heavyweight/ })).toHaveAttribute(
        'href',
        '/fighters/ciryl-gane',
      );
    });

    it('shows how we know, with a link when the source is online', async () => {
      show({
        sources: [
          { label: 'UFC Stats', url: 'https://ufcstats.com' },
          { label: 'ESPN broadcast', url: null },
        ],
      });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByText('How we know')).toBeInTheDocument();
      expect(page.getByRole('link', { name: 'UFC Stats' })).toHaveAttribute(
        'href',
        'https://ufcstats.com',
      );
      expect(page.getByText('ESPN broadcast')).toBeInTheDocument();
    });

    it('links each topic to its list', async () => {
      show({ tags: [{ slug: 'ciryl-gane', name: 'Ciryl Gane' }] });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      const topics = within(page.getByRole('list', { name: 'Topics' }));
      expect(topics.getByRole('link', { name: 'Ciryl Gane' })).toHaveAttribute(
        'href',
        '/tag/ciryl-gane',
      );
    });

    it('has no fighters, sources or topics block when the story has none', async () => {
      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.queryByText(/in this story/)).not.toBeInTheDocument();
      expect(page.queryByText('How we know')).not.toBeInTheDocument();
      expect(page.queryByRole('list', { name: 'Topics' })).not.toBeInTheDocument();
    });
  });

  describe('update note', () => {
    it('says when the story was updated more than an hour after it went out', async () => {
      show({ updatedAt: new Date('2026-12-01T12:30:00Z') });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByText('Updated Dec 1, 2026, 7:30 AM EST')).toBeInTheDocument();
    });

    it('says nothing about an edit within the first hour', async () => {
      show({ updatedAt: new Date('2026-12-01T11:00:00Z') });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.queryByText(/^Updated/)).not.toBeInTheDocument();
    });
  });

  describe('author', () => {
    it('signs the story and tells who the author is', async () => {
      show({ author: { ...AUTHOR, bio: 'Covers the heavyweights.' } });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getAllByText('Alex Doe')).toHaveLength(2);
      expect(page.getByText('About the author')).toBeInTheDocument();
      expect(page.getByText('Covers the heavyweights.')).toBeInTheDocument();
    });

    it('only signs it when the author has no bio', async () => {
      show({ author: AUTHOR });

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByText('Alex Doe')).toBeInTheDocument();
      expect(page.queryByText('About the author')).not.toBeInTheDocument();
    });
  });

  describe('read next', () => {
    it('offers other stories', async () => {
      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.getByRole('heading', { name: 'Read next' })).toBeInTheDocument();
      expect(page.getByRole('link', { name: /Next up/ })).toHaveAttribute('href', '/news/next-up');
    });

    it('is left out when there is no other story', async () => {
      show({}, []);

      const page = within(await renderServer(<ArticlePage {...props()} />));

      expect(page.queryByRole('heading', { name: 'Read next' })).not.toBeInTheDocument();
    });
  });

  describe('structured data', () => {
    it('describes a news article published by the site', async () => {
      const data = structuredData(await renderServer(<ArticlePage {...props()} />));

      expect(data).toEqual({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: 'Gane keeps the belt',
        description: 'A split decision in Paris.',
        mainEntityOfPage: ADDRESS,
        datePublished: '2026-12-01T10:00:00.000Z',
        dateModified: '2026-12-01T10:00:00.000Z',
        articleSection: 'News',
        author: { '@type': 'Organization', name: 'Chins & Chokes' },
        publisher: {
          '@type': 'Organization',
          name: 'Chins & Chokes',
          logo: { '@type': 'ImageObject', url: `${SITE}/brand/mark.png` },
        },
      });
    });

    it('adds the author, the topics, the cover and the video when the story has them', async () => {
      show({
        author: AUTHOR,
        tags: [
          { slug: 'ciryl-gane', name: 'Ciryl Gane' },
          { slug: 'ufc-paris', name: 'UFC Paris' },
        ],
        cover: COVER,
        video: { youtubeId: 'dQw4w9WgXcQ', orientation: 'landscape' },
      });

      const data = structuredData(await renderServer(<ArticlePage {...props()} />));

      expect(data).toMatchObject({
        author: { '@type': 'Person', name: 'Alex Doe' },
        keywords: 'Ciryl Gane, UFC Paris',
        image: [COVER.url],
        video: {
          '@type': 'VideoObject',
          name: 'Gane keeps the belt',
          thumbnailUrl: COVER.url,
          uploadDate: '2026-12-01T10:00:00.000Z',
          embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
        },
      });
    });

    it("uses YouTube's own thumbnail for a video without a cover", async () => {
      show({ video: { youtubeId: 'dQw4w9WgXcQ', orientation: 'landscape' } });

      const data = structuredData(await renderServer(<ArticlePage {...props()} />));

      expect(data).toMatchObject({
        video: { thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
      });
    });
  });

  describe('generateMetadata', () => {
    it('describes the story with its headline and dek', async () => {
      const metadata = await generateMetadata(props());

      expect(metadata).toEqual({
        title: 'Gane keeps the belt',
        description: 'A split decision in Paris.',
        alternates: storyAlternates('/news/gane-keeps-belt'),
        authors: undefined,
        openGraph: {
          type: 'article',
          title: 'Gane keeps the belt',
          description: 'A split decision in Paris.',
          publishedTime: '2026-12-01T10:00:00.000Z',
          modifiedTime: '2026-12-01T10:00:00.000Z',
          section: 'News',
          tags: [],
          images: undefined,
        },
      });
    });

    it('prefers the title and description written for search, and adds author, topics and cover', async () => {
      show({
        seoTitle: 'Gane retains in Paris',
        seoDescription: 'Two of three judges had Gane.',
        author: AUTHOR,
        tags: [{ slug: 'ciryl-gane', name: 'Ciryl Gane' }],
        cover: COVER,
      });

      const metadata = await generateMetadata(props());

      expect(metadata).toMatchObject({
        title: 'Gane retains in Paris',
        description: 'Two of three judges had Gane.',
        authors: [{ name: 'Alex Doe' }],
        openGraph: {
          title: 'Gane retains in Paris',
          description: 'Two of three judges had Gane.',
          tags: ['Ciryl Gane'],
          images: [{ url: COVER.url, alt: COVER.alt }],
        },
      });
    });

    it('is empty for a story that does not exist', async () => {
      vi.mocked(getArticle).mockResolvedValue(null);

      await expect(generateMetadata(props('nope'))).resolves.toEqual({});
    });
  });

  describe('generateStaticParams', () => {
    it('prerenders the newest stories', async () => {
      vi.mocked(getFeed).mockResolvedValue([aSummary(), aSummary({ slug: 'second-story' })]);

      await expect(generateStaticParams()).resolves.toEqual([
        { slug: 'gane-keeps-belt' },
        { slug: 'second-story' },
      ]);
    });

    it('still gives one entry when there is no story yet', async () => {
      vi.mocked(getFeed).mockResolvedValue([]);

      await expect(generateStaticParams()).resolves.toEqual([{ slug: 'welcome' }]);
    });
  });
});
