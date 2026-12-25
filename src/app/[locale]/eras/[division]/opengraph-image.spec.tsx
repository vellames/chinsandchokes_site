import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getEras } from '@/modules/fights';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
}));
const of = (division: string) => Image({ params: Promise.resolve({ division }) });

describe('picture of a shared link to /eras/[division]', () => {
  it('draws the longest runs first', async () => {
    const reigns = [
      { fighter: aFighter('Ana Alves'), from: 2015, to: 2015, years: 1 },
      { fighter: aFighter('Bia Braga'), from: 2016, to: 2019, years: 4 },
    ];
    vi.mocked(getEras).mockResolvedValue([anEraDivision({ reigns })]);

    show(await of('lightweight'));

    expect(screen.getByText('Who ruled Lightweight?')).toBeInTheDocument();
    expect(screen.getByText('1 Bia Braga')).toBeInTheDocument();
    expect(screen.getByText('4 years')).toBeInTheDocument();
    expect(screen.getByText('1 year')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getEras).mockResolvedValue([]);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
