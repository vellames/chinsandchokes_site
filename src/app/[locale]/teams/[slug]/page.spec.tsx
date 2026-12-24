import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getGroup, getGroupTables, getTeamRecord } from '@/modules/fights';
import { aGroupView, aRated, aTeamRecord } from '@/modules/fights/testing/group-fixtures';
import { renderServer } from '@/testing/render-server';
import TeamPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroup: vi.fn(),
  getGroupTables: vi.fn(),
  getTeamRecord: vi.fn(),
}));

const TEAM = aGroupView({ slug: 'nova-uniao', name: 'Nova União' });

const props = (slug = 'nova-uniao') => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve({ locale: 'en' }),
});
const standing = (slug: string) => ({ slug, name: slug, place: 1, points: 15, top: [] });

describe('/teams/[slug]', () => {
  beforeEach(() => {
    vi.mocked(getGroup).mockResolvedValue(TEAM);
    vi.mocked(getTeamRecord).mockResolvedValue(aTeamRecord());
  });

  it('shows the team with its record in the latest sixty fights we can tie to it', async () => {
    const page = within(await renderServer(<TeamPage {...props()} />));

    expect(getGroup).toHaveBeenCalledWith('team', 'nova-uniao', 150);
    expect(getTeamRecord).toHaveBeenCalledWith('Nova União', 60);
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Nova União');
    expect(page.getByText('4–2')).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'All teams' })).toHaveAttribute('href', '/teams');
  });

  it('says there is no record when we do not know who trained there when', async () => {
    vi.mocked(getTeamRecord).mockResolvedValue(null);

    const page = within(await renderServer(<TeamPage {...props()} />));

    expect(page.getByText(/so there's no record/)).toBeInTheDocument();
  });

  it('is not found for a team we do not have, without asking for its record', async () => {
    vi.mocked(getGroup).mockResolvedValue(null);

    await expect(renderServer(<TeamPage {...props('nowhere')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(getTeamRecord).not.toHaveBeenCalled();
  });

  it('names two men and one woman in the description, and says there are more', async () => {
    vi.mocked(getGroup).mockResolvedValue({
      ...TEAM,
      size: 9,
      men: { ranked: [], best: ['Jo One', 'Jo Two', 'Jo Three'].map((n) => aRated(n)), total: 3 },
      women: { ranked: [], best: [aRated('Lia Lima')], total: 1 },
    });

    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Nova União: UFC record, fighters and fights');
    expect(metadata.description).toBe(
      'How Nova União does in the UFC: wins, losses, fights and fighters by our Elo, with Jo One, Jo Two, Lia Lima and more.',
    );
    expect(metadata.alternates?.canonical).toBe('/teams/nova-uniao');
  });

  it('names everyone when the team has no one else', async () => {
    vi.mocked(getGroup).mockResolvedValue({
      ...TEAM,
      size: 1,
      men: { ranked: [], best: [aRated('Jo One')], total: 1 },
    });

    const metadata = await generateMetadata(props());

    expect(metadata.description).toMatch(/by our Elo, with Jo One\.$/);
  });

  it('names nobody when no one has an Elo', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.description).toMatch(/fights and fighters by our Elo\.$/);
  });

  it('has no metadata for a team we do not have', async () => {
    vi.mocked(getGroup).mockResolvedValue(null);

    expect(await generateMetadata(props('nowhere'))).toEqual({});
  });

  it('prerenders the top five of the table', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({
      asOf: '2026-12-12',
      today: ['a', 'b', 'c', 'd', 'e', 'f'].map(standing),
      ever: [],
      all: [],
    });

    expect(await generateStaticParams()).toEqual(
      ['a', 'b', 'c', 'd', 'e'].map((slug) => ({ slug })),
    );
    expect(getGroupTables).toHaveBeenCalledWith('team');
  });

  it('prerenders a placeholder before the first ratings', async () => {
    vi.mocked(getGroupTables).mockResolvedValue({ asOf: null, today: [], ever: [], all: [] });

    expect(await generateStaticParams()).toEqual([{ slug: 'none' }]);
  });
});
