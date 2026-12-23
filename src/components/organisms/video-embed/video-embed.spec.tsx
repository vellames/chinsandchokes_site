import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VideoEmbed } from './video-embed';

describe('VideoEmbed', () => {
  it('plays the video from the YouTube domain that sets no cookies, under the title given', () => {
    render(
      <VideoEmbed
        video={{ youtubeId: 'dQw4w9WgXcQ', orientation: 'landscape' }}
        title="Gane keeps the belt"
      />,
    );

    const player = screen.getByTitle('Gane keeps the belt');
    expect(player).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1',
    );
    expect(player).toHaveAttribute('loading', 'lazy');
    expect(player).toHaveAttribute('allowfullscreen');
  });

  it('frames a regular video in 16:9', () => {
    render(<VideoEmbed video={{ youtubeId: 'abc', orientation: 'landscape' }} title="Video" />);

    expect(screen.getByTitle('Video').parentElement).toHaveClass('aspect-video');
  });

  it('frames a Short in 9:16, in a narrow column', () => {
    render(<VideoEmbed video={{ youtubeId: 'abc', orientation: 'portrait' }} title="Short" />);

    const frame = screen.getByTitle('Short').parentElement;
    expect(frame).toHaveClass('aspect-[9/16]');
    expect(frame).not.toHaveClass('aspect-video');
    expect(frame?.parentElement).toHaveClass('max-w-sm');
  });
});
