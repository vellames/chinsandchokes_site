import type { MetadataRoute } from 'next';
import {
  getEras,
  getFighterIndex,
  getFightEvents,
  getFightIndex,
  getGroupTables,
  getJudges,
  getRankings,
  getStyleIndex,
  matchups,
  yearsOf,
} from '@/modules/fights';
import { getLeagues } from '@/modules/leagues';
import { getArticleIndex, getNavigation } from '@/modules/news';
import { paths } from './site';

/** A page worth finding in a search. `path` has no language. */
export interface SearchPage extends Omit<MetadataRoute.Sitemap[number], 'url'> {
  readonly path: string;
  /** A story, or a list of them: they aren't translated. */
  readonly onlyEnglish?: true;
}

/** Any two fighters can be compared, millions of pages: only the best of each division, two by two, are listed. */
const COMPARED = 10;

/** Every page of the site that search engines should know, from cached lists. */
export async function searchPages(): Promise<SearchPage[]> {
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
    events,
    styles,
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
    getFightEvents(),
    getStyleIndex(),
  ]);
  return [
    { path: paths.home(), changeFrequency: 'hourly', priority: 1 },
    { path: paths.latest(), changeFrequency: 'hourly', priority: 0.8, onlyEnglish: true },
    { path: paths.fights(), changeFrequency: 'weekly', priority: 0.8 },
    { path: paths.fighters(), changeFrequency: 'weekly', priority: 0.7 },
    ...[
      paths.countries(),
      ...countries.all.map((c) => paths.country(c.slug)),
      paths.teams(),
      ...teams.all.map((t) => paths.team(t.slug)),
    ].map((path) => ({
      path,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { path: paths.records(), changeFrequency: 'weekly', priority: 0.7 },
    { path: paths.numbers(), changeFrequency: 'weekly', priority: 0.6 },
    ...[paths.eras(), ...eras.map((e) => paths.era(e.slug))].map((path) => ({
      path,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { path: paths.elo(), changeFrequency: 'monthly', priority: 0.6 },
    { path: paths.judge(), changeFrequency: 'monthly', priority: 0.6 },
    ...[paths.judges(), ...judges.judges.map((t) => paths.officialJudge(t.judge.slug))].map(
      (path) => ({ path, changeFrequency: 'weekly' as const, priority: 0.5 }),
    ),
    { path: paths.daily(), changeFrequency: 'daily', priority: 0.7 },
    ...[paths.closest(), paths.timeMachine(), paths.path()].map((path) => ({
      path,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    { path: paths.imageCredits(), changeFrequency: 'monthly', priority: 0.2 },
    { path: paths.compare(), changeFrequency: 'weekly', priority: 0.7 },
    ...(rankings
      ? [
          paths.rankings(),
          ...[...rankings.poundForPound, ...rankings.divisions].map((t) => paths.ranking(t.slug)),
        ]
      : []
    ).map((path) => ({
      path,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...(rankings?.divisions ?? [])
      .flatMap((table) => pairs(table.fighters.slice(0, COMPARED).map((f) => f.fighter.slug)))
      .map((path) => ({ path, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...(leagues.length > 0
      ? [paths.leagues(), ...leagues.map((l) => paths.league(l.slug))]
      : []
    ).map((path) => ({ path, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...yearsOf(events).map((year) => ({
      path: paths.fightYear(year),
      priority: 0.5,
    })),
    ...[...new Set(fights.map((f) => f.eventSlug))].map((slug) => ({
      path: paths.fightEvent(slug),
      priority: 0.6,
    })),
    ...fights.map((f) => ({
      path: paths.fight(f.eventSlug, f.slug),
      lastModified: f.updatedAt,
      priority: 0.5,
    })),
    ...fighters.map((f) => ({
      path: paths.fighter(f.slug),
      lastModified: f.updatedAt,
      priority: 0.6,
    })),
    ...styles.map((slug) => ({
      path: paths.similar(slug),
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    })),
    ...categories.map((c) => ({
      path: paths.category(c.slug),
      changeFrequency: 'daily' as const,
      priority: 0.6,
      onlyEnglish: true as const,
    })),
    ...articles.map((a) => ({
      path: paths.article(a.slug),
      lastModified: a.updatedAt,
      priority: 0.7,
      onlyEnglish: true as const,
    })),
  ];
}

const pairs = (slugs: readonly string[]) =>
  slugs.flatMap((a, i) => slugs.slice(i + 1).map((b) => paths.matchup(matchups.pairSlug(a, b))));
