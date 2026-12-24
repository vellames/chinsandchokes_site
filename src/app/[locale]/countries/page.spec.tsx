import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getGroupTables } from '@/modules/fights';
import { aRated } from '@/modules/fights/testing/group-fixtures';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import CountriesPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroupTables: vi.fn(),
}));

type Tables = Awaited<ReturnType<typeof getGroupTables>>;

const TABLES: Tables = {
  asOf: '2026-12-12',
  today: [
    {
      slug: 'brazil',
      name: 'Brazil',
      place: 1,
      points: 29,
      top: [aRanked('Ana Alves'), aRanked('Bia Braga', { divisionRank: 2 })],
    },
  ],
  ever: [
    {
      slug: 'united-states',
      name: 'United States',
      place: 1,
      best: ['Jo One', 'Jo Two', 'Jo Three', 'Jo Four'].map((name) => aRated(name)),
    },
  ],
  all: [
    { slug: 'brazil', name: 'Brazil', size: 1200 },
    { slug: 'united-states', name: 'United States', size: 2 },
  ],
};

const section = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 2, name });
  return within(heading.parentElement ?? heading);
};

describe('/countries', () => {
  it('ranks the countries today and in history, and lists every one', async () => {
    vi.mocked(getGroupTables).mockResolvedValue(TABLES);

    const page = within(await renderServer(<CountriesPage />));

    expect(getGroupTables).toHaveBeenCalledWith('country');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Rankings by country');
    expect(page.getByText(/Fights through Dec 12, 2026\./)).toBeInTheDocument();
    const today = section(page, 'Today').getByRole('link');
    expect(today).toHaveAttribute('href', '/countries/brazil');
    expect(today).toHaveTextContent('2 in the top 15. Best: Ana Alves, No. 1 at Lightweight');
    expect(today).toHaveTextContent('29points');
    const ever = section(page, 'All time').getByRole('link');
    expect(ever).toHaveAttribute('href', '/countries/united-states');
    expect(ever).toHaveTextContent('Jo One, Jo Two, Jo Three4of the best');
    const all = section(page, 'Every country');
    expect(all.getByRole('link', { name: /Brazil/ })).toHaveTextContent('1,200');
    expect(all.getByRole('link', { name: /United States/ })).toHaveAttribute(
      'href',
      '/countries/united-states',
    );
    expect(page.getByRole('link', { name: 'All rankings' })).toHaveAttribute('href', '/rankings');
  });

  it('says the table is on the way before the first ratings', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({ ...TABLES, asOf: null, today: [], ever: [] });

    const page = within(await renderServer(<CountriesPage />));

    expect(page.getByText('The table is on the way')).toBeInTheDocument();
    expect(page.queryByText(/Fights through/)).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Today' })).not.toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Every country' })).toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');
    vi.mocked(getGroupTables).mockResolvedValue({ ...TABLES, asOf: null, today: [], ever: [] });

    const page = within(await renderServer(<CountriesPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      MESSAGES.pt.groups.countries.title,
    );
  });

  it('points the canonical address at /countries', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/countries');
  });
});
