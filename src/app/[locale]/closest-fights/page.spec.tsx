import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type ClosestFights, getClosestFights } from '@/modules/fights';
import { aFight } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import ClosestFightsPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getClosestFights: vi.fn(),
}));

const FIGHT = aFight();
const VIEW: ClosestFights = {
  hero: { fight: FIGHT, split: 3, rounds: 3, sureness: 0.612, alike: 1 },
  list: [{ place: 2, fight: aFight({ slug: 'second' }), split: 2, rounds: 3, sureness: 0.654 }],
  total: 3412,
  matching: 2,
  divisions: ['Flyweight', 'Lightweight'],
  years: ['2026', '2020'],
};
const show = async (searchParams: Record<string, string> = {}) =>
  within(
    await renderServer(
      <ClosestFightsPage
        params={Promise.resolve({ locale: 'en' })}
        searchParams={Promise.resolve(searchParams)}
      />,
    ),
  );

describe('/closest-fights', () => {
  beforeEach(() => {
    vi.mocked(getClosestFights).mockResolvedValue(VIEW);
  });

  it('opens with the closest fight, who each judge gave each round to and the way to it', async () => {
    const page = await show();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'The closest fights ever judged',
    );
    expect(page.getByText(/Only one fight in our data split.*all 3 rounds/)).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 2, name: 'Alves vs. Braga' })).toBeInTheDocument();
    expect(
      page.getAllByText(/Braga, split decision\. UFC 1, May 9, 2026\./)[0],
    ).toBeInTheDocument();
    expect(
      within(page.getByRole('table', { name: 'Who won each round' })).getAllByRole('row'),
    ).toHaveLength(5);
    expect(page.getByRole('link', { name: 'See it round by round' })).toHaveAttribute(
      'href',
      `/fights/ufc-1/${FIGHT.slug}`,
    );
  });

  it('lists the rest with the rounds that split the judges and how sure our AI judge was', async () => {
    const page = await show();

    expect(page.getByRole('heading', { name: 'The rest of the list' })).toBeInTheDocument();
    const [row] = within(page.getByRole('list', { name: 'The rest of the list' })).getAllByRole(
      'listitem',
    );
    expect(row).toHaveTextContent(/^2.*Alves vs\. Braga.*2 of 3.*65%/);
    expect(within(row as HTMLElement).getByRole('link')).toHaveAttribute(
      'href',
      '/fights/ufc-1/second',
    );
    expect(page.getByText(/From 3,412 decisions/)).toBeInTheDocument();
  });

  it.each([
    [{ show: 'titles' }, { kind: 'titles' }, 'The closest title fights'],
    [{ show: 'flyweight' }, { kind: 'division', slug: 'flyweight' }, 'The closest: Flyweight'],
    [{ show: '2020' }, { kind: 'year', year: '2020' }, 'The closest: 2020'],
    [{ show: 'nonsense' }, { kind: 'all' }, 'The rest of the list'],
  ])('reads %j', async (searchParams, filter, title) => {
    const page = await show(searchParams);

    expect(getClosestFights).toHaveBeenCalledWith(filter, expect.any(Number));
    expect(page.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
  });

  it('marks the open list and links to every division and year', async () => {
    const page = await show({ show: 'titles' });

    expect(page.getByRole('link', { name: 'Title fights' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(page.getByRole('link', { name: 'All fights' })).not.toHaveAttribute('aria-current');
    expect(page.getByRole('link', { name: 'Lightweight' })).toHaveAttribute(
      'href',
      '/closest-fights?show=lightweight',
    );
    expect(page.getByRole('link', { name: '2020' })).toHaveAttribute(
      'href',
      '/closest-fights?show=2020',
    );
  });

  it('says when a list has no fight', async () => {
    vi.mocked(getClosestFights).mockResolvedValue({ ...VIEW, list: [], matching: 0 });

    expect((await show({ show: '2020' })).getByText(/No fight like that/)).toBeInTheDocument();
  });

  it('waits for the first import', async () => {
    vi.mocked(getClosestFights).mockResolvedValue({ ...VIEW, hero: null, list: [], total: 0 });

    const page = await show();

    expect(page.getByText(/show up here after the first import/)).toBeInTheDocument();
    expect(page.queryByRole('table')).not.toBeInTheDocument();
  });

  it('takes its words from the language of the page, and has a canonical address', async () => {
    testLocale.set('pt');

    const page = await show();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.closest.title);
    expect((await generateMetadata()).alternates?.canonical).toBe('/pt/closest-fights');
  });
});
