import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryPublishingRepository } from '../testing/in-memory-publishing-repository';
import { aDraft } from '../testing/article-inputs';
import { CreateArticleUseCase } from './create-article.use-case';
import { GetManagedArticleUseCase } from './get-managed-article.use-case';

const NOW = new Date('2026-12-08T12:00:00Z');

describe('GetManagedArticleUseCase', () => {
  it('reads an article back in any status', async () => {
    const repository = new InMemoryPublishingRepository();
    const created = await new CreateArticleUseCase(repository, new FixedClock(NOW)).execute(
      aDraft(),
    );
    const sut = new GetManagedArticleUseCase(repository);

    await expect(sut.execute({ slug: 'gane-keeps-belt' })).resolves.toMatchObject({
      id: created.id,
      status: 'draft',
    });
  });

  it('throws NOT_FOUND for an unknown slug', async () => {
    const sut = new GetManagedArticleUseCase(new InMemoryPublishingRepository());

    await expect(sut.execute({ slug: 'missing' })).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });
});
