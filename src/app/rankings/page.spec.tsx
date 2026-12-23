import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRankings, getRankingTrails, rating } from '@/modules/fights';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import RankingsPage, { metadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRankings: vi.fn(),
  getRankingTrails: vi.fn(),
}));

/** Twelve lightweights and one strawweight, who is the only one in the UFC's own ranking. */
const LIGHTWEIGHTS = [...'ABCDEFGHIJKL'].map((letter, i) =>
  aRanked(`Lightweight ${letter}`, { divisionRank: i + 1, poundForPoundRank: i + 1 }),
);
const STRAWWEIGHT = aRanked('Lia Lima', {
  division: "Women's Strawweight",
  official: [{ division: "Women's Strawweight", rank: 0, asOf: '2026-12-08' }],
});

const section = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 3, name });
  return within(heading.parentElement ?? heading);
};

describe('/rankings', () => {
  beforeEach(() => {
    vi.mocked(getRankingTrails).mockResolvedValue({ 'lightweight-a': [2000, 2050] });
  });

  it('shows the top of every list and links to the whole of the long ones', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Rankings');
    expect(
      page.getByText(/^Nobody votes here\..*Fights through Dec 12, 2026\./),
    ).toBeInTheDocument();
    const pound = section(page, "Men's pound for pound");
    expect(pound.getAllByRole('listitem')).toHaveLength(10);
    expect(pound.getByRole('link', { name: "See all 12: Men's pound for pound" })).toHaveAttribute(
      'href',
      '/rankings/pound-for-pound',
    );
    expect(pound.getAllByText('No. 1 at Lightweight')).toHaveLength(1);
    const picker = within(page.getByRole('group', { name: 'Division' }));
    expect(picker.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Lightweight',
      "Women's Strawweight",
    ]);
    expect(picker.getByRole('button', { name: 'Lightweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    const division = page
      .getByRole('heading', { level: 2, name: 'By division' })
      .closest('section');
    const rows = within(division as HTMLElement).getAllByRole('listitem');
    expect(rows).toHaveLength(5);
    expect(rows[0]?.querySelector('polyline')).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'Full Lightweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/lightweight',
    );
  });

  it('links every list, the countries, the teams and how it works', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    const lists = within(page.getByRole('navigation', { name: 'Rankings' }));
    expect(lists.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/rankings/pound-for-pound',
      '/rankings/womens-pound-for-pound',
      '/rankings/lightweight',
      '/rankings/womens-strawweight',
    ]);
    expect(page.getByRole('link', { name: /By country/ })).toHaveAttribute('href', '/countries');
    expect(page.getByRole('link', { name: /By team/ })).toHaveAttribute('href', '/teams');
    expect(page.getByRole('link', { name: 'How it works' })).toHaveAttribute('href', '#how');
    expect(page.getByRole('heading', { name: 'How our Elo works' })).toBeInTheDocument();
  });

  it('shows how far each No. 1 is from the No. 2, and links the eras', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [
          aRanked('Ana Alves', { elo: 2500, divisionRank: 1 }),
          aRanked('Bia Braga', { elo: 2460, divisionRank: 2 }),
          aRanked('Hugo Heavy', { elo: 2600, division: 'Heavyweight', divisionRank: 1 }),
          aRanked('Ivo Iron', { elo: 2300, division: 'Heavyweight', divisionRank: 2 }),
          STRAWWEIGHT,
        ],
        '2026-12-12',
      ),
    );

    const page = within(await renderServer(<RankingsPage />));

    const heading = page.getByRole('heading', { level: 2, name: 'How safe is each No. 1?' });
    const rows = within(heading.closest('section') ?? heading).getAllByRole('listitem');
    expect(rows.map((row) => row.textContent)).toEqual([
      'Heavyweight300Hugo Heavy over Ivo Iron',
      'Lightweight40Ana Alves over Bia Braga',
    ]);
    expect(within(rows[0] as HTMLElement).getByRole('link')).toHaveAttribute(
      'href',
      '/rankings/heavyweight',
    );
    expect(page.getByRole('link', { name: /Who ruled each division/ })).toHaveAttribute(
      'href',
      '/eras',
    );
  });

  it("says which day the UFC's own ranking is from, only when we have it", async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );
    const withOfficial = within(await renderServer(<RankingsPage />));
    vi.mocked(getRankings).mockResolvedValue(rating.toRankings(LIGHTWEIGHTS, '2026-12-12'));
    const without = within(await renderServer(<RankingsPage />));

    expect(withOfficial.getByText(/UFC's own ranking of Dec 8, 2026/)).toBeInTheDocument();
    expect(without.queryByText(/UFC's own ranking of/)).not.toBeInTheDocument();
  });

  it('says the rankings are on the way before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    const page = within(await renderServer(<RankingsPage />));

    expect(page.getByText('Rankings are on the way')).toBeInTheDocument();
    expect(page.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
  });

  it('points the canonical address at /rankings', () => {
    expect(metadata.alternates?.canonical).toBe('/rankings');
  });
});
