import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));

describe('picture of a shared link to /compare', () => {
  it('says what the page is', async () => {
    show(await Image());

    expect(screen.getByText('Compare two UFC fighters')).toBeInTheDocument();
    expect(screen.getByText('Who our Elo favors, side by side')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
