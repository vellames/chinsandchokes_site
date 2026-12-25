import sharp from 'sharp';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getDailyPhoto } from '@/modules/fights';
import { GET } from './route';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getDailyPhoto: vi.fn(),
}));

const get = (day: string, step: string) =>
  GET(new Request('http://localhost/x'), { params: Promise.resolve({ day, step }) });
const widthOf = async (response: Response) =>
  (await sharp(Buffer.from(await response.arrayBuffer())).metadata()).width;

describe('GET /api/daily/picture/[day]/[step]', () => {
  const fetched = vi.fn();
  beforeEach(async () => {
    const drawing = await sharp({
      create: { width: 640, height: 800, channels: 3, background: '#e7fc38' },
    })
      .webp()
      .toBuffer();
    fetched.mockImplementation(async () => new Response(new Uint8Array(drawing)));
    vi.stubGlobal('fetch', fetched);
    vi.mocked(getDailyPhoto).mockResolvedValue({
      url: '/fighters/secret-name.webp',
      author: 'A',
      license: 'CC',
      licenseUrl: null,
      sourceUrl: 'https://x',
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('sends a few squares of the drawing, more after each guess, and never its name', async () => {
    const [first, last] = [await get('2026-12-25', '0'), await get('2026-12-25', '5')];

    expect(first.headers.get('content-type')).toBe('image/png');
    expect(JSON.stringify([...first.headers])).not.toContain('secret-name');
    const [few, more] = [await widthOf(first), await widthOf(last)];
    expect(few).toBeLessThan(12);
    expect(more).toBeGreaterThan(few ?? 0);
    expect(more).toBeLessThan(50);
  });

  it.each([
    ['soon', '0'],
    ['2026-12-25', '6'],
    ['2026-12-25', '-1'],
    ['2026-12-25', 'x'],
  ])('has nothing at %s/%s', async (day, step) => {
    expect((await get(day, step)).status).toBe(404);
  });

  it('has nothing for a day with no game', async () => {
    vi.mocked(getDailyPhoto).mockResolvedValue(null);

    expect((await get('2027-01-01', '0')).status).toBe(404);
  });

  it('says so when the drawing cannot be read', async () => {
    fetched.mockResolvedValue(new Response('', { status: 500 }));

    expect((await get('2026-12-25', '0')).status).toBe(502);
  });
});
