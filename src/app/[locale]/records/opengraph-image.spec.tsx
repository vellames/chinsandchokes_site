import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getRecords } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRecords: vi.fn(),
}));

describe('picture of a shared link to /records', () => {
  it('draws the highest peaks', async () => {
    const peak = {
      fighter: aFighter('Ana Alves'),
      elo: 2105,
      date: '2025-03-08',
      eventName: 'UFC 0',
    };
    vi.mocked(getRecords).mockResolvedValue({ peaks: [peak], upsets: [], years: [] });

    show(await Image());

    expect(screen.getByText('The highest Elo ever')).toBeInTheDocument();
    expect(screen.getByText('1 Ana Alves')).toBeInTheDocument();
    expect(screen.getByText('2105')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
