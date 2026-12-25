import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getFightEvent } from '@/modules/fights';
import { aFight } from '@/modules/fights/testing/in-memory-fight-repository';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFightEvent: vi.fn(),
}));
const of = (event: string) => Image({ params: Promise.resolve({ event }) });

describe('picture of a shared link to /fights/[event]', () => {
  it('draws the event and its day', async () => {
    const fight = aFight();
    vi.mocked(getFightEvent).mockResolvedValue({
      event: { ...fight.event, date: '2026-05-09', fightCount: 1 },
      fights: [],
    });

    show(await of('ufc-1'));

    expect(screen.getByText(fight.event.name)).toBeInTheDocument();
    expect(screen.getByText('May 9, 2026, round by round')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getFightEvent).mockResolvedValue(null);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
