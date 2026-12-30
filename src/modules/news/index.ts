import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/infra/database/db';
import { SystemClock } from '@/infra/system-clock';
import { GetArticleIndexUseCase } from './application/get-article-index.use-case';
import { GetArticleUseCase } from './application/get-article.use-case';
import { GetArticlesMentioningUseCase } from './application/get-articles-mentioning.use-case';
import { GetCategoryPageUseCase } from './application/get-category-page.use-case';
import { GetFeedUseCase } from './application/get-feed.use-case';
import { GetHomeUseCase } from './application/get-home.use-case';
import { GetLatestPageUseCase } from './application/get-latest-page.use-case';
import { GetNavigationUseCase } from './application/get-navigation.use-case';
import { GetTagPageUseCase } from './application/get-tag-page.use-case';
import { PrismaNewsRepository } from './infra/prisma-news-repository';

/**
 * Composition root of the news module + the cache boundary.
 *
 * Reads are cached ('use cache') with the `news` tag and the `minutes` profile: content typed
 * straight into the database shows up within about a minute, or at once via POST /api/revalidate.
 * Scheduled articles (publishedAt in the future) appear when the cache next refreshes.
 */
export const NEWS_CACHE_TAG = 'news';

function wire() {
  const repository = new PrismaNewsRepository(db());
  const clock = new SystemClock();
  return {
    getHome: new GetHomeUseCase(repository, clock),
    getLatestPage: new GetLatestPageUseCase(repository, clock),
    getCategoryPage: new GetCategoryPageUseCase(repository, clock),
    getTagPage: new GetTagPageUseCase(repository, clock),
    getArticle: new GetArticleUseCase(repository, clock),
    getArticlesMentioning: new GetArticlesMentioningUseCase(repository, clock),
    getNavigation: new GetNavigationUseCase(repository),
    getFeed: new GetFeedUseCase(repository, clock),
    getArticleIndex: new GetArticleIndexUseCase(repository, clock),
  };
}

let container: ReturnType<typeof wire> | undefined;
/** The only place that builds concrete classes; nothing connects until a use case runs. */
function news() {
  container ??= wire();
  return container;
}

function cached() {
  cacheLife('minutes');
  cacheTag(NEWS_CACHE_TAG);
}

export async function getHome() {
  'use cache';
  cached();
  return news().getHome.execute();
}

export async function getLatestPage(page: number) {
  'use cache';
  cached();
  return news().getLatestPage.execute({ page });
}

export async function getCategoryPage(slug: string, page: number) {
  'use cache';
  cached();
  return news().getCategoryPage.execute({ slug, page });
}

export async function getTagPage(slug: string, page: number) {
  'use cache';
  cached();
  return news().getTagPage.execute({ slug, page });
}

export async function getArticle(slug: string) {
  'use cache';
  cached();
  return news().getArticle.execute({ slug });
}

/**
 * The stories in a fighter's or a fight's page. For a day, like everything else there: a page lives as long as its
 * shortest read, and those pages are thousands, heavy to build and paid each time they are built. A story published
 * through the API still shows up at once; a scheduled or hand-typed one, within a day.
 */
export async function getArticlesMentioning(words: readonly string[]) {
  'use cache';
  cacheLife('days');
  cacheTag(NEWS_CACHE_TAG);
  return news().getArticlesMentioning.execute({ words });
}

export async function getNavigation() {
  'use cache';
  cached();
  return news().getNavigation.execute();
}

export async function getFeed() {
  'use cache';
  cached();
  return news().getFeed.execute();
}

export async function getArticleIndex() {
  'use cache';
  cached();
  return news().getArticleIndex.execute();
}

export type {
  Article,
  ArticleSummary,
  Category,
  CategoryRef,
  Source,
  TagRef,
  Video,
} from './domain/article';
