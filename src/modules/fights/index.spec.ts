import { cacheLife, cacheTag, revalidateTag } from 'next/cache';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { UseCase } from '@/application/use-case';
import { FindFighterByNameUseCase } from './application/find-fighter-by-name.use-case';
import { GetErasUseCase } from './application/get-eras.use-case';
import { GetFightEventUseCase } from './application/get-fight-event.use-case';
import { GetFightIndexUseCase } from './application/get-fight-index.use-case';
import { GetFightUseCase } from './application/get-fight.use-case';
import { GetFighterIndexUseCase } from './application/get-fighter-index.use-case';
import { GetFighterUseCase } from './application/get-fighter.use-case';
import { GetFightsHomeUseCase } from './application/get-fights-home.use-case';
import { GetFightsHubUseCase } from './application/get-fights-hub.use-case';
import { GetGroupTablesUseCase } from './application/get-group-tables.use-case';
import { GetGroupUseCase } from './application/get-group.use-case';
import { GetRankingTrailsUseCase } from './application/get-ranking-trails.use-case';
import { GetRankingsUseCase } from './application/get-rankings.use-case';
import { GetRecordsUseCase } from './application/get-records.use-case';
import { GetSignpostsUseCase } from './application/get-signposts.use-case';
import { GetTeamRecordUseCase } from './application/get-team-record.use-case';
import { ImportFightEventUseCase } from './application/import-fight-event.use-case';
import { ImportFighterProfilesUseCase } from './application/import-fighter-profiles.use-case';
import { ImportFighterRatingsUseCase } from './application/import-fighter-ratings.use-case';
import { ListFightEventsUseCase } from './application/list-fight-events.use-case';
import { SearchFightersUseCase } from './application/search-fighters.use-case';
import { SearchFightsUseCase } from './application/search-fights.use-case';
import { toRankings } from './domain/rating';
import {
  FIGHTS_CACHE_TAG,
  findFighterByName,
  getDivisionTable,
  getFight,
  getFightEvent,
  getFightEvents,
  getFighter,
  getFighterIndex,
  getFightersNamed,
  getFightIndex,
  getFightsHome,
  getFightsHub,
  getGroup,
  getGroupTables,
  getPicturedFighters,
  getRankings,
  getRankingTrails,
  getRecords,
  getSignposts,
  getTeamLinks,
  getTeamRecord,
  importFighterProfiles,
  importFighterRatings,
  importFightEvent,
  linkTeams,
  searchFighters,
  searchFights,
} from './index';
import { aFighter, aRanked } from './testing/in-memory-fight-repository';

vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn(), revalidateTag: vi.fn() }));
vi.mock('@/infra/database/db', () => ({ db: vi.fn() }));

/** The use case answers `output`, so the spec sees what the module asked it and what it passed on. */
function answers<Input, Output>(useCase: { prototype: UseCase<Input, Output> }, output: Output) {
  return vi.spyOn(useCase.prototype, 'execute').mockImplementation(async () => output);
}

const UPDATED = new Date('2026-12-02T08:00:00Z');
const PHOTO = {
  url: '/fighters/ana-alves.webp',
  author: 'Jane Doe',
  license: 'CC BY 4.0',
  licenseUrl: null,
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ana_Alves.jpg',
};
const INDEX = [
  { ...aFighter('Ana Alves'), photo: PHOTO, updatedAt: UPDATED },
  { ...aFighter('Bia Braga'), updatedAt: UPDATED },
];
const TEAM_TABLES = {
  asOf: null,
  today: [],
  ever: [],
  all: [{ slug: 'nova-uniao', name: 'Nova União', size: 12 }],
};

describe('fights module', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('reads', () => {
    it('getFightsHub answers the front page of the fights', async () => {
      const hub = {
        events: [],
        latest: null,
        disagreements: [],
        agreement: { decisions: 0, sameWinner: 0 },
      };
      const execute = answers(GetFightsHubUseCase, hub);

      await expect(getFightsHub()).resolves.toBe(hub);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getFightEvents answers every event', async () => {
      const execute = answers(ListFightEventsUseCase, []);

      await expect(getFightEvents()).resolves.toEqual([]);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getFightEvent asks for the event of the slug', async () => {
      const execute = answers(GetFightEventUseCase, null);

      await expect(getFightEvent('ufc-325')).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ slug: 'ufc-325' });
    });

    it('getFight asks for the fight of the event', async () => {
      const execute = answers(GetFightUseCase, null);

      await expect(getFight('ufc-325', 'alves-vs-braga')).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ eventSlug: 'ufc-325', fightSlug: 'alves-vs-braga' });
    });

    it('getFightsHome answers what the home page shows about fights', async () => {
      const home = {
        leaders: null,
        rankings: null,
        peaks: [],
        moves: null,
        disagreement: null,
        era: null,
        question: null,
        upset: null,
      };
      const execute = answers(GetFightsHomeUseCase, home);

      await expect(getFightsHome()).resolves.toBe(home);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getFightIndex answers every fight for the sitemap', async () => {
      const index = [{ eventSlug: 'ufc-325', slug: 'alves-vs-braga', updatedAt: UPDATED }];
      const execute = answers(GetFightIndexUseCase, index);

      await expect(getFightIndex()).resolves.toBe(index);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getFighter asks for the fighter of the slug', async () => {
      const execute = answers(GetFighterUseCase, null);

      await expect(getFighter('ana-alves')).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ slug: 'ana-alves' });
    });

    it('getRankings answers every list', async () => {
      const rankings = toRankings([aRanked('Ana Alves')], '2026-12-12');
      const execute = answers(GetRankingsUseCase, rankings);

      await expect(getRankings()).resolves.toBe(rankings);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getRankingTrails answers the Elo of the ranked over the years', async () => {
      const trails = { 'ana-alves': [1500, 1550] };
      const execute = answers(GetRankingTrailsUseCase, trails);

      await expect(getRankingTrails()).resolves.toBe(trails);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getRecords answers the peaks and the upsets', async () => {
      const records = { peaks: [], upsets: [], years: [] };
      const execute = answers(GetRecordsUseCase, records);

      await expect(getRecords()).resolves.toBe(records);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('getSignposts answers what the links of a page need to know about the big lists', async () => {
      const signposts = { divisions: [], eras: [], upsets: [], peaks: [], highest: null };
      const records = { peaks: [], upsets: [], years: [] };
      answers(GetRankingsUseCase, null);
      answers(GetRecordsUseCase, records);
      answers(GetErasUseCase, []);
      const execute = answers(GetSignpostsUseCase, signposts);

      await expect(getSignposts()).resolves.toBe(signposts);
      expect(execute).toHaveBeenCalledWith({ rankings: null, records, eras: [] });
    });

    it('getGroupTables asks for the tables of the countries or of the teams', async () => {
      const execute = answers(GetGroupTablesUseCase, TEAM_TABLES);

      await expect(getGroupTables('country')).resolves.toBe(TEAM_TABLES);
      expect(execute).toHaveBeenCalledWith({ kind: 'country' });
    });

    it('getGroup asks for one country or team, with how many to list', async () => {
      const execute = answers(GetGroupUseCase, null);

      await expect(getGroup('team', 'nova-uniao', 10)).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ kind: 'team', slug: 'nova-uniao', limit: 10 });
    });

    it('getTeamRecord asks for the record of the team, with how many fights to list', async () => {
      const execute = answers(GetTeamRecordUseCase, null);

      await expect(getTeamRecord('Nova União', 20)).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ name: 'Nova União', limit: 20 });
    });

    it('getFighterIndex answers every fighter', async () => {
      const execute = answers(GetFighterIndexUseCase, INDEX);

      await expect(getFighterIndex()).resolves.toBe(INDEX);
      expect(execute).toHaveBeenCalledOnce();
    });

    it('caches them for days under the fights tag', async () => {
      answers(GetFighterIndexUseCase, INDEX);

      await getFighterIndex();

      expect(FIGHTS_CACHE_TAG).toBe('fights');
      expect(cacheLife).toHaveBeenCalledWith('days');
      expect(cacheTag).toHaveBeenCalledWith('fights');
    });
  });

  describe('lists made from the cached reads', () => {
    it('getDivisionTable answers the list of one division', async () => {
      const rankings = toRankings([aRanked('Ana Alves')], '2026-12-12');
      answers(GetRankingsUseCase, rankings);

      await expect(getDivisionTable('lightweight')).resolves.toBe(rankings.divisions[0]);
      await expect(getDivisionTable('flyweight')).resolves.toBeNull();
    });

    it('getDivisionTable has no list before the first ratings', async () => {
      answers(GetRankingsUseCase, null);

      await expect(getDivisionTable('lightweight')).resolves.toBeNull();
    });

    it('linkTeams adds the address of each team that has a page', async () => {
      const execute = answers(GetGroupTablesUseCase, TEAM_TABLES);

      const teams = await linkTeams([{ name: 'Nova União' }, { name: 'Two Friends Gym' }]);

      expect(execute).toHaveBeenCalledWith({ kind: 'team' });
      expect(teams).toEqual([
        { name: 'Nova União', slug: 'nova-uniao' },
        { name: 'Two Friends Gym', slug: null },
      ]);
    });

    it('linkTeams does not read the tables for nobody', async () => {
      const execute = answers(GetGroupTablesUseCase, TEAM_TABLES);

      await expect(linkTeams([])).resolves.toEqual([]);
      expect(execute).not.toHaveBeenCalled();
    });

    it("getTeamLinks splits the fighter's team field and links each gym", async () => {
      answers(GetGroupTablesUseCase, TEAM_TABLES);

      const teams = await getTeamLinks('Nova União / Two Friends Gym');

      expect(teams.map(({ name, slug }) => ({ name, slug }))).toEqual([
        { name: 'Nova União', slug: 'nova-uniao' },
        { name: 'Two Friends Gym', slug: null },
      ]);
    });

    it('getTeamLinks is empty for a fighter with no team', async () => {
      await expect(getTeamLinks(null)).resolves.toEqual([]);
    });

    it('getPicturedFighters keeps only the fighters with a picture', async () => {
      answers(GetFighterIndexUseCase, INDEX);

      const pictured = await getPicturedFighters();

      expect(pictured.map((f) => f.name)).toEqual(['Ana Alves']);
    });

    it('getFightersNamed finds the fighters of a text, with their place in our ranking', async () => {
      const ranked = aRanked('Bia Braga');
      answers(GetFighterIndexUseCase, INDEX);
      answers(GetRankingsUseCase, toRankings([ranked], '2026-12-12'));

      const named = await getFightersNamed('Bia Braga beat Ana Alves on points.', 6);

      expect(named.map((f) => [f.name, f.ranked])).toEqual([
        ['Bia Braga', ranked],
        ['Ana Alves', null],
      ]);
    });

    it('getFightersNamed stops at the limit', async () => {
      answers(GetFighterIndexUseCase, INDEX);
      answers(GetRankingsUseCase, null);

      const named = await getFightersNamed('Bia Braga beat Ana Alves on points.', 1);

      expect(named.map((f) => f.name)).toEqual(['Bia Braga']);
    });
  });

  describe('searches', () => {
    it('searchFights asks for the page with the name and the filter, without caching it', async () => {
      const execute = answers(SearchFightsUseCase, null);

      await expect(searchFights('alves', 'decisions', 2)).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ name: 'alves', filter: 'decisions', page: 2 });
      expect(cacheTag).not.toHaveBeenCalled();
    });

    it('searchFighters asks for the page with the name or the letter', async () => {
      const execute = answers(SearchFightersUseCase, null);

      await expect(searchFighters(null, 'a', 3)).resolves.toBeNull();
      expect(execute).toHaveBeenCalledWith({ name: null, letter: 'a', page: 3 });
    });

    it('findFighterByName asks who the name means', async () => {
      const nobody = { fighter: null, choices: [] };
      const execute = answers(FindFighterByNameUseCase, nobody);

      await expect(findFighterByName('Ana Alves')).resolves.toBe(nobody);
      expect(execute).toHaveBeenCalledWith({ name: 'Ana Alves' });
    });
  });

  describe('imports', () => {
    const body = { sent: 'by the data script' };

    it('importFightEvent stores the event and refreshes the public pages', async () => {
      const execute = answers(ImportFightEventUseCase, { fights: 12 });

      await expect(importFightEvent(body)).resolves.toEqual({ fights: 12 });
      expect(execute).toHaveBeenCalledWith(body);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('fights', { expire: 0 });
    });

    it('importFighterProfiles stores the profiles and refreshes the public pages', async () => {
      const execute = answers(ImportFighterProfilesUseCase, { fighters: 2, unknown: [7] });

      await expect(importFighterProfiles(body)).resolves.toEqual({ fighters: 2, unknown: [7] });
      expect(execute).toHaveBeenCalledWith(body);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('fights', { expire: 0 });
    });

    it('importFighterRatings replaces the ratings and refreshes the public pages', async () => {
      const stored = { fighters: 2, changes: 5, unknown: [] };
      const execute = answers(ImportFighterRatingsUseCase, stored);

      await expect(importFighterRatings(body)).resolves.toBe(stored);
      expect(execute).toHaveBeenCalledWith(body);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('fights', { expire: 0 });
    });

    it('refreshes nothing when the body is not what the import expects', async () => {
      await expect(importFightEvent(body)).rejects.toThrow();
      await expect(importFighterProfiles(body)).rejects.toThrow();
      await expect(importFighterRatings(body)).rejects.toThrow();
      expect(revalidateTag).not.toHaveBeenCalled();
    });
  });
});
