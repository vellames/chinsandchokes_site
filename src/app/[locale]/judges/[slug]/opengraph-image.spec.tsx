import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getJudge } from '@/modules/fights';
import { A_FIELD, aTally } from '@/modules/fights/testing/judge-fixtures';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getJudge: vi.fn(),
}));
const of = (slug: string) => Image({ params: Promise.resolve({ slug }) });

describe('picture of a shared link to /judges/[slug]', () => {
  it('draws the judge and how often the others gave the round to the same fighter', async () => {
    const tally = aTally('Ann Abel', { peers: { same: 80, total: 100 } });
    vi.mocked(getJudge).mockResolvedValue({ tally, field: A_FIELD, split: [] });

    show(await of('ann-abel'));

    expect(screen.getByText('Ann Abel')).toBeInTheDocument();
    expect(screen.getByText(/^80(\.0)?%$/)).toBeInTheDocument();
    expect(screen.getByText('same as the other judges')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getJudge).mockResolvedValue(null);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
