import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { type FighterProfile, getFighter } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import { aProfile } from '@/modules/fights/testing/in-memory-fight-repository';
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
  getFighter: vi.fn(),
}));

async function draw(fighter: FighterProfile | null) {
  vi.mocked(getFighter).mockResolvedValue(fighter);
  const image: unknown = await Image({
    params: Promise.resolve({ locale: 'en', slug: 'bia-braga' }),
  });
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return render(image.element);
}

const rated = () => [anAnalysed({ elo: { before: 1500, after: 1550 } })];

describe('picture of a shared fighter', () => {
  it('draws the name, the place in our ranking and the Elo of today', async () => {
    await draw(aProfile('Bia Braga', { rating: aRating(), fights: rated() }));

    expect(getFighter).toHaveBeenCalledWith('bia-braga');
    expect(screen.getByText('Bia Braga')).toBeInTheDocument();
    expect(screen.getByText('No. 3 at Lightweight, our ranking')).toBeInTheDocument();
    expect(screen.getByText('1600')).toBeInTheDocument();
    expect(screen.getByText('our Elo')).toBeInTheDocument();
  });

  it('draws the Elo of the last fight for someone who is not active', async () => {
    await draw(
      aProfile('Bia Braga', {
        rating: aRating({ active: false, divisionRank: null, division: 'Featherweight' }),
        fights: rated(),
      }),
    );

    expect(screen.getByText('Featherweight')).toBeInTheDocument();
    expect(screen.getByText('1550')).toBeInTheDocument();
    expect(screen.getByText('Elo at the last fight')).toBeInTheDocument();
  });

  it('draws the division of the fights and no number before the first ratings', async () => {
    await draw(aProfile('Bia Braga', { fights: [anAnalysed()] }));

    expect(screen.getByText('Lightweight')).toBeInTheDocument();
    expect(screen.queryByText(/Elo/)).not.toBeInTheDocument();
  });

  it('says only "Fighter" when we know nothing but the name', async () => {
    await draw(aProfile('Bia Braga'));

    expect(screen.getByText('Fighter')).toBeInTheDocument();
    expect(screen.getByText('Bia Braga')).toBeInTheDocument();
  });

  it('draws the name of the site for a fighter we do not have', async () => {
    await draw(null);

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
    expect(screen.getByText('From striking to grappling')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).toBe('Fighter name and Elo');
  });
});
