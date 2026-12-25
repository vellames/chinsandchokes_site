import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getGroupTables } from '@/modules/fights';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getGroupTables: vi.fn(),
}));

describe('picture of a shared link to /countries', () => {
  it('draws the top of the table of today', async () => {
    const first = { slug: 'first', name: 'The First', place: 1, points: 210, top: [] };
    vi.mocked(getGroupTables).mockResolvedValue({ asOf: null, today: [first], ever: [], all: [] });

    show(await Image());

    expect(getGroupTables).toHaveBeenCalledWith('country');
    expect(screen.getByText('The best UFC countries')).toBeInTheDocument();
    expect(screen.getByText('1 The First')).toBeInTheDocument();
    expect(screen.getByText('210 pts')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
