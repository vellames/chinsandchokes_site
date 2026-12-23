import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { InMemoryNewsRepository, anArticle } from '../testing/in-memory-news-repository';
import { GetArticlesMentioningUseCase } from './get-articles-mentioning.use-case';

const NOW = new Date('2026-11-22T12:00:00Z');

describe('GetArticlesMentioningUseCase', () => {
  it('wants every word, in the title or the body', async () => {
    const both = anArticle({ title: 'Chimaev lost the belt', body: 'Strickland took it.' });
    const one = anArticle({ title: 'Chimaev speaks' });
    const draft = anArticle({ title: 'Chimaev and Strickland', status: 'draft' });
    const sut = new GetArticlesMentioningUseCase(
      new InMemoryNewsRepository([both, one, draft]),
      new FixedClock(NOW),
    );

    const found = await sut.execute({ words: ['strickland', 'chimaev'] });

    expect(found.map((a) => a.id)).toEqual([both.id]);
    await expect(sut.execute({ words: [] })).resolves.toEqual([]);
  });
});
