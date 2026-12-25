import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRankings, rating } from '@/modules/fights';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import { structuredData } from '@/testing/structured-data';
import RankingPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRankings: vi.fn(),
}));

const LIGHTWEIGHTS = ['Ana Alves', 'Bia Braga', 'Cia Costa', 'Dani Dias'].map((name, i) =>
  aRanked(name, { divisionRank: i + 1, poundForPoundRank: i + 1 }),
);
const CHAMPION = aRanked('Lia Lima', {
  division: "Women's Strawweight",
  official: [{ division: "Women's Strawweight", rank: 0, asOf: '2026-12-08' }],
});

const props = (list: string) => ({
  params: Promise.resolve({ locale: 'en', list }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

describe('/rankings/[list]', () => {
  beforeEach(() => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, CHAMPION], '2026-12-12'),
    );
  });

  it('says where the page is, for search engines', async () => {
    const page = await renderServer(<RankingPage {...props('lightweight')} />);

    expect(structuredData(page, 'BreadcrumbList')).toMatchObject({
      itemListElement: [{ name: 'Chins & Chokes' }, { name: 'Rankings' }, { name: 'Lightweight' }],
    });
  });

  it('shows the whole division and marks it among the lists', async () => {
    const page = within(await renderServer(<RankingPage {...props('lightweight')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Lightweight');
    expect(
      page.getByText(/4 fighters, ordered by our Elo\. Fights through Dec 12, 2026\./),
    ).toBeInTheDocument();
    expect(page.getAllByRole('listitem').filter((item) => item.closest('ol'))).toHaveLength(4);
    expect(page.queryByText('No. 1 at Lightweight')).not.toBeInTheDocument();
    const lists = within(page.getByRole('navigation', { name: 'Rankings' }));
    expect(lists.getByRole('link', { name: 'Lightweight' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(lists.getByRole('link', { name: "Women's Strawweight" })).toHaveAttribute(
      'href',
      '/rankings/womens-strawweight',
    );
    expect(page.getByRole('link', { name: 'All rankings' })).toHaveAttribute('href', '/rankings');
    expect(page.getByRole('link', { name: 'How it works' })).toHaveAttribute('href', '/elo');
    expect(page.getByText(/the one the UFC published on Dec 8, 2026/)).toBeInTheDocument();
  });

  it('names the division of each fighter on a pound for pound list', async () => {
    const page = within(await renderServer(<RankingPage {...props('womens-pound-for-pound')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent("Women's pound for pound");
    expect(page.getByText("No. 1 at Women's Strawweight")).toBeInTheDocument();
  });

  it("leaves out the note on the UFC's ranking when we do not have it", async () => {
    vi.mocked(getRankings).mockResolvedValue(rating.toRankings(LIGHTWEIGHTS, '2026-12-12'));

    const page = within(await renderServer(<RankingPage {...props('lightweight')} />));

    expect(page.queryByText(/the UFC published on/)).not.toBeInTheDocument();
  });

  it('is not found for a list we do not have', async () => {
    await expect(renderServer(<RankingPage {...props('catchweight')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('is not found before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    await expect(renderServer(<RankingPage {...props('lightweight')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('names the top three and counts the rest in the description', async () => {
    const metadata = await generateMetadata(props('lightweight'));

    expect(metadata.title).toBe('UFC Lightweight rankings by Elo');
    expect(metadata.description).toBe(
      'Our own ranking, from results only: Ana Alves, Bia Braga, Cia Costa and 1 more.',
    );
    expect(metadata.alternates?.canonical).toBe('/rankings/lightweight');
  });

  it('describes a list shorter than three without counting below zero', async () => {
    const metadata = await generateMetadata(props('womens-strawweight'));

    expect(metadata.description).toBe('Our own ranking, from results only: Lia Lima and 0 more.');
  });

  it('has no metadata for a list we do not have', async () => {
    expect(await generateMetadata(props('catchweight'))).toEqual({});
  });

  it('prerenders every list', async () => {
    expect(await generateStaticParams()).toEqual([
      { list: 'pound-for-pound' },
      { list: 'womens-pound-for-pound' },
      { list: 'lightweight' },
      { list: 'womens-strawweight' },
    ]);
  });

  it('prerenders a placeholder before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    expect(await generateStaticParams()).toEqual([{ list: 'none' }]);
  });
});
