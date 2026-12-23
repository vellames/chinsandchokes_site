import { describe, expect, it } from 'vitest';
import { Article, type NewArticle } from './article';
import { PublishingError } from './managed-article';

const NOW = new Date('2026-12-08T12:00:00Z');
const input = (over: Partial<NewArticle> = {}): NewArticle => ({
  slug: 'gane-keeps-belt',
  title: 'Title',
  dek: 'Dek',
  body: 'Body',
  status: 'draft',
  featured: false,
  category: 'news',
  tags: [],
  videoOrientation: 'landscape',
  sources: [],
  ...over,
});

describe('Article.create', () => {
  it('gives each new article its own id and fills what was left out', () => {
    const one = Article.create(input(), NOW);
    const two = Article.create(input(), NOW);

    expect(one.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(one.id).not.toBe(two.id);
    expect(one.toData()).toMatchObject({ publishedAt: null, author: null, cover: null });
  });

  it('dates a published article without a date to now', () => {
    const sut = Article.create(input({ status: 'published' }), NOW);

    expect(sut.publishedAt).toEqual(NOW);
  });

  it('keeps an explicit (scheduled) publish date', () => {
    const at = new Date('2026-12-09T23:00:00Z');

    const sut = Article.create(input({ status: 'published', publishedAt: at }), NOW);

    expect(sut.publishedAt).toEqual(at);
  });
});

describe('Article.restore', () => {
  it('keeps the id and the data as stored', () => {
    const data = Article.create(input(), NOW).toData();

    const sut = Article.restore('00000000-0000-4000-8000-000000000001', data);

    expect(sut.id).toBe('00000000-0000-4000-8000-000000000001');
    expect(sut.toData()).toEqual(data);
  });
});

describe('Article.change', () => {
  it('changes only the fields given', () => {
    const sut = Article.create(input({ tags: [{ slug: 'ufc', name: null }] }), NOW);

    sut.change({ slug: 'new-slug' }, NOW);

    expect(sut.slug).toBe('new-slug');
    expect(sut.toData()).toMatchObject({ title: 'Title', tags: [{ slug: 'ufc', name: null }] });
  });

  it('dates a draft when it is published', () => {
    const sut = Article.create(input(), NOW);
    const later = new Date('2026-12-10T08:00:00Z');

    sut.change({ status: 'published' }, later);

    expect(sut.status).toBe('published');
    expect(sut.publishedAt).toEqual(later);
  });

  it('refuses an empty change', () => {
    const sut = Article.create(input(), NOW);

    expect(() => sut.change({}, NOW)).toThrow(PublishingError);
  });
});
