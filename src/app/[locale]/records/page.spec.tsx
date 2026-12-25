import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getRecords } from '@/modules/fights';
import { aFight, aFighter, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import RecordsPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRecords: vi.fn(),
}));

/** Braga, at 1500, beat Alves, at 1700: our Elo gave her 35%. */
const UPSET = aFight({ slug: 'alves-vs-braga', elo: anElo([1700, 1640], [1500, 1560]) });
const PEAK = { fighter: aFighter('Ana Alves'), elo: 2105, date: '2025-03-08', eventName: 'UFC 0' };

const section = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 2, name });
  return within(heading.parentElement ?? heading);
};

describe('/records', () => {
  it('lists the upsets with the chance our Elo gave the winner', async () => {
    vi.mocked(getRecords).mockResolvedValue({
      peaks: [PEAK],
      upsets: [
        aFight({ method: 'no_contest', winner: null }),
        aFight({ slug: 'unrated' }),
        aFight({ slug: 'half-rated', elo: { sides: { a: null, b: null }, why: null } }),
        UPSET,
      ],
      years: [],
    });

    const page = within(await renderServer(<RecordsPage />));

    const upsets = section(page, 'The biggest upsets').getAllByRole('link');
    expect(upsets).toHaveLength(1);
    expect(upsets[0]).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga#elo');
    expect(upsets[0]).toHaveTextContent('4');
    expect(upsets[0]).toHaveTextContent('Bia Braga beat Ana Alves');
    expect(upsets[0]).toHaveTextContent(`Split decision. ${UPSET.event.name}, May 9, 2026`);
    expect(upsets[0]).toHaveTextContent('35%chance');
  });

  it('lists the highest Elo ever and the best of each year', async () => {
    vi.mocked(getRecords).mockResolvedValue({
      peaks: [PEAK, { ...PEAK, fighter: aFighter('Bia Braga'), elo: 2050 }],
      upsets: [],
      years: [{ ...PEAK, fighter: aFighter('Cia Costa'), elo: 1990, date: '2026-11-07' }],
    });

    const page = within(await renderServer(<RecordsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Records by Elo');
    expect(page.getByRole('link', { name: 'The closest fights ever judged' })).toHaveAttribute(
      'href',
      '/closest-fights',
    );
    const peaks = section(page, 'The highest Elo ever reached').getAllByRole('link');
    expect(peaks.map((link) => link.getAttribute('href'))).toEqual([
      '/fighters/ana-alves',
      '/fighters/bia-braga',
    ]);
    expect(peaks[0]).toHaveTextContent(/^1.*Ana AlvesAfter UFC 0, Mar 8, 20252105$/);
    const year = section(page, 'The best Elo of each year').getByRole('link');
    expect(year).toHaveAttribute('href', '/fighters/cia-costa');
    expect(year).toHaveTextContent(/^2026.*Cia Costa1990$/);
    expect(page.getByRole('link', { name: 'How our Elo works' })).toHaveAttribute('href', '/elo');
  });

  it('says the records are on the way before the first ratings', async () => {
    vi.mocked(getRecords).mockResolvedValue({ peaks: [], upsets: [], years: [] });

    const page = within(await renderServer(<RecordsPage />));

    expect(
      page.getByText('The records show up here after the first ratings update.'),
    ).toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'The biggest upsets' })).not.toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');
    vi.mocked(getRecords).mockResolvedValue({ peaks: [], upsets: [], years: [] });

    const page = within(await renderServer(<RecordsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.records.title);
  });

  it('points the canonical address at /records', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/records');
  });
});
