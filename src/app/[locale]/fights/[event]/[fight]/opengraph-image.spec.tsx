import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getFight } from '@/modules/fights';
import { aFight, anElo } from '@/modules/fights/testing/in-memory-fight-repository';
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
  getFight: vi.fn(),
}));

async function draw(fight = 'alves-vs-braga') {
  const image: unknown = await Image({
    params: Promise.resolve({ locale: 'en', event: 'ufc-1', fight }),
  });
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return render(image.element);
}

describe('picture of a shared fight', () => {
  beforeEach(() => {
    vi.mocked(getFight).mockResolvedValue({
      fight: aFight({ elo: anElo([1700, 1640], [1500, 1560]) }),
      more: [],
    });
  });

  it('draws the event, the headline and the Elo the winner gained', async () => {
    await draw();

    expect(getFight).toHaveBeenCalledWith('ufc-1', 'alves-vs-braga');
    expect(screen.getByText(aFight().event.name)).toBeInTheDocument();
    expect(screen.getByText('Alves vs. Braga came down to one round')).toBeInTheDocument();
    expect(screen.getByText('+60')).toBeInTheDocument();
    expect(screen.getByText('Elo for Braga')).toBeInTheDocument();
  });

  it('draws the headline an editor wrote', async () => {
    vi.mocked(getFight).mockResolvedValue({
      fight: aFight({ headline: 'Braga takes it late' }),
      more: [],
    });

    await draw();

    expect(screen.getByText('Braga takes it late')).toBeInTheDocument();
  });

  it.each([
    ['our Elo did not count it', aFight()],
    [
      'nobody won',
      aFight({ method: 'draw', winner: null, elo: anElo([1700, 1690], [1500, 1510]) }),
    ],
    [
      "the winner's night is booked on another fight",
      aFight({ elo: { sides: { a: null, b: null }, why: null } }),
    ],
  ])('draws no number when %s', async (_, fight) => {
    vi.mocked(getFight).mockResolvedValue({ fight, more: [] });

    await draw();

    expect(screen.queryByText(/Elo for/)).not.toBeInTheDocument();
  });

  it('draws the name of the site for a fight we do not have', async () => {
    vi.mocked(getFight).mockResolvedValue(null);

    await draw('nope');

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
    expect(screen.getByText('From striking to grappling')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).toBe('The fight, round by round');
  });
});
