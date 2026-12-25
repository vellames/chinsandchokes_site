import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getEras,
  getFighterIndex,
  getFightEvents,
  getFightIndex,
  getGroupTables,
  getJudges,
  getRankings,
  getStyleIndex,
} from '@/modules/fights';
import { A_FIELD, aTally } from '@/modules/fights/testing/judge-fixtures';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import type { EventSummary } from '@/modules/fights/domain/fight';
import { toRankings } from '@/modules/fights/domain/rating';
import { aFighter, aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { getLeagues } from '@/modules/leagues';
import { aLeague } from '@/modules/leagues/testing/league-fixtures';
import { getArticleIndex, getNavigation } from '@/modules/news';
import { searchPages } from './search-pages';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
  getFighterIndex: vi.fn(),
  getFightEvents: vi.fn(),
  getFightIndex: vi.fn(),
  getGroupTables: vi.fn(),
  getJudges: vi.fn(),
  getRankings: vi.fn(),
  getStyleIndex: vi.fn(),
}));
vi.mock('@/modules/leagues', () => ({ getLeagues: vi.fn() }));
vi.mock('@/modules/news', () => ({ getArticleIndex: vi.fn(), getNavigation: vi.fn() }));

const UPDATED = new Date('2026-12-02T08:00:00Z');
const anEventSummary = (date: string): EventSummary => ({
  slug: `event-${date}`,
  name: 'UFC',
  date,
  promotion: { slug: 'ufc', shortName: 'UFC' },
  venue: null,
  city: null,
  fightCount: 12,
});
const NO_GROUPS = { asOf: null, today: [], ever: [], all: [] };
const NO_JUDGES = { judges: [], field: A_FIELD, total: 0, fights: 0, rounds: 0, enough: 50 };

describe('searchPages', () => {
  beforeEach(() => {
    vi.mocked(getLeagues).mockResolvedValue([]);
    vi.mocked(getArticleIndex).mockResolvedValue([]);
    vi.mocked(getNavigation).mockResolvedValue([]);
    vi.mocked(getFightEvents).mockResolvedValue([]);
    vi.mocked(getStyleIndex).mockResolvedValue([]);
    vi.mocked(getFightIndex).mockResolvedValue([]);
    vi.mocked(getFighterIndex).mockResolvedValue([]);
    vi.mocked(getRankings).mockResolvedValue(null);
    vi.mocked(getGroupTables).mockResolvedValue(NO_GROUPS);
    vi.mocked(getEras).mockResolvedValue([]);
    vi.mocked(getJudges).mockResolvedValue(NO_JUDGES);
  });

  it('lists the fixed pages even with nothing in the database', async () => {
    const entries = await searchPages();

    expect(entries.map((e) => e.path)).toEqual([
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
    ]);
    expect(entries[0]).toEqual({ path: '/', changeFrequency: 'hourly', priority: 1 });
  });

  it('lists the other promotions once they have rankings', async () => {
    vi.mocked(getLeagues).mockResolvedValue([aLeague('PFL')]);

    const listed = (await searchPages()).map((e) => e.path);

    expect(listed).toContain('/leagues');
    expect(listed).toContain('/leagues/pfl');
  });

  it('lists the judges of the table', async () => {
    vi.mocked(getJudges).mockResolvedValue({ ...NO_JUDGES, judges: [aTally('Ann Abel')] });

    const listed = (await searchPages()).map((e) => e.path);

    expect(listed).toContain('/judges/ann-abel');
  });

  it('lists the eras of every division with a history', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const listed = (await searchPages()).map((e) => e.path);

    expect(listed).toContain('/eras/lightweight');
  });

  it('adds every country and team with a page', async () => {
    vi.mocked(getGroupTables).mockImplementation(async (kind) => ({
      ...NO_GROUPS,
      all:
        kind === 'country'
          ? [{ slug: 'brazil', name: 'Brazil', size: 90 }]
          : [{ slug: 'nova-uniao', name: 'Nova União', size: 12 }],
    }));

    const entries = await searchPages();

    expect(getGroupTables).toHaveBeenCalledWith('country');
    expect(getGroupTables).toHaveBeenCalledWith('team');
    expect(entries).toContainEqual({
      path: '/countries/brazil',
      changeFrequency: 'weekly',
      priority: 0.6,
    });
    expect(entries).toContainEqual({
      path: '/teams/nova-uniao',
      changeFrequency: 'weekly',
      priority: 0.6,
    });
  });

  it('adds the rankings once there are ratings: the hub, pound for pound and each division', async () => {
    vi.mocked(getRankings).mockResolvedValue(toRankings([aRanked('Ilia Topuria')], '2026-12-12'));

    const entries = await searchPages();

    const rankings = entries.filter(
      (e) => e.path.includes('/rankings') && !e.path.endsWith('/time-machine'),
    );
    expect(rankings.map((e) => e.path)).toEqual([
      '/rankings',
      '/rankings/pound-for-pound',
      '/rankings/lightweight',
    ]);
    expect(rankings.every((e) => e.changeFrequency === 'weekly' && e.priority === 0.8)).toBe(true);
  });

  it('adds each event once, and each fight with its last update', async () => {
    vi.mocked(getFightIndex).mockResolvedValue([
      { eventSlug: 'ufc-325', slug: 'alves-vs-braga', updatedAt: UPDATED },
      { eventSlug: 'ufc-325', slug: 'costa-vs-dias', updatedAt: UPDATED },
    ]);

    const entries = await searchPages();

    expect(entries.filter((e) => e.path === '/fights/ufc-325')).toEqual([
      { path: '/fights/ufc-325', priority: 0.6 },
    ]);
    expect(entries).toContainEqual({
      path: '/fights/ufc-325/costa-vs-dias',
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

    const entries = await searchPages();

    expect(entries.slice(-3)).toEqual([
      { path: '/fighters/ana-alves', lastModified: UPDATED, priority: 0.6 },
      { path: '/category/fight-iq', changeFrequency: 'daily', priority: 0.6, onlyEnglish: true },
      { path: '/news/gane-keeps-belt', lastModified: UPDATED, priority: 0.7, onlyEnglish: true },
    ]);
  });

  it('says which pages are only in English: the news', async () => {
    const pages = await searchPages();

    expect(pages.filter((page) => page.onlyEnglish).map((page) => page.path)).toEqual(['/news']);
  });

  it('adds the comparisons a fan asks for: the best of each division, two by two', async () => {
    const names = Array.from({ length: 12 }, (_, i) => `Fighter ${String.fromCharCode(76 - i)}`);
    const ranked = names.map((name, i) => aRanked(name, { elo: 2000 - i, divisionRank: i + 1 }));
    vi.mocked(getRankings).mockResolvedValue(toRankings(ranked, '2026-12-12'));

    const pairs = (await searchPages()).map((e) => e.path).filter((path) => path.includes('-vs-'));

    expect(pairs).toHaveLength(45);
    expect(pairs).toContain('/compare/fighter-k-vs-fighter-l');
    expect(pairs.some((path) => /fighter-[ab]\b/.test(path))).toBe(false);
  });

  it('adds who fights alike, for each fighter we saw enough of', async () => {
    vi.mocked(getStyleIndex).mockResolvedValue(['ana-alves']);

    expect((await searchPages()).map((e) => e.path)).toContain('/fighters/ana-alves/similar');
  });

  it('adds each year with events once', async () => {
    vi.mocked(getFightEvents).mockResolvedValue([
      anEventSummary('2026-12-12'),
      anEventSummary('2026-01-10'),
      anEventSummary('2025-03-01'),
    ]);

    const years = (await searchPages()).map((e) => e.path).filter((p) => p.includes('/year/'));

    expect(years).toEqual(['/fights/year/2026', '/fights/year/2025']);
  });
});
