import { beforeEach, describe, expect, it, vi } from 'vitest';
import { importFighterRatings } from '@/modules/fights';
import { jsonBody } from '@/modules/publishing';
import * as route from './route';

vi.mock('@/modules/fights', () => ({ importFighterRatings: vi.fn() }));
// apiHandler (the key check and the error mapping) has its own spec in the module.
vi.mock('@/modules/publishing', () => ({
  apiHandler: (run: (request: Request) => Promise<Response>) => run,
  jsonBody: vi.fn(),
}));

const URL = 'https://www.chinsandchokes.com/api/v1/ratings';

describe('/api/v1/ratings', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('PUT stores the body sent and answers what was stored', async () => {
    const body = { sent: 'ratings' };
    const stored = { fighters: 2, changes: 5, unknown: [] };
    vi.mocked(jsonBody).mockResolvedValue(body);
    vi.mocked(importFighterRatings).mockResolvedValue(stored);
    const request = new Request(URL, { method: 'PUT', body: JSON.stringify(body) });

    const response = await route.PUT(request);

    expect(jsonBody).toHaveBeenCalledWith(request);
    expect(importFighterRatings).toHaveBeenCalledWith(body);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(stored);
  });

  it('is write-only: the data is licensed, so nothing reads it back', () => {
    expect(Object.keys(route).filter((name) => name !== 'maxDuration')).toEqual(['PUT']);
  });

  it('may run for a minute: it replaces every rating at once', () => {
    expect(route.maxDuration).toBe(60);
  });
});
