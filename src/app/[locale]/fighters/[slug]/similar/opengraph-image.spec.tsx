import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getFighter } from '@/modules/fights';
import { aProfile } from '@/modules/fights/testing/in-memory-fight-repository';
import { show } from '@/testing/drawing';
import Image, { alt, contentType, size } from './opengraph-image';

vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFighter: vi.fn(),
}));
const of = (slug: string) => Image({ params: Promise.resolve({ slug }) });

describe('picture of a shared link to /fighters/[slug]/similar', () => {
  it('asks the question of the page, and leaves the answer for it', async () => {
    vi.mocked(getFighter).mockResolvedValue(aProfile('Ana Alves'));

    show(await of('ana-alves'));

    expect(screen.getByText('Who fights like Ana Alves?')).toBeInTheDocument();
  });

  it('is the name of the site when there is no such page', async () => {
    vi.mocked(getFighter).mockResolvedValue(null);

    show(await of('nobody'));

    expect(screen.getByText('Chins & Chokes')).toBeInTheDocument();
  });

  it('is a PNG of the size of a shared link, with a text for who cannot see it', () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe('image/png');
    expect(alt).not.toBe('');
  });
});
