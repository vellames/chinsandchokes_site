import { describe, expect, it, vi } from 'vitest';
import { listCategories } from '@/modules/publishing';
import { GET } from './route';

// apiHandler (the key check and the error mapping) has its own spec in the module.
vi.mock('@/modules/publishing', () => ({
  apiHandler: (run: (request: Request) => Promise<Response>) => run,
  listCategories: vi.fn(),
}));

describe('GET /api/v1/categories', () => {
  it('lists the sections an article can go in', async () => {
    const categories = [
      { slug: 'news', name: 'News', position: 0 },
      { slug: 'fight-iq', name: 'Fight IQ', position: 1 },
    ];
    vi.mocked(listCategories).mockResolvedValue(categories);

    const response = await GET(new Request('https://www.chinsandchokes.com/api/v1/categories'));

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ items: categories });
  });
});
