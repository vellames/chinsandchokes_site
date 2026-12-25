import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getLeagues } from '@/modules/leagues';
import { aLeague } from '@/modules/leagues/testing/league-fixtures';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/leagues'), async (importOriginal) => ({
  ...(await importOriginal()),
  getLeagues: vi.fn(),
}));
const of = (league: string) => Image({ params: Promise.resolve({ league }) });

describe('picture of a shared link to /leagues/[league]', () => {
  it('names the promotion, with no number: the Elo there needs its margin next to it', async () => {
    vi.mocked(getLeagues).mockResolvedValue([aLeague('PFL')]);

    show(await of('pfl'));

    expect(screen.getByText('The best of PFL')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getLeagues).mockResolvedValue([]);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
