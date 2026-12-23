import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { aDraft } from '../testing/article-inputs';
import { CreateArticleUseCase } from './create-article.use-case';
import { DeleteArticleUseCase } from './delete-article.use-case';

const NOW = new Date('2026-12-08T12:00:00Z');

describe('DeleteArticleUseCase', () => {
  it('deletes, then throws NOT_FOUND', async () => {
    const repository = new InMemoryPublishingRepository();
    await new CreateArticleUseCase(repository, new FixedClock(NOW)).execute(aDraft());
    const sut = new DeleteArticleUseCase(repository);

    await sut.execute({ slug: 'gane-keeps-belt' });

    await expect(repository.findBySlug('gane-keeps-belt')).resolves.toBeNull();
    await expect(sut.execute({ slug: 'gane-keeps-belt' })).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
  });
});
