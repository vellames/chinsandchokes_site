import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getGroup, getGroupTables } from '@/modules/fights';
import { aGroupView, aRated } from '@/modules/fights/testing/group-fixtures';
import { renderServer } from '@/testing/render-server';
import CountryPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroup: vi.fn(),
  getGroupTables: vi.fn(),
}));

const props = (slug = 'brazil') => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve({ locale: 'en' }),
});
const standing = (slug: string) => ({ slug, name: slug, place: 1, points: 15, top: [] });

describe('/countries/[slug]', () => {
  beforeEach(() => {
    vi.mocked(getGroup).mockResolvedValue(aGroupView());
  });

  it('shows the country with at most fifty of its best ever', async () => {
    const page = within(await renderServer(<CountryPage {...props()} />));

    expect(getGroup).toHaveBeenCalledWith('country', 'brazil', 50);
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Brazil');
    expect(page.getByRole('link', { name: 'All countries' })).toHaveAttribute('href', '/countries');
  });

  it('is not found for a country we do not have', async () => {
    vi.mocked(getGroup).mockResolvedValue(null);

    await expect(renderServer(<CountryPage {...props('atlantis')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('names two men and one woman in the description, and says there are more', async () => {
    vi.mocked(getGroup).mockResolvedValue(
      aGroupView({
        size: 9,
        men: { ranked: [], best: ['Jo One', 'Jo Two', 'Jo Three'].map((n) => aRated(n)), total: 3 },
        women: { ranked: [], best: [aRated('Lia Lima'), aRated('Mia Melo')], total: 2 },
      }),
    );

    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Brazil: best UFC fighters, today and all time');
    expect(metadata.description).toBe(
      'The UFC fighters of Brazil by our Elo, today and in history, with Jo One, Jo Two, Lia Lima and more.',
    );
    expect(metadata.alternates?.canonical).toBe('/countries/brazil');
  });

  it('names everyone when the country has no one else', async () => {
    vi.mocked(getGroup).mockResolvedValue(
      aGroupView({ size: 1, men: { ranked: [], best: [aRated('Jo One')], total: 1 } }),
    );

    const metadata = await generateMetadata(props());

    expect(metadata.description).toBe(
      'The UFC fighters of Brazil by our Elo, today and in history, with Jo One.',
    );
  });

  it('names nobody when no one has an Elo', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.description).toBe(
      'The UFC fighters of Brazil by our Elo, today and in history.',
    );
  });

  it('has no metadata for a country we do not have', async () => {
    vi.mocked(getGroup).mockResolvedValue(null);

    expect(await generateMetadata(props('atlantis'))).toEqual({});
  });

  it('prerenders the top five of the table', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({
      asOf: '2026-12-12',
      today: ['a', 'b', 'c', 'd', 'e', 'f'].map(standing),
      ever: [],
      all: [],
    });

    expect(await generateStaticParams()).toEqual(
      ['a', 'b', 'c', 'd', 'e'].map((slug) => ({ slug })),
    );
    expect(getGroupTables).toHaveBeenCalledWith('country');
  });

  it('prerenders a placeholder before the first ratings', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({ asOf: null, today: [], ever: [], all: [] });

    expect(await generateStaticParams()).toEqual([{ slug: 'none' }]);
  });
});
