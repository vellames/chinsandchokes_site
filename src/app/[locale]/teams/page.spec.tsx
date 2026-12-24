import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getGroupTables } from '@/modules/fights';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import TeamsPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroupTables: vi.fn(),
}));

type Tables = Awaited<ReturnType<typeof getGroupTables>>;

const RANKED = ['Ana Alves', 'Bia Braga', 'Cia Costa', 'Dani Dias', 'Eva Esteves'].map((name, i) =>
  aRanked(name, { divisionRank: i + 1 }),
);
const TABLES: Tables = {
  asOf: '2026-12-12',
  today: [
    { slug: 'nova-uniao', name: 'Nova União', place: 1, points: 65, top: RANKED },
    { slug: 'team-alpha', name: 'Team Alpha', place: 2, points: 29, top: RANKED.slice(0, 2) },
  ],
  ever: [],
  all: [{ slug: 'nova-uniao', name: 'Nova União', size: 12 }],
};

describe('/teams', () => {
  it('ranks the teams of today with their best fighters, and lists every one', async () => {
    vi.mocked(getGroupTables).mockResolvedValue(TABLES);

    const page = within(await renderServer(<TeamsPage />));

    expect(getGroupTables).toHaveBeenCalledWith('team');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Rankings by team');
    expect(page.getByText(/Fights through Dec 12, 2026\./)).toBeInTheDocument();
    const first = page.getByRole('link', { name: /Nova União.*65/ });
    expect(first).toHaveAttribute('href', '/teams/nova-uniao');
    expect(first).toHaveTextContent('5 in the top 15: Ana Alves, Bia Braga, Cia Costa and 2 more');
    expect(page.getByRole('link', { name: /Team Alpha/ })).toHaveTextContent(
      /2 in the top 15: Ana Alves, Bia Braga29points$/,
    );
    expect(page.getByText(/There's no all-time table/)).toBeInTheDocument();
    expect(
      page.getByRole('heading', { name: 'Every team with three or more fighters' }),
    ).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'All rankings' })).toHaveAttribute('href', '/rankings');
  });

  it('says the table is on the way before the first ratings', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({ ...TABLES, asOf: null, today: [] });

    const page = within(await renderServer(<TeamsPage />));

    expect(page.getByText('The table is on the way')).toBeInTheDocument();
    expect(page.queryByText(/Fights through/)).not.toBeInTheDocument();
    expect(page.queryByText(/There's no all-time table/)).not.toBeInTheDocument();
    expect(page.getByRole('link', { name: /Nova União/ })).toHaveAttribute(
      'href',
      '/teams/nova-uniao',
    );
  });

  it('points the canonical address at /teams', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/teams');
  });
});
