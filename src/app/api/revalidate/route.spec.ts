import { revalidateTag } from 'next/cache';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { serverEnv } from '@/infra/config/env';
import { POST } from './route';

vi.mock('next/cache', () => ({ revalidateTag: vi.fn() }));
vi.mock('@/infra/config/env', () => ({ serverEnv: vi.fn() }));
vi.mock('@/modules/fights', () => ({ FIGHTS_CACHE_TAG: 'fights' }));
vi.mock('@/modules/leagues', () => ({ LEAGUES_CACHE_TAG: 'leagues' }));
vi.mock('@/modules/news', () => ({ NEWS_CACHE_TAG: 'news' }));

const SECRET = 'a-secret-of-16-chars-or-more';
const URL = 'https://www.chinsandchokes.com/api/revalidate';

const post = (authorization?: string) =>
  POST(new Request(URL, { method: 'POST', headers: authorization ? { authorization } : {} }));

const configure = (secret?: string) => {
  vi.mocked(serverEnv).mockReturnValue({
    databaseUrl: 'postgres://localhost/test',
    REVALIDATE_SECRET: secret,
  });
};

describe('POST /api/revalidate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    configure(SECRET);
  });

  it('refreshes the news and the fights for the right secret', async () => {
    const response = await post(`Bearer ${SECRET}`);

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ revalidated: true });
    expect(revalidateTag).toHaveBeenCalledWith('news', 'max');
    expect(revalidateTag).toHaveBeenCalledWith('fights', 'max');
    expect(revalidateTag).toHaveBeenCalledWith('leagues', 'max');
  });

  it('does not exist while no secret is configured', async () => {
    configure(undefined);

    const response = await post(`Bearer ${SECRET}`);

    expect(response.status).toBe(404);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it.each([
    ['no header', undefined],
    ['a wrong secret of the same length', `Bearer ${'x'.repeat(SECRET.length)}`],
    ['a wrong secret of another length', 'Bearer nope'],
    ['an empty secret', 'Bearer '],
  ])('refuses %s and refreshes nothing', async (_case, authorization) => {
    const response = await post(authorization);

    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toEqual({ error: 'UNAUTHORIZED' });
    expect(revalidateTag).not.toHaveBeenCalled();
  });
});
