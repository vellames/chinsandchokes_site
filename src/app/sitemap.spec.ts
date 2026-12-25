import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { connection } from 'next/server';
import {
  getEras,
  getFighterIndex,
  getFightIndex,
  getGroupTables,
  getJudges,
  getRankings,
} from '@/modules/fights';
import { A_FIELD, aTally } from '@/modules/fights/testing/judge-fixtures';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { toRankings } from '@/modules/fights/domain/rating';
import { aFighter, aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { getLeagues } from '@/modules/leagues';
import { aLeague } from '@/modules/leagues/testing/league-fixtures';
import { getArticleIndex, getNavigation } from '@/modules/news';
import sitemap from './sitemap';

vi.mock('next/server', () => ({ connection: vi.fn() }));
vi.mock('@/modules/fights', () => ({
  getEras: vi.fn(),
  getFighterIndex: vi.fn(),
  getFightIndex: vi.fn(),
  getGroupTables: vi.fn(),
  getJudges: vi.fn(),
  getRankings: vi.fn(),
}));
vi.mock('@/modules/leagues', () => ({ getLeagues: vi.fn() }));
vi.mock('@/modules/news', () => ({ getArticleIndex: vi.fn(), getNavigation: vi.fn() }));

const SITE = 'https://www.chinsandchokes.com';
const UPDATED = new Date('2026-12-02T08:00:00Z');
const NO_GROUPS = { asOf: null, today: [], ever: [], all: [] };
const NO_JUDGES = { judges: [], field: A_FIELD, total: 0, fights: 0, rounds: 0, enough: 50 };

describe('sitemap.xml', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
    vi.mocked(getLeagues).mockResolvedValue([]);
    vi.mocked(getArticleIndex).mockResolvedValue([]);
    vi.mocked(getNavigation).mockResolvedValue([]);
    vi.mocked(getFightIndex).mockResolvedValue([]);
    vi.mocked(getFighterIndex).mockResolvedValue([]);
    vi.mocked(getRankings).mockResolvedValue(null);
    vi.mocked(getGroupTables).mockResolvedValue(NO_GROUPS);
    vi.mocked(getEras).mockResolvedValue([]);
    vi.mocked(getJudges).mockResolvedValue(NO_JUDGES);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('lists the fixed pages with absolute addresses, even with nothing in the database', async () => {
    const entries = await sitemap();

    expect(entries.map((e) => e.url)).toEqual(
      [
        '/',
        '/news',
        '/fights',
        '/fighters',
        '/countries',
        '/teams',
        '/records',
        '/numbers',
        '/eras',
        '/elo',
        '/ai-judge',
        '/judges',
        '/daily',
        '/closest-fights',
        '/rankings/time-machine',
        '/compare/path',
        '/image-credits',
        '/compare',
      ].map((path) => `${SITE}${path}`),
    );
    expect(entries[0]).toEqual({ url: `${SITE}/`, changeFrequency: 'hourly', priority: 1 });
  });

  it('lists the other promotions once they have rankings', async () => {
    vi.mocked(getLeagues).mockResolvedValue([aLeague('PFL')]);

    const urls = (await sitemap()).map((e) => e.url);

    expect(urls).toContain(`${SITE}/leagues`);
    expect(urls).toContain(`${SITE}/leagues/pfl`);
  });

  it('lists the judges of the table', async () => {
    vi.mocked(getJudges).mockResolvedValue({ ...NO_JUDGES, judges: [aTally('Ann Abel')] });

    const urls = (await sitemap()).map((e) => e.url);

    expect(urls).toContain(`${SITE}/judges/ann-abel`);
  });

  it('lists the eras of every division with a history', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const urls = (await sitemap()).map((e) => e.url);

    expect(urls).toContain(`${SITE}/eras/lightweight`);
  });

  it('is built per request, so it never keeps the list of the last deploy', async () => {
    await sitemap();

    expect(connection).toHaveBeenCalledOnce();
  });

  it('adds every country and team with a page', async () => {
    vi.mocked(getGroupTables).mockImplementation(async (kind) => ({
      ...NO_GROUPS,
      all:
        kind === 'country'
          ? [{ slug: 'brazil', name: 'Brazil', size: 90 }]
          : [{ slug: 'nova-uniao', name: 'Nova União', size: 12 }],
    }));

    const entries = await sitemap();

    expect(getGroupTables).toHaveBeenCalledWith('country');
    expect(getGroupTables).toHaveBeenCalledWith('team');
    expect(entries).toContainEqual({
      url: `${SITE}/countries/brazil`,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
    expect(entries).toContainEqual({
      url: `${SITE}/teams/nova-uniao`,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  });

  it('adds the rankings once there are ratings: the hub, pound for pound and each division', async () => {
    vi.mocked(getRankings).mockResolvedValue(toRankings([aRanked('Ilia Topuria')], '2026-12-12'));

    const entries = await sitemap();

    const rankings = entries.filter(
      (e) => e.url.includes('/rankings') && !e.url.endsWith('/time-machine'),
    );
    expect(rankings.map((e) => e.url)).toEqual([
      `${SITE}/rankings`,
      `${SITE}/rankings/pound-for-pound`,
      `${SITE}/rankings/lightweight`,
    ]);
    expect(rankings.every((e) => e.changeFrequency === 'weekly' && e.priority === 0.8)).toBe(true);
  });

  it('adds each event once, and each fight with its last update', async () => {
    vi.mocked(getFightIndex).mockResolvedValue([
      { eventSlug: 'ufc-325', slug: 'alves-vs-braga', updatedAt: UPDATED },
      { eventSlug: 'ufc-325', slug: 'costa-vs-dias', updatedAt: UPDATED },
    ]);

    const entries = await sitemap();

    expect(entries.filter((e) => e.url === `${SITE}/fights/ufc-325`)).toEqual([
      { url: `${SITE}/fights/ufc-325`, priority: 0.6 },
    ]);
    expect(entries).toContainEqual({
      url: `${SITE}/fights/ufc-325/costa-vs-dias`,
      lastModified: UPDATED,
      priority: 0.5,
    });
  });

  it('adds every fighter, news section and story', async () => {
    vi.mocked(getFighterIndex).mockResolvedValue([
      { ...aFighter('Ana Alves'), updatedAt: UPDATED },
    ]);
    vi.mocked(getNavigation).mockResolvedValue([{ slug: 'fight-iq', name: 'Fight IQ' }]);
    vi.mocked(getArticleIndex).mockResolvedValue([{ slug: 'gane-keeps-belt', updatedAt: UPDATED }]);

    const entries = await sitemap();

    expect(entries.slice(-3)).toEqual([
      { url: `${SITE}/fighters/ana-alves`, lastModified: UPDATED, priority: 0.6 },
      { url: `${SITE}/category/fight-iq`, changeFrequency: 'daily', priority: 0.6 },
      { url: `${SITE}/news/gane-keeps-belt`, lastModified: UPDATED, priority: 0.7 },
    ]);
  });
});
