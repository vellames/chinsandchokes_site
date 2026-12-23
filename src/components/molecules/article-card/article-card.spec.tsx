import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { ArticleCard } from './article-card';

const cover = { url: '/covers/gane.jpg', alt: 'Gane with the belt', credit: null };
const video = { youtubeId: 'dQw4w9WgXcQ', orientation: 'portrait' } as const;

describe('ArticleCard', () => {
  it('shows the story with its section, summary, author, date and reading time', () => {
    render(<ArticleCard article={aSummary({ authorName: 'Alex Stone' })} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Gane keeps the belt' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'Gane keeps the belt' })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(screen.getByText('News')).toBeInTheDocument();
    expect(screen.getByText('A split decision in Paris.')).toBeInTheDocument();
    expect(screen.getByText('Alex Stone')).toBeInTheDocument();
    expect(screen.getByText('Dec 1, 2026')).toBeInTheDocument();
    expect(screen.getByText('2 min read')).toBeInTheDocument();
  });

  it('shows the cover with its description', () => {
    render(<ArticleCard article={aSummary({ cover })} />);

    expect(screen.getByRole('img', { name: 'Gane with the belt' })).toBeInTheDocument();
  });

  it('shows the brand mark when the story has no cover', () => {
    const { container } = render(<ArticleCard article={aSummary()} />);

    expect(container.querySelector('img')?.getAttribute('src')).toContain('mark.png');
  });

  it('marks a story that has a video', () => {
    const { rerender } = render(<ArticleCard article={aSummary({ video })} />);
    expect(screen.getByText('Video')).toBeInTheDocument();

    rerender(<ArticleCard article={aSummary()} />);
    expect(screen.queryByText('Video')).not.toBeInTheDocument();
  });

  describe('compact', () => {
    it('keeps the headline, the section and the date, without summary, author or video mark', () => {
      render(
        <ArticleCard variant="compact" article={aSummary({ authorName: 'Alex Stone', video })} />,
      );

      expect(screen.getByRole('link', { name: 'Gane keeps the belt' })).toHaveAttribute(
        'href',
        '/news/gane-keeps-belt',
      );
      expect(screen.getByText('News')).toBeInTheDocument();
      expect(screen.getByText('Dec 1, 2026')).toBeInTheDocument();
      expect(screen.getByText('2 min read')).toBeInTheDocument();
      expect(screen.queryByText('A split decision in Paris.')).not.toBeInTheDocument();
      expect(screen.queryByText('Alex Stone')).not.toBeInTheDocument();
      expect(screen.queryByText('Video')).not.toBeInTheDocument();
    });

    it('shows the cover, or the brand mark without one', () => {
      const { container, rerender } = render(
        <ArticleCard variant="compact" article={aSummary({ cover })} />,
      );
      expect(screen.getByRole('img', { name: 'Gane with the belt' })).toBeInTheDocument();

      rerender(<ArticleCard variant="compact" article={aSummary()} />);
      expect(container.querySelector('img')?.getAttribute('src')).toContain('mark.png');
    });
  });
});
