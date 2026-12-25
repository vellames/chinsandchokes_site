import { cacheLife, cacheTag } from 'next/cache';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { UseCase } from '@/application/use-case';
import { GetArticleIndexUseCase } from './application/get-article-index.use-case';
import { GetArticleUseCase } from './application/get-article.use-case';
import { GetArticlesMentioningUseCase } from './application/get-articles-mentioning.use-case';
import { GetCategoryPageUseCase } from './application/get-category-page.use-case';
import { GetFeedUseCase } from './application/get-feed.use-case';
import { GetHomeUseCase } from './application/get-home.use-case';
import { GetLatestPageUseCase } from './application/get-latest-page.use-case';
import { GetNavigationUseCase } from './application/get-navigation.use-case';
import { GetTagPageUseCase } from './application/get-tag-page.use-case';
import {
  getArticle,
  getArticleIndex,
  getArticlesMentioning,
  getCategoryPage,
  getFeed,
  getHome,
  getLatestPage,
  getNavigation,
  getTagPage,
  NEWS_CACHE_TAG,
} from './index';
import { aPage, aSummary } from './testing/article-fixtures';

vi.mock('next/cache', () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));
vi.mock('@/infra/database/db', () => ({ db: vi.fn() }));

/** The use case answers `output`, so the spec sees what the module asked it and what it passed on. */
function answers<Input, Output>(useCase: { prototype: UseCase<Input, Output> }, output: Output) {
  return vi.spyOn(useCase.prototype, 'execute').mockImplementation(async () => output);
}

describe('news module', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('getHome answers the stories of the home page', async () => {
    const home = { lead: aSummary(), latest: [], hasMore: false };
    const execute = answers(GetHomeUseCase, home);

    await expect(getHome()).resolves.toBe(home);
    expect(execute).toHaveBeenCalledOnce();
  });

  it('getLatestPage asks for the page', async () => {
    const page = aPage([aSummary()]);
    const execute = answers(GetLatestPageUseCase, page);

    await expect(getLatestPage(2)).resolves.toBe(page);
    expect(execute).toHaveBeenCalledWith({ page: 2 });
  });

  it('getCategoryPage asks for the page of the section', async () => {
    const execute = answers(GetCategoryPageUseCase, null);

    await expect(getCategoryPage('fight-iq', 3)).resolves.toBeNull();
    expect(execute).toHaveBeenCalledWith({ slug: 'fight-iq', page: 3 });
  });

  it('getTagPage asks for the page of the topic', async () => {
    const execute = answers(GetTagPageUseCase, null);

    await expect(getTagPage('ciryl-gane', 4)).resolves.toBeNull();
    expect(execute).toHaveBeenCalledWith({ slug: 'ciryl-gane', page: 4 });
  });

  it('getArticle asks for the story of the slug', async () => {
    const execute = answers(GetArticleUseCase, null);

    await expect(getArticle('gane-keeps-belt')).resolves.toBeNull();
    expect(execute).toHaveBeenCalledWith({ slug: 'gane-keeps-belt' });
  });

  it('getArticlesMentioning asks for the stories with every word', async () => {
    const stories = [aSummary()];
    const execute = answers(GetArticlesMentioningUseCase, stories);

    await expect(getArticlesMentioning(['Gane', 'Aspinall'])).resolves.toBe(stories);
    expect(execute).toHaveBeenCalledWith({ words: ['Gane', 'Aspinall'] });
  });

  it('getNavigation answers the sections of the menu', async () => {
    const sections = [{ slug: 'news', name: 'News' }];
    const execute = answers(GetNavigationUseCase, sections);

    await expect(getNavigation()).resolves.toBe(sections);
    expect(execute).toHaveBeenCalledOnce();
  });

  it('getFeed answers the newest stories', async () => {
    const stories = [aSummary()];
    const execute = answers(GetFeedUseCase, stories);

    await expect(getFeed()).resolves.toBe(stories);
    expect(execute).toHaveBeenCalledOnce();
  });

  it('getArticleIndex answers every story for the sitemap', async () => {
    const index = [{ slug: 'gane-keeps-belt', updatedAt: new Date('2026-12-01T10:00:00Z') }];
    const execute = answers(GetArticleIndexUseCase, index);

    await expect(getArticleIndex()).resolves.toBe(index);
    expect(execute).toHaveBeenCalledOnce();
  });

  it('caches every read for minutes under the news tag', async () => {
    answers(GetFeedUseCase, []);

    await getFeed();

    expect(NEWS_CACHE_TAG).toBe('news');
    expect(cacheLife).toHaveBeenCalledWith('minutes');
    expect(cacheTag).toHaveBeenCalledWith('news');
  });

  it('keeps the stories of a fighter for hours, so those pages are not built again every minute', async () => {
    answers(GetArticlesMentioningUseCase, []);

    await getArticlesMentioning(['Islam Makhachev']);

    expect(cacheLife).toHaveBeenCalledExactlyOnceWith('hours');
    expect(cacheTag).toHaveBeenCalledWith('news');
  });
});
