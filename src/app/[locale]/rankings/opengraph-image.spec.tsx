import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getRankings } from '@/modules/fights';
import { toRankings } from '@/modules/fights/domain/rating';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRankings: vi.fn(),
}));

describe('picture of a shared link to /rankings', () => {
  it('draws the best at any weight with their Elo', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      toRankings([aRanked('Ana Alves', { elo: 2301 })], '2026-12-12'),
    );

    show(await Image());

    expect(screen.getByText("Who's the best in the UFC?")).toBeInTheDocument();
    expect(screen.getByText('1 Ana Alves')).toBeInTheDocument();
    expect(screen.getByText('2301')).toBeInTheDocument();
  });

  it('asks the question alone before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    show(await Image());

    expect(screen.getByText("Who's the best in the UFC?")).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
