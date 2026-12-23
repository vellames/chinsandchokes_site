import { beforeEach, describe, expect, it, vi } from 'vitest';
import { deleteArticle, getArticle, updateArticle } from '@/modules/publishing';
import { aPresentedArticle } from '@/modules/publishing/testing/presented-article';
import { DELETE, GET, PATCH } from './route';

// apiHandler (the key check and the error mapping) has its own spec in the module.
vi.mock('@/modules/publishing', () => ({
  apiHandler: <Args extends unknown[]>(
    run: (request: Request, ...args: Args) => Promise<Response>,
  ) => run,
  getArticle: vi.fn(),
  updateArticle: vi.fn(),
  deleteArticle: vi.fn(),
}));

const URL = 'https://www.chinsandchokes.com/api/v1/articles/gane-keeps-belt';
const context = { params: Promise.resolve({ slug: 'gane-keeps-belt' }) };

describe('/api/v1/articles/[slug]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET answers the article of the address, whatever its status', async () => {
    vi.mocked(getArticle).mockResolvedValue(aPresentedArticle());

    const response = await GET(new Request(URL), context);

    expect(getArticle).toHaveBeenCalledWith('gane-keeps-belt');
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      slug: 'gane-keeps-belt',
      status: 'draft',
      path: '/news/gane-keeps-belt',
    });
  });

  it('PATCH changes the article of the address with the body sent', async () => {
    vi.mocked(updateArticle).mockResolvedValue(aPresentedArticle({ title: 'New title' }));
    const request = new Request(URL, { method: 'PATCH', body: '{"title":"New title"}' });

    const response = await PATCH(request, context);

    expect(updateArticle).toHaveBeenCalledWith('gane-keeps-belt', request);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({ title: 'New title' });
  });

  it('DELETE removes the article of the address and answers with no content', async () => {
    const response = await DELETE(new Request(URL, { method: 'DELETE' }), context);

    expect(deleteArticle).toHaveBeenCalledWith('gane-keeps-belt');
    expect(response.status).toBe(204);
    expect(response.body).toBeNull();
  });
});
