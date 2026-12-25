import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getNumbers } from '@/modules/fights';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getNumbers: vi.fn(),
}));

describe('picture of a shared link to /numbers', () => {
  const numbers = (same: number, total: number) => ({
    fights: total,
    since: null,
    years: [],
    divisions: [],
    elo: { bands: [], favorites: { same, total }, nights: 3 },
  });

  it('draws how often the fighter our Elo favored won', async () => {
    vi.mocked(getNumbers).mockResolvedValue(numbers(838, 1448));

    show(await Image());

    expect(screen.getByText('The UFC in numbers')).toBeInTheDocument();
    expect(screen.getByText('58%')).toBeInTheDocument();
    expect(screen.getByText('of our Elo favorites won')).toBeInTheDocument();
  });

  it('has no percentage before there is a fight to test', async () => {
    vi.mocked(getNumbers).mockResolvedValue(numbers(0, 0));

    show(await Image());

    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
