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

const HEAVY = [
  aRanked('Hugo Heavy', { elo: 2600, division: 'Heavyweight', divisionRank: 1 }),
  aRanked('Ivo Iron', { elo: 2300, division: 'Heavyweight', divisionRank: 2 }),
];

const under = (page: ReturnType<typeof within>, level: number, name: string) => {
  const heading = page.getByRole('heading', { level, name });
  return within(heading.closest('section') ?? heading);
};

describe('/rankings', () => {
  beforeEach(() => {
    vi.mocked(getRankingTrails).mockResolvedValue({ 'lightweight-a': [2000, 2050] });
  });

  it('opens with the pound for pound top ten, the men first, and links to the whole list', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Rankings');
    expect(page.getByText(/^Nobody votes here\./)).toBeInTheDocument();
    expect(page.getByText('Fights through Dec 12, 2026')).toBeInTheDocument();
    const pound = under(page, 2, 'Pound for pound');
    const picker = within(pound.getByRole('group', { name: 'List' }));
    expect(picker.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Men',
      'Women',
    ]);
    expect(picker.getByRole('button', { name: 'Men' })).toHaveAttribute('aria-pressed', 'true');
    const rows = within(pound.getAllByRole('list')[0] as HTMLElement).getAllByRole('listitem');
    expect(rows).toHaveLength(10);
    expect(rows[0]).toHaveTextContent('No. 1 at Lightweight');
    expect(rows[0]?.querySelector('polyline')).toBeInTheDocument();
    expect(pound.getByRole('link', { name: "See all 12: Men's pound for pound" })).toHaveAttribute(
      'href',
      '/rankings/pound-for-pound',
    );
  });

  it('shows the top five of every division at once, men and women apart', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, ...HEAVY, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    const men = under(page, 2, "Men's divisions");
    expect(men.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Lightweight',
      'Heavyweight',
    ]);
    expect(under(men, 3, 'Lightweight').getAllByRole('listitem')).toHaveLength(5);
    expect(men.getByRole('link', { name: 'Full Heavyweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/heavyweight',
    );
    const women = under(page, 2, "Women's divisions");
    expect(women.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      "Women's Strawweight",
    ]);
    expect(women.getByRole('listitem')).toHaveTextContent('Lia LimaUFC champion');
  });

  it('leaves a group of divisions out when it has none', async () => {
    vi.mocked(getRankings).mockResolvedValue(rating.toRankings(LIGHTWEIGHTS, '2026-12-12'));

    const page = within(await renderServer(<RankingsPage />));

    expect(page.getByRole('heading', { level: 2, name: "Men's divisions" })).toBeInTheDocument();
    expect(
      page.queryByRole('heading', { level: 2, name: "Women's divisions" }),
    ).not.toBeInTheDocument();
    const jumps = within(page.getByRole('navigation', { name: 'On this page' }));
    expect(jumps.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '#pound-for-pound',
      '#men',
      '#more',
    ]);
  });

  it('jumps to each part of the page, and links the countries, the teams and the eras', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    const jumps = within(page.getByRole('navigation', { name: 'On this page' }));
    expect(jumps.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '#pound-for-pound',
      '#men',
      '#women',
      '#more',
    ]);
    expect(page.getByRole('link', { name: /By country/ })).toHaveAttribute('href', '/countries');
    expect(page.getByRole('link', { name: /By team/ })).toHaveAttribute('href', '/teams');
    expect(page.getByRole('link', { name: /Who ruled each division/ })).toHaveAttribute(
      'href',
      '/eras',
    );
  });

  it('keeps how our Elo works folded at the end, one link away from the top', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings([...LIGHTWEIGHTS, STRAWWEIGHT], '2026-12-12'),
    );

    const page = within(await renderServer(<RankingsPage />));

    expect(page.getByRole('link', { name: 'How our Elo works' })).toHaveAttribute('href', '#how');
    const how = under(page, 2, 'How our Elo works');
    const folded = how.getByRole('group');
    expect(folded).not.toHaveAttribute('open');
    expect(within(folded).getByText('Read the full explanation')).toBeInTheDocument();
    expect(within(folded).getByText(/Elo is a rating system from chess/)).toBeInTheDocument();
  });

  it('shows the three divisions where the No. 1 is closest to the No. 2, closest first', async () => {
    const pair = (division: string, gap: number) => [
      aRanked(`${division} One`, { elo: 2500, division, divisionRank: 1 }),
      aRanked(`${division} Two`, { elo: 2500 - gap, division, divisionRank: 2 }),
    ];
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [
          ...pair('Flyweight', 120),
          ...pair('Lightweight', 40),
          ...pair('Welterweight', 300),
          ...pair('Heavyweight', 75),
          STRAWWEIGHT,
        ],
        '2026-12-12',
      ),
    );

    const page = within(await renderServer(<RankingsPage />));

    const rows = under(page, 2, 'Closest races for No. 1').getAllByRole('listitem');
    expect(rows.map((row) => row.textContent)).toEqual([
      'Lightweight40Lightweight One over Lightweight Two',
      'Heavyweight75Heavyweight One over Heavyweight Two',
      'Flyweight120Flyweight One over Flyweight Two',
    ]);
    expect(within(rows[0] as HTMLElement).getByRole('link')).toHaveAttribute(
      'href',
      '/rankings/lightweight',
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
