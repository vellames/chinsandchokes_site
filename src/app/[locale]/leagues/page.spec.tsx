import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getLeagues } from '@/modules/leagues';
import { aLeague, aLeagueFighter } from '@/modules/leagues/testing/league-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import LeaguesPage, { generateMetadata } from './page';

vi.mock(import('@/modules/leagues'), async (importOriginal) => ({
  ...(await importOriginal()),
  getLeagues: vi.fn(),
}));

const KSW = aLeague('KSW', {
  divisions: [
    { name: 'Lightweight', fighters: [aLeagueFighter('Marcin Held')] },
    { name: 'Heavyweight', fighters: [aLeagueFighter('Phil De Fries')] },
  ],
});

describe('/leagues', () => {
  it('lists every promotion with the No. 1 of each division and how the ranking did', async () => {
    vi.mocked(getLeagues).mockResolvedValue([aLeague('PFL'), KSW]);

    const page = within(await renderServer(<LeaguesPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Beyond the UFC');
    expect(page.getByText(/Fights through Dec 19, 2026\./)).toBeInTheDocument();
    const leaders = within(page.getByRole('list', { name: 'No. 1 of each KSW division' }));
    expect(leaders.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'LightweightMarcin Held',
      'HeavyweightPhil De Fries',
    ]);
    expect(
      page.getAllByText('Since 2021, the fighter our Elo favored won 66% of 1,104 fights.'),
    ).toHaveLength(2);
    expect(page.getByRole('link', { name: 'See the KSW rankings' })).toHaveAttribute(
      'href',
      '/leagues/ksw',
    );
    expect(page.getByRole('link', { name: 'UFC rankings' })).toHaveAttribute('href', '/rankings');
    expect(page.getByRole('link', { name: 'How our Elo works' })).toHaveAttribute('href', '/elo');
  });

  it('says the rankings are on the way before the first import', async () => {
    vi.mocked(getLeagues).mockResolvedValue([]);

    const page = within(await renderServer(<LeaguesPage />));

    expect(page.getByText('Rankings are on the way')).toBeInTheDocument();
  });

  it("speaks the reader's language, divisions included", async () => {
    testLocale.set('pt');
    vi.mocked(getLeagues).mockResolvedValue([KSW]);

    const page = within(await renderServer(<LeaguesPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.leagues.title);
    expect(page.queryByText('Heavyweight')).not.toBeInTheDocument();
    await expect(generateMetadata()).resolves.toMatchObject({
      title: MESSAGES.pt.leagues.meta.title,
      alternates: { canonical: '/pt/leagues' },
    });
  });
});
