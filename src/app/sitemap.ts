import type { MetadataRoute } from 'next';
import { connection } from 'next/server';
import {
  getEras,
  getFighterIndex,
  getFightIndex,
  getGroupTables,
  getJudges,
  getRankings,
} from '@/modules/fights';
import { getLeagues } from '@/modules/leagues';
import { getArticleIndex, getNavigation } from '@/modules/news';
import { paths, siteUrl } from '@/lib/site';

/** Built per request from cached lists. Prerendered, it would keep the list from the last deploy. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [
    articles,
    categories,
    fights,
    fighters,
    rankings,
    countries,
    teams,
    eras,
    judges,
    leagues,
  ] = await Promise.all([
    getArticleIndex(),
    getNavigation(),
    getFightIndex(),
    getFighterIndex(),
    getRankings(),
    getGroupTables('country'),
    getGroupTables('team'),
    getEras(),
    getJudges(),
    getLeagues(),
  ]);
  const url = (path: string) => new URL(path, siteUrl()).toString();
  return [
    { url: url(paths.home()), changeFrequency: 'hourly', priority: 1 },
    { url: url(paths.latest()), changeFrequency: 'hourly', priority: 0.8 },
    { url: url(paths.fights()), changeFrequency: 'weekly', priority: 0.8 },
    { url: url(paths.fighters()), changeFrequency: 'weekly', priority: 0.7 },
    ...[
      paths.countries(),
      ...countries.all.map((c) => paths.country(c.slug)),
      paths.teams(),
      ...teams.all.map((t) => paths.team(t.slug)),
    ].map((path) => ({
      url: url(path),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { url: url(paths.records()), changeFrequency: 'weekly', priority: 0.7 },
    { url: url(paths.numbers()), changeFrequency: 'weekly', priority: 0.6 },
    ...[paths.eras(), ...eras.map((e) => paths.era(e.slug))].map((path) => ({
      url: url(path),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { url: url(paths.elo()), changeFrequency: 'monthly', priority: 0.6 },
    { url: url(paths.judge()), changeFrequency: 'monthly', priority: 0.6 },
    ...[paths.judges(), ...judges.judges.map((t) => paths.officialJudge(t.judge.slug))].map(
      (path) => ({ url: url(path), changeFrequency: 'weekly' as const, priority: 0.5 }),
    ),
    { url: url(paths.daily()), changeFrequency: 'daily', priority: 0.7 },
    ...[paths.closest(), paths.timeMachine(), paths.path()].map((path) => ({
      url: url(path),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { url: url(paths.imageCredits()), changeFrequency: 'monthly', priority: 0.2 },
    { url: url(paths.compare()), changeFrequency: 'weekly', priority: 0.7 },
    ...(rankings
      ? [
          paths.rankings(),
          ...[...rankings.poundForPound, ...rankings.divisions].map((t) => paths.ranking(t.slug)),
        ]
      : []
    ).map((path) => ({
      url: url(path),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...(leagues.length > 0
      ? [paths.leagues(), ...leagues.map((l) => paths.league(l.slug))]
      : []
    ).map((path) => ({ url: url(path), changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...[...new Set(fights.map((f) => f.eventSlug))].map((slug) => ({
      url: url(paths.fightEvent(slug)),
      priority: 0.6,
    })),
    ...fights.map((f) => ({
      url: url(paths.fight(f.eventSlug, f.slug)),
      lastModified: f.updatedAt,
      priority: 0.5,
    })),
    ...fighters.map((f) => ({
      url: url(paths.fighter(f.slug)),
      lastModified: f.updatedAt,
      priority: 0.6,
    })),
    ...categories.map((c) => ({
      url: url(paths.category(c.slug)),
      changeFrequency: 'daily' as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: url(paths.article(a.slug)),
      lastModified: a.updatedAt,
      priority: 0.7,
    })),
  ];
}
