import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { aDraft } from '../testing/article-inputs';
import { listQuerySchema } from '../domain/article-input';
import { CreateArticleUseCase } from './create-article.use-case';
import { ListArticlesUseCase } from './list-articles.use-case';

const NOW = new Date('2026-12-08T12:00:00Z');

describe('ListArticlesUseCase', () => {
  it('lists with filters and paging', async () => {
    const repository = new InMemoryPublishingRepository(['news', 'fight-iq']);
    const create = new CreateArticleUseCase(repository, new FixedClock(NOW));
    await create.execute(aDraft({ slug: 'a', category: 'fight-iq' }));
    await create.execute(aDraft({ slug: 'b', status: 'published' }));
    await create.execute(aDraft({ slug: 'c', status: 'published' }));
    const sut = new ListArticlesUseCase(repository);

    const page = await sut.execute(listQuerySchema.parse({ status: 'published', limit: '1' }));
    const byCategory = await sut.execute(listQuerySchema.parse({ category: 'fight-iq' }));

    expect(page).toMatchObject({ total: 2, limit: 1, offset: 0 });
    expect(page.items).toHaveLength(1);
    expect(byCategory.items.map((a) => a.slug)).toEqual(['a']);
  });
});
