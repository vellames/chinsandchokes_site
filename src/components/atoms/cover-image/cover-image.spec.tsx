import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoverImage, CoverPlaceholder, VideoBadge } from './cover-image';

const images = (container: HTMLElement) => [...container.querySelectorAll('img')];

describe('CoverImage', () => {
  it('shows the whole cover over a decorative copy of itself', () => {
    const { container } = render(
      <CoverImage src="/covers/gane.jpg" alt="Gane with the belt" sizes="100vw" className="zoom" />,
    );

    const [backdrop, cover] = images(container);
    expect(images(container)).toHaveLength(2);
    expect(backdrop).toHaveAttribute('alt', '');
    expect(backdrop).toHaveClass('object-cover');
    expect(cover).toBe(screen.getByRole('img', { name: 'Gane with the belt' }));
    expect(cover).toHaveClass('object-contain', 'zoom');
  });

  it('sends a cover from a known host through the image optimizer', () => {
    render(
      <CoverImage
        src="https://store.public.blob.vercel-storage.com/covers/gane.jpg"
        alt="Gane"
        sizes="100vw"
      />,
    );

    const cover = screen.getByRole('img', { name: 'Gane' });
    expect(cover.getAttribute('src')).toContain('/_next/image?url=');
    expect(cover).toHaveAttribute('sizes', '100vw');
  });

  it('shows a cover from any other host as a plain lazy image', () => {
    const { container } = render(
      <CoverImage src="https://example.com/gane.jpg" alt="Gane" sizes="100vw" />,
    );

    expect(images(container)).toHaveLength(2);
    for (const image of images(container)) {
      expect(image).toHaveAttribute('src', 'https://example.com/gane.jpg');
      expect(image).toHaveAttribute('loading', 'lazy');
    }
  });

  it('loads a plain image right away when it has priority', () => {
    render(<CoverImage src="https://example.com/gane.jpg" alt="Gane" sizes="100vw" priority />);

    expect(screen.getByRole('img', { name: 'Gane' })).toHaveAttribute('loading', 'eager');
  });
});

describe('CoverPlaceholder', () => {
  it('shows the brand mark as decoration', () => {
    const { container } = render(<CoverPlaceholder />);

    const [mark] = images(container);
    expect(mark).toHaveAttribute('alt', '');
    expect(mark?.getAttribute('src')).toContain('mark.png');
  });
});

describe('VideoBadge', () => {
  it('says the story has a video, in lime', () => {
    render(<VideoBadge />);

    expect(screen.getByText('Video')).toHaveClass('bg-lime');
  });
});
