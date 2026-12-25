import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getJudges } from '@/modules/fights';
import { A_FIELD, aTally } from '@/modules/fights/testing/judge-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import JudgesPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getJudges: vi.fn(),
}));

const VIEW = {
  judges: [aTally('Ann Abel', { fights: 1382 }), aTally('Bob Bell', { first: '2020-01-18' })],
  field: A_FIELD,
  total: 426,
  fights: 4134,
  rounds: 11905,
  enough: 50,
};

describe('/judges', () => {
  it('says what the numbers come from and what all judges do together', async () => {
    vi.mocked(getJudges).mockResolvedValue(VIEW);

    const page = within(await renderServer(<JudgesPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('UFC judges by the numbers');
    expect(page.getByText(/11,905 rounds of 4,134 fights/)).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'The closest fights ever judged' })).toHaveAttribute(
      'href',
      '/closest-fights',
    );
    expect(page.getByText(/learned from most of these rounds/)).toBeInTheDocument();
    const field = within(page.getByRole('list', { name: 'All judges together' }));
    expect(field.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      expect.stringMatching(/^86\.0%.*two official judges/),
      expect.stringMatching(/^83\.1%.*our AI judge/),
      expect.stringMatching(/^6\.5%.*alone/),
    ]);
    expect(page.getByRole('link', { name: 'How our AI judge works' })).toHaveAttribute(
      'href',
      '/ai-judge',
    );
  });

  it('lists each judge with the fights, the years and the three numbers', async () => {
    vi.mocked(getJudges).mockResolvedValue(VIEW);

    const page = within(await renderServer(<JudgesPage />));

    const rows = within(page.getByRole('table')).getAllByRole('row').slice(1);
    expect(
      rows.map((row) =>
        within(row)
          .getAllByRole('cell')
          .map((c) => c.textContent),
      ),
    ).toEqual([
      ['87.0%', '84.0%', '5.0%'],
      ['87.0%', '84.0%', '5.0%'],
    ]);
    expect(within(rows[0] as HTMLElement).getByRole('rowheader')).toHaveTextContent(
      'Ann Abel1,382 fights, 2012 to 2026',
    );
    expect(page.getByRole('link', { name: 'Bob Bell' })).toHaveAttribute(
      'href',
      '/judges/bob-bell',
    );
    expect(page.getByText(/424 more judges scored fewer than 50/)).toBeInTheDocument();
  });

  it('waits for the first import', async () => {
    vi.mocked(getJudges).mockResolvedValue({ ...VIEW, judges: [], total: 0, fights: 0, rounds: 0 });

    const page = within(await renderServer(<JudgesPage />));

    expect(page.getByText(/show up here after the first import/)).toBeInTheDocument();
    expect(page.queryByRole('table')).not.toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');
    vi.mocked(getJudges).mockResolvedValue({ ...VIEW, judges: [], total: 0, fights: 0, rounds: 0 });

    const page = within(await renderServer(<JudgesPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.judges.title);
  });

  it('has a canonical address', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/judges');
  });
});
