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

async function draw(pair = 'ana-alves-vs-bia-braga') {
  const image: unknown = await Image({ params: Promise.resolve({ locale: 'en', pair }) });
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return render(image.element);
}

const rated = (name: string, elo: number) =>
  aProfile(name, {
    rating: aRating({ elo }),
    fights: [anAnalysed({ elo: { before: elo - 40, after: elo } })],
  });

/** The fighters we have, by address. */
const have = (...fighters: FighterProfile[]) =>
  vi
    .mocked(getFighter)
    .mockImplementation(async (slug) => fighters.find((f) => f.slug === slug) ?? null);

describe('picture of a shared comparison', () => {
  it('draws both names and the chance our Elo gives each one', async () => {
    have(rated('Ana Alves', 1700), rated('Bia Braga', 1500));

    await draw();

    expect(screen.getByText('Who our Elo favors')).toBeInTheDocument();
    expect(screen.getByText('Ana Alves vs. Bia Braga')).toBeInTheDocument();
    expect(screen.getByText('65%')).toBeInTheDocument();
    expect(screen.getByText('35%')).toBeInTheDocument();
  });

  it('draws them side by side when there is no chance to show', async () => {
    have(rated('Ana Alves', 1700), aProfile('Bia Braga'));

    await draw();

    expect(screen.getByText('Side by side')).toBeInTheDocument();
    expect(screen.getByText('Ana Alves vs. Bia Braga')).toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();
  });

  it('draws the name of the site when we do not have one of the two', async () => {
    have(rated('Ana Alves', 1700));

    await draw();

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('draws the name of the site for an address that is not a pair, without looking anyone up', async () => {
    have();

    await draw('ana-alves');

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
    expect(screen.getByText('From striking to grappling')).toBeInTheDocument();
    expect(getFighter).not.toHaveBeenCalled();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).toBe('Who our Elo favors');
  });
});
