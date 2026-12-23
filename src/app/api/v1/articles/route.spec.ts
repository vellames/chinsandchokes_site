import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createArticle, listArticles } from '@/modules/publishing';
import { aPresentedArticle } from '@/modules/publishing/testing/presented-article';
import { GET, POST } from './route';

// apiHandler (the key check and the error mapping) has its own spec in the module.
vi.mock('@/modules/publishing', () => ({
  apiHandler: (run: (request: Request) => Promise<Response>) => run,
  listArticles: vi.fn(),
  createArticle: vi.fn(),
}));

const URL = 'https://www.chinsandchokes.com/api/v1/articles';

describe('/api/v1/articles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET lists with the filters of the query string', async () => {
    const page = { items: [], total: 0, limit: 20, offset: 0 };
    vi.mocked(listArticles).mockResolvedValue(page);

    const response = await GET(new Request(`${URL}?status=draft&limit=5`));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(page);
    const params = vi.mocked(listArticles).mock.calls[0]?.[0];
    expect(Object.fromEntries(params ?? [])).toEqual({ status: 'draft', limit: '5' });
  });

  it('POST creates and answers 201 with where the article is', async () => {
    const article = aPresentedArticle();
    vi.mocked(createArticle).mockResolvedValue(article);
    const request = new Request(URL, { method: 'POST', body: '{}' });

    const response = await POST(request);

    expect(createArticle).toHaveBeenCalledWith(request);
    expect(response.status).toBe(201);
    expect(response.headers.get('Location')).toBe('/api/v1/articles/gane-keeps-belt');
    await expect(response.json()).resolves.toMatchObject({
      slug: 'gane-keeps-belt',
      title: 'Title',
    });
  });
});
