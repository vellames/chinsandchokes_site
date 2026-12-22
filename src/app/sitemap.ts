import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getFighterIndex, getFightIndex } from "@/modules/fights";
import { getArticleIndex, getNavigation } from "@/modules/news";
import { paths, siteUrl } from "@/lib/site";

/** Built per request from cached lists. Prerendered, it would keep the list from the last deploy. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [articles, categories, fights, fighters] = await Promise.all([
    getArticleIndex(),
    getNavigation(),
    getFightIndex(),
    getFighterIndex(),
  ]);
  const url = (path: string) => new URL(path, siteUrl()).toString();
  return [
    { url: url(paths.home()), changeFrequency: "hourly", priority: 1 },
    { url: url(paths.latest()), changeFrequency: "hourly", priority: 0.8 },
    { url: url(paths.fights()), changeFrequency: "weekly", priority: 0.8 },
    { url: url(paths.fighters()), changeFrequency: "weekly", priority: 0.7 },
    ...[...new Set(fights.map((f) => f.eventSlug))].map((slug) => ({ url: url(paths.fightEvent(slug)), priority: 0.6 })),
    ...fights.map((f) => ({ url: url(paths.fight(f.eventSlug, f.slug)), lastModified: f.updatedAt, priority: 0.5 })),
    ...fighters.map((f) => ({ url: url(paths.fighter(f.slug)), lastModified: f.updatedAt, priority: 0.6 })),
    ...categories.map((c) => ({ url: url(paths.category(c.slug)), changeFrequency: "daily" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: url(paths.article(a.slug)), lastModified: a.updatedAt, priority: 0.7 })),
  ];
}
