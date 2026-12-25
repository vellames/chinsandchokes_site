import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));

describe('picture of a shared link to /compare/path', () => {
  it('says what the page is', async () => {
    show(await Image());

    expect(screen.getByText('Who beat someone who beat…')).toBeInTheDocument();
    expect(screen.getByText('A path between any two UFC fighters')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
