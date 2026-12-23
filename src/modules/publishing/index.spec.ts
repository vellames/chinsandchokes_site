import { revalidateTag } from 'next/cache';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { checkApiKey } from '@/infra/auth/api-auth';
import { PublishingError, type PublishingErrorCode } from './domain/managed-article';
import {
  apiHandler,
  createArticle,
  deleteArticle,
  getArticle,
  jsonBody,
  listArticles,
  listCategories,
  updateArticle,
} from './index';
import type { InMemoryPublishingRepository } from './testing/in-memory-publishing-repository';

const made = vi.hoisted(() => ({
  repository: undefined as InMemoryPublishingRepository | undefined,
}));

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }));
vi.mock('@/infra/database/db', () => ({ db: vi.fn() }));
vi.mock('@/infra/auth/api-auth', () => ({ checkApiKey: vi.fn() }));
vi.mock('@/modules/news', () => ({ NEWS_CACHE_TAG: 'news' }));
// The composition root builds the Prisma adapter: here it gets the in-memory one, kept for the specs to look into.
vi.mock('./infra/prisma-publishing-repository', async () => {
  const { InMemoryPublishingRepository: InMemory } =
    await import('./testing/in-memory-publishing-repository');
  return {
    PrismaPublishingRepository: class extends InMemory {
      constructor() {
        super(['news', 'fight-iq']);
        made.repository = this;
      }
    },
  };
});

const URL = 'https://www.chinsandchokes.com/api/v1/articles';
const DRAFT = {
  slug: 'gane-keeps-belt',
  title: 'Title',
  dek: 'Dek',
  body: 'Body',
  category: 'news',
};

const send = (method: string, body: unknown) =>
  new Request(URL, { method, body: JSON.stringify(body) });

describe('publishing module', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    made.repository?.articles.clear();
  });

  describe('apiHandler', () => {
    const run = vi.fn<(request: Request, context: { id: number }) => Promise<Response>>();
    const handler = apiHandler(run);
    const request = new Request(URL, { headers: { authorization: 'Bearer cc_live_key' } });

    beforeEach(() => {
      vi.mocked(checkApiKey).mockReturnValue('ok');
      run.mockResolvedValue(Response.json({ ok: true }));
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('runs the route with the request and its context when the key is good', async () => {
      const response = await handler(request, { id: 7 });

      expect(checkApiKey).toHaveBeenCalledWith(request.headers);
      expect(run).toHaveBeenCalledWith(request, { id: 7 });
      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual({ ok: true });
    });

    it('does not exist while no key is configured', async () => {
      vi.mocked(checkApiKey).mockReturnValue('disabled');

      const response = await handler(request, { id: 7 });

      expect(response.status).toBe(404);
      await expect(response.text()).resolves.toBe('Not found');
      expect(run).not.toHaveBeenCalled();
    });

    it('refuses a missing or wrong key and says how to authenticate', async () => {
      vi.mocked(checkApiKey).mockReturnValue('denied');

      const response = await handler(request, { id: 7 });

      expect(response.status).toBe(401);
      expect(response.headers.get('WWW-Authenticate')).toBe('Bearer');
      await expect(response.json()).resolves.toEqual({
        error: { code: 'UNAUTHORIZED', message: 'Missing or invalid API key.' },
      });
      expect(run).not.toHaveBeenCalled();
    });

    it.each<[PublishingErrorCode, number]>([
      ['INVALID', 400],
      ['NOT_FOUND', 404],
      ['SLUG_TAKEN', 409],
      ['UNKNOWN_CATEGORY', 422],
      ['UNKNOWN_AUTHOR', 422],
    ])('answers a %s error with status %i, its code and its message', async (code, status) => {
      run.mockRejectedValue(new PublishingError(code, 'What went wrong.'));

      const response = await handler(request, { id: 7 });

      expect(response.status).toBe(status);
      await expect(response.json()).resolves.toEqual({
        error: { code, message: 'What went wrong.' },
      });
    });

    it('answers a validation error with 400 and the fields that failed', async () => {
      const invalid = z.object({ title: z.string() }).safeParse({ title: 1 });
      run.mockRejectedValue(invalid.error);

      const response = await handler(request, { id: 7 });

      expect(response.status).toBe(400);
      await expect(response.json()).resolves.toEqual({
        error: {
          code: 'INVALID',
          message: 'Invalid request.',
          issues: { formErrors: [], fieldErrors: { title: [expect.any(String)] } },
        },
      });
    });

    it('answers anything else with 500, logging the error without showing it', async () => {
      const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      const failure = new Error('connection refused at 10.0.0.1');
      run.mockRejectedValue(failure);

      const response = await handler(request, { id: 7 });

      expect(response.status).toBe(500);
      await expect(response.json()).resolves.toEqual({
        error: { code: 'INTERNAL', message: 'Unexpected error.' },
      });
      expect(log).toHaveBeenCalledWith('publishing API error', failure);
    });
  });

  describe('jsonBody', () => {
    it('reads the JSON of the request', async () => {
      await expect(jsonBody(send('POST', { a: 1 }))).resolves.toEqual({ a: 1 });
    });

    it('is an INVALID error when the body is not JSON', async () => {
      const request = new Request(URL, { method: 'POST', body: '{not json' });

      await expect(jsonBody(request)).rejects.toMatchObject({
        name: 'PublishingError',
        code: 'INVALID',
        message: 'The body must be valid JSON.',
      });
    });
  });

  describe('createArticle', () => {
    it('stores a draft from the body, answers it with its public path and refreshes the site', async () => {
      const article = await createArticle(send('POST', DRAFT));

      expect(article).toMatchObject({
        slug: 'gane-keeps-belt',
        status: 'draft',
        path: '/news/gane-keeps-belt',
      });
      expect(made.repository?.articles.size).toBe(1);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('news', { expire: 0 });
    });

    it('rejects a body the schema does not accept, storing and refreshing nothing', async () => {
      await expect(createArticle(send('POST', { ...DRAFT, slug: 'Not A Slug' }))).rejects.toThrow(
        z.ZodError,
      );
      expect(made.repository?.articles.size).toBe(0);
      expect(revalidateTag).not.toHaveBeenCalled();
    });

    it('does not refresh the site when the article cannot be stored', async () => {
      await expect(
        createArticle(send('POST', { ...DRAFT, category: 'nope' })),
      ).rejects.toMatchObject({ code: 'UNKNOWN_CATEGORY' });
      expect(revalidateTag).not.toHaveBeenCalled();
    });
  });

  describe('with an article stored', () => {
    beforeEach(async () => {
      await createArticle(send('POST', DRAFT));
      vi.mocked(revalidateTag).mockClear();
    });

    it('listArticles answers the page asked for in the query string, without refreshing', async () => {
      await createArticle(send('POST', { ...DRAFT, slug: 'second-story', category: 'fight-iq' }));
      vi.mocked(revalidateTag).mockClear();

      const page = await listArticles(new URLSearchParams('category=fight-iq&limit=5'));

      expect(page).toMatchObject({ total: 1, limit: 5, offset: 0 });
      expect(page.items).toEqual([
        expect.objectContaining({ slug: 'second-story', path: '/news/second-story' }),
      ]);
      expect(revalidateTag).not.toHaveBeenCalled();
    });

    it('listArticles rejects a query the schema does not accept', async () => {
      await expect(listArticles(new URLSearchParams('limit=0'))).rejects.toThrow(z.ZodError);
    });

    it('getArticle answers the article with its public path, without refreshing', async () => {
      await expect(getArticle('gane-keeps-belt')).resolves.toMatchObject({
        title: 'Title',
        path: '/news/gane-keeps-belt',
      });
      expect(revalidateTag).not.toHaveBeenCalled();
    });

    it('getArticle is a NOT_FOUND error for a slug nobody has', async () => {
      await expect(getArticle('nope')).rejects.toMatchObject({ code: 'NOT_FOUND' });
    });

    it('updateArticle changes only what the body sends and refreshes the site', async () => {
      const article = await updateArticle('gane-keeps-belt', send('PATCH', { title: 'New title' }));

      expect(article).toMatchObject({
        title: 'New title',
        dek: 'Dek',
        path: '/news/gane-keeps-belt',
      });
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('news', { expire: 0 });
    });

    it('updateArticle rejects an empty patch, refreshing nothing', async () => {
      await expect(updateArticle('gane-keeps-belt', send('PATCH', {}))).rejects.toThrow(z.ZodError);
      expect(revalidateTag).not.toHaveBeenCalled();
    });

    it('deleteArticle removes it for good and refreshes the site', async () => {
      await deleteArticle('gane-keeps-belt');

      expect(made.repository?.articles.size).toBe(0);
      expect(revalidateTag).toHaveBeenCalledExactlyOnceWith('news', { expire: 0 });
    });

    it('deleteArticle is a NOT_FOUND error for a slug nobody has, refreshing nothing', async () => {
      await expect(deleteArticle('nope')).rejects.toMatchObject({ code: 'NOT_FOUND' });
      expect(revalidateTag).not.toHaveBeenCalled();
    });
  });

  it('listCategories answers the sections an article can go in', async () => {
    await expect(listCategories()).resolves.toEqual([
      { slug: 'news', name: 'News', position: 0 },
      { slug: 'fight-iq', name: 'Fight Iq', position: 1 },
    ]);
  });
});
