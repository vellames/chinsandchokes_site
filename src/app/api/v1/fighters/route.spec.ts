import { beforeEach, describe, expect, it, vi } from 'vitest';
import { importFighterProfiles } from '@/modules/fights';
import { jsonBody } from '@/modules/publishing';
import * as route from './route';

vi.mock('@/modules/fights', () => ({ importFighterProfiles: vi.fn() }));
// apiHandler (the key check and the error mapping) has its own spec in the module.
vi.mock('@/modules/publishing', () => ({
  apiHandler: (run: (request: Request) => Promise<Response>) => run,
  jsonBody: vi.fn(),
}));

const URL = 'https://www.chinsandchokes.com/api/v1/fighters';

describe('/api/v1/fighters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('PUT stores the body sent and answers what was stored', async () => {
    const body = { sent: 'profiles' };
    const stored = { fighters: 2, unknown: [] };
    vi.mocked(jsonBody).mockResolvedValue(body);
    vi.mocked(importFighterProfiles).mockResolvedValue(stored);
    const request = new Request(URL, { method: 'PUT', body: JSON.stringify(body) });

    const response = await route.PUT(request);

    expect(jsonBody).toHaveBeenCalledWith(request);
    expect(importFighterProfiles).toHaveBeenCalledWith(body);
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual(stored);
  });

  it('is write-only: the data is licensed, so nothing reads it back', () => {
    expect(Object.keys(route)).toEqual(['PUT']);
  });
});
