import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getGroup } from '@/modules/fights';
import { aGroupView, aRated } from '@/modules/fights/testing/group-fixtures';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroup: vi.fn(),
}));
const of = (slug: string) => Image({ params: Promise.resolve({ slug }) });

describe('picture of a shared link to /countries/[slug]', () => {
  const list = (...names: string[]) => ({
    ranked: [],
    best: names.map((name) => aRated(name)),
    total: names.length,
  });

  it('draws the best men, with the highest Elo of each', async () => {
    const view = aGroupView({ men: list('Jo One'), women: list('Lia Lima') });
    vi.mocked(getGroup).mockResolvedValue(view);

    show(await of('some-place'));

    expect(screen.getByText(view.name)).toBeInTheDocument();
    expect(screen.getByText('1 Jo One')).toBeInTheDocument();
    expect(screen.queryByText(/Lia Lima/)).not.toBeInTheDocument();
  });

  it('draws the best women where there are no men', async () => {
    vi.mocked(getGroup).mockResolvedValue(aGroupView({ men: list(), women: list('Lia Lima') }));

    show(await of('some-place'));

    expect(screen.getByText('1 Lia Lima')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getGroup).mockResolvedValue(null);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
