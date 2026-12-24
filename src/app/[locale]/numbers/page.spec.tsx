import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getNumbers } from '@/modules/fights';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import NumbersPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getNumbers: vi.fn(),
}));

const endings = (label: string) => ({
  label,
  fights: 100,
  knockouts: 30,
  submissions: 20,
  decisions: 49,
});
const VIEW = {
  fights: 9651,
  since: '1993',
  years: [endings('2025'), endings('2026')],
  divisions: [endings('Flyweight')],
  elo: {
    bands: [
      { from: 50, to: 55, fights: 1280, said: 0.524, won: 703 },
      { from: 75, to: 100, fights: 168, said: 0.79, won: 135 },
    ],
    favorites: { same: 838, total: 1448 },
    nights: 3,
  },
};

const table = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 2, name });
  return within(within(heading.parentElement as HTMLElement).getByRole('table'));
};
const cells = (rows: HTMLElement[]) =>
  rows.slice(1).map((row) => [...row.children].map((cell) => cell.textContent));

describe('/numbers', () => {
  it('says how often the fighter our Elo favored won, by the chance it gave', async () => {
    vi.mocked(getNumbers).mockResolvedValue(VIEW);

    const page = within(await renderServer(<NumbersPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('The UFC in numbers');
    expect(page.getByText(/9,651 fights since 1993/)).toBeInTheDocument();
    expect(page.getByText(/won 57\.9% of 1,448 fights/)).toBeInTheDocument();
    expect(cells(table(page, 'Does our Elo get it right?').getAllByRole('row'))).toEqual([
      ['50% to 55%', '1,280', '52.4%', '54.9%'],
      ['75% or more', '168', '79.0%', '80.4%'],
    ]);
    expect(page.getByText(/not who will win/)).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'How our Elo works' })).toHaveAttribute('href', '/elo');
  });

  it('shows how fights end in each division, and year by year with the newest first', async () => {
    vi.mocked(getNumbers).mockResolvedValue(VIEW);

    const page = within(await renderServer(<NumbersPage />));

    expect(
      table(page, 'How fights end in each division')
        .getAllByRole('rowheader')
        .map((th) => th.textContent),
    ).toEqual(['Flyweight']);
    expect(
      table(page, 'How fights end, year by year')
        .getAllByRole('rowheader')
        .map((th) => th.textContent),
    ).toEqual(['2026', '2025']);
  });

  it('leaves the Elo check out before the first ratings import', async () => {
    vi.mocked(getNumbers).mockResolvedValue({
      ...VIEW,
      elo: { bands: [], favorites: { same: 0, total: 0 }, nights: 3 },
    });

    const page = within(await renderServer(<NumbersPage />));

    expect(page.queryByRole('heading', { name: 'Does our Elo get it right?' })).toBeNull();
    expect(page.getByRole('heading', { name: 'How fights end in each division' })).toBeVisible();
  });

  it('waits for the first import', async () => {
    vi.mocked(getNumbers).mockResolvedValue({ ...VIEW, fights: 0, since: null, years: [] });

    const page = within(await renderServer(<NumbersPage />));

    expect(page.getByText(/show up here after the first import/)).toBeInTheDocument();
    expect(page.queryByRole('table')).not.toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');
    vi.mocked(getNumbers).mockResolvedValue({ ...VIEW, fights: 0, since: null, years: [] });

    const page = within(await renderServer(<NumbersPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.numbers.title);
  });

  it('has a canonical address', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/numbers');
  });
});
