import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLeagues } from '@/modules/leagues';
import { aLeague, aLeagueFighter } from '@/modules/leagues/testing/league-fixtures';
import { renderServer } from '@/testing/render-server';
import LeaguePage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/leagues'), async (importOriginal) => ({
  ...(await importOriginal()),
  getLeagues: vi.fn(),
}));

const props = (league: string) => ({
  params: Promise.resolve({ locale: 'en', league }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

describe('/leagues/[league]', () => {
  beforeEach(() => {
    vi.mocked(getLeagues).mockResolvedValue([
      aLeague('PFL'),
      aLeague('KSW', {
        divisions: [
          {
            name: 'Heavyweight',
            fighters: [
              aLeagueFighter('Phil De Fries'),
              aLeagueFighter('Artur Szpilka', { rank: 2, margin: 324 }),
            ],
          },
        ],
      }),
    ]);
  });

  it('shows the divisions of the promotion, with the margin explained before the numbers', async () => {
    const page = within(await renderServer(<LeaguePage {...props('ksw')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('KSW rankings');
    expect(page.getByRole('heading', { level: 2, name: 'Heavyweight' })).toBeInTheDocument();
    expect(page.getByText('Artur Szpilka')).toBeInTheDocument();
    expect(page.getByText(/^The number under each Elo is its margin\..*±324/)).toBeInTheDocument();
    expect(page.getByText(/not only the ones in the KSW\. Fights through Dec 19/)).toBeVisible();
    const others = within(page.getByRole('navigation', { name: 'Promotions' }));
    expect(others.getByRole('link', { name: 'KSW' })).toHaveAttribute('aria-current', 'page');
    expect(others.getByRole('link', { name: 'PFL' })).toHaveAttribute('href', '/leagues/pfl');
    expect(page.getByRole('link', { name: 'All promotions' })).toHaveAttribute('href', '/leagues');
  });

  it('has a title and an address for each promotion', async () => {
    await expect(generateMetadata(props('ksw'))).resolves.toMatchObject({
      title: 'KSW rankings by Elo',
      alternates: { canonical: '/leagues/ksw' },
    });
    await expect(generateMetadata(props('one'))).resolves.toEqual({});
  });

  it('builds a page per promotion, and one placeholder with nothing imported', async () => {
    await expect(generateStaticParams()).resolves.toEqual([{ league: 'pfl' }, { league: 'ksw' }]);
    vi.mocked(getLeagues).mockResolvedValue([]);
    await expect(generateStaticParams()).resolves.toEqual([{ league: 'none' }]);
  });

  it('is not found for a promotion we do not rank', async () => {
    await expect(renderServer(<LeaguePage {...props('one')} />)).rejects.toThrow();
  });
});
