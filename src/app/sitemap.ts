import type { MetadataRoute } from "next";
import { getFightEvents, getFightIndex } from "@/modules/fights";
import { getArticleIndex, getNavigation } from "@/modules/news";
import { paths, siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, categories, events, fights] = await Promise.all([
    getArticleIndex(),
    getNavigation(),
    getFightEvents(),
    getFightIndex(),
  ]);
  const url = (path: string) => new URL(path, siteUrl()).toString();
  return [
    { url: url(paths.home()), changeFrequency: "hourly", priority: 1 },
    { url: url(paths.latest()), changeFrequency: "hourly", priority: 0.8 },
    { url: url(paths.fights()), changeFrequency: "weekly", priority: 0.8 },
    ...events.map((e) => ({ url: url(paths.fightEvent(e.slug)), priority: 0.6 })),
    ...fights.map((f) => ({ url: url(paths.fight(f.eventSlug, f.slug)), lastModified: f.updatedAt, priority: 0.5 })),
    ...categories.map((c) => ({ url: url(paths.category(c.slug)), changeFrequency: "daily" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: url(paths.article(a.slug)), lastModified: a.updatedAt, priority: 0.7 })),
  ];
}
