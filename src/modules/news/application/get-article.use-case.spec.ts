import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetArticleUseCase } from './get-article.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');
const minutesAgo = (m: number) => new Date(NOW.getTime() - m * 60_000);

const makeSut = (articles: ReturnType<typeof anArticle>[] = []) =>
  new GetArticleUseCase(new InMemoryNewsRepository(articles), new FixedClock(NOW));

describe('GetArticleUseCase', () => {
  it('returns the article with related ones from the same category first', async () => {
    const article = anArticle({ category: { slug: 'bjj', name: 'BJJ' } });
    const sameCategory = anArticle({
      category: { slug: 'bjj', name: 'BJJ' },
      publishedAt: minutesAgo(100),
    });
    const other = anArticle({ publishedAt: minutesAgo(1) });
    const sut = makeSut([article, sameCategory, other]);

    const result = await sut.execute({ slug: article.slug });

    expect(result?.article.id).toBe(article.id);
    expect(result?.related.map((a) => a.id)).toEqual([sameCategory.id, other.id]);
  });

  it('returns null for drafts and malformed slugs', async () => {
    const draft = anArticle({ status: 'draft' });

    await expect(makeSut([draft]).execute({ slug: draft.slug })).resolves.toBeNull();
    await expect(makeSut().execute({ slug: 'Not A Slug' })).resolves.toBeNull();
  });
});
