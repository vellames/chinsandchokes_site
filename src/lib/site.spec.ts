import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { newsSections, pageUrl, paths, site, siteUrl } from './site';

describe('site', () => {
  it('names the site and shows times in Eastern Time', () => {
    expect(site.name).toBe('Chins & Chokes');
    expect(site.timeZone).toBe('America/New_York');
  });

  it('lists the social profiles, all of @chinsandchokes', () => {
    expect(site.socials.map((s) => s.label)).toEqual(['Instagram', 'YouTube', 'TikTok']);
    expect(site.socials.every((s) => s.href.endsWith('chinsandchokes'))).toBe(true);
  });
});

describe('siteUrl', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', undefined);
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('is the address set by hand when there is one', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.chinsandchokes.com');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'chinsandchokes-site.vercel.app');

    expect(siteUrl().href).toBe('https://www.chinsandchokes.com/');
  });

  it("is Vercel's production host, over https, when none is set by hand", () => {
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'chinsandchokes-site.vercel.app');

    expect(siteUrl().href).toBe('https://chinsandchokes-site.vercel.app/');
  });

  it('is the local server when neither is set', () => {
    expect(siteUrl().href).toBe('http://localhost:3000/');
  });
});

describe('paths', () => {
  it.each([
    [paths.home(), '/'],
    [paths.latest(), '/news'],
    [paths.article('gane-keeps-belt'), '/news/gane-keeps-belt'],
    [paths.category('fight-iq'), '/category/fight-iq'],
    [paths.tag('ciryl-gane'), '/tag/ciryl-gane'],
    [paths.fights(), '/fights'],
    [paths.fightEvent('ufc-325'), '/fights/ufc-325'],
    [paths.fightYear('2026'), '/fights/year/2026'],
    [paths.fight('ufc-325', 'alves-vs-braga'), '/fights/ufc-325/alves-vs-braga'],
    [paths.fighters(), '/fighters'],
    [paths.fighter('ana-alves'), '/fighters/ana-alves'],
    [paths.countries(), '/countries'],
    [paths.country('brazil'), '/countries/brazil'],
    [paths.teams(), '/teams'],
    [paths.team('nova-uniao'), '/teams/nova-uniao'],
    [paths.compare(), '/compare'],
    [paths.matchup('ana-alves-vs-bia-braga'), '/compare/ana-alves-vs-bia-braga'],
    [paths.records(), '/records'],
    [paths.numbers(), '/numbers'],
    [paths.judge(), '/ai-judge'],
    [paths.elo(), '/elo'],
    [paths.judges(), '/judges'],
    [paths.officialJudge('ann-abel'), '/judges/ann-abel'],
    [paths.imageCredits(), '/image-credits'],
    [paths.rankings(), '/rankings'],
    [paths.ranking('lightweight'), '/rankings/lightweight'],
    [paths.similar('ana-alves'), '/fighters/ana-alves/similar'],
    [paths.similar('ana-alves', true), '/fighters/ana-alves/similar?list=everyone'],
    [paths.daily(), '/daily'],
    [paths.dailyPicture('2026-12-25', 3), '/api/daily/picture/2026-12-25/3'],
    [paths.closest(), '/closest-fights'],
    [paths.closest('titles'), '/closest-fights?show=titles'],
    [paths.path(), '/compare/path'],
    [paths.path('matt-serra', 'jon-jones'), '/compare/path?from=matt-serra&to=jon-jones'],
    [paths.timeMachine(), '/rankings/time-machine'],
    [
      paths.timeMachine('2020-07-09', 'lightweight'),
      '/rankings/time-machine?day=2020-07-09&division=lightweight',
    ],
    [paths.feed(), '/feed.xml'],
  ])('%s', (path, expected) => {
    expect(path).toBe(expected);
  });

  it('adds the page number to a list only after the first page', () => {
    expect(paths.latest(1)).toBe('/news');
    expect(paths.latest(2)).toBe('/news?page=2');
    expect(paths.category('fight-iq', 1)).toBe('/category/fight-iq');
    expect(paths.category('fight-iq', 3)).toBe('/category/fight-iq?page=3');
    expect(paths.tag('ciryl-gane', 1)).toBe('/tag/ciryl-gane');
    expect(paths.tag('ciryl-gane', 4)).toBe('/tag/ciryl-gane?page=4');
  });
});

describe('newsSections', () => {
  it('puts the latest stories first, then each section', () => {
    expect(newsSections([{ slug: 'fight-iq', name: 'Fight IQ' }], 'Latest')).toEqual([
      { href: '/news', label: 'Latest' },
      { href: '/category/fight-iq', label: 'Fight IQ' },
    ]);
  });

  it('is only the latest stories when there is no section', () => {
    expect(newsSections([], 'Latest')).toEqual([{ href: '/news', label: 'Latest' }]);
  });
});

describe('pageUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('is the whole address, in the language of the page', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://www.chinsandchokes.com');

    expect(pageUrl('en', '/elo')).toBe('https://www.chinsandchokes.com/elo');
    expect(pageUrl('pt', '/elo')).toBe('https://www.chinsandchokes.com/pt/elo');
  });
});
