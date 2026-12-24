import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRankings, rating } from '@/modules/fights';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import Image, { alt, contentType, size } from './opengraph-image';

/** Stands in for next/og: keeps what it was asked to draw, so a spec can render it as HTML. */
const { Drawing } = vi.hoisted(() => ({
  Drawing: class {
    constructor(readonly element: ReactElement) {}
  },
}));
vi.mock('next/og', () => ({ ImageResponse: Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getRankings: vi.fn(),
}));

async function draw(list: string) {
  const image: unknown = await Image({ params: Promise.resolve({ locale: 'en', list }) });
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return render(image.element);
}

const LIGHTWEIGHTS = [
  'Ana Alves',
  'Bia Braga',
  'Cia Costa',
  'Dani Dias',
  'Eva Esteves',
  'Fabi Faria',
].map((name, i) =>
  aRanked(name, { elo: 2000 - 10 * i, divisionRank: i + 1, poundForPoundRank: i + 1 }),
);

describe('picture of a shared ranking', () => {
  beforeEach(() => {
    vi.mocked(getRankings).mockResolvedValue(rating.toRankings(LIGHTWEIGHTS, '2026-12-12'));
  });

  it('draws the top five of a division with their Elo', async () => {
    await draw('lightweight');

    expect(screen.getByText('Our UFC ranking, by Elo')).toBeInTheDocument();
    expect(screen.getByText('Lightweight')).toBeInTheDocument();
    expect(screen.getByText('1 Ana Alves')).toBeInTheDocument();
    expect(screen.getByText('2000')).toBeInTheDocument();
    expect(screen.getByText('5 Eva Esteves')).toBeInTheDocument();
    expect(screen.queryByText(/Fabi Faria/)).not.toBeInTheDocument();
  });

  it('draws a pound for pound list too', async () => {
    await draw('pound-for-pound');

    expect(screen.getByText("Men's pound for pound")).toBeInTheDocument();
    expect(screen.getByText('1 Ana Alves')).toBeInTheDocument();
  });

  it('draws the name of the site for a list we do not have', async () => {
    await draw('catchweight');

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('draws the name of the site before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    await draw('lightweight');

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
    expect(screen.getByText('From striking to grappling')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).toBe('The top of our ranking');
  });
});
