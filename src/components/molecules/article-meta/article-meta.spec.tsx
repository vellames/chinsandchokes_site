import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ArticleMeta } from './article-meta';

const publishedAt = new Date('2026-12-01T15:00:00Z');

describe('ArticleMeta', () => {
  it('shows the author, the date and the reading time', () => {
    render(<ArticleMeta publishedAt={publishedAt} readingMinutes={4} authorName="Alex Stone" />);

    expect(screen.getByText('Alex Stone')).toBeInTheDocument();
    expect(screen.getByText('Dec 1, 2026')).toHaveAttribute('datetime', '2026-12-01T15:00:00.000Z');
    expect(screen.getByText('4 min read')).toBeInTheDocument();
  });

  it.each([
    ['is not given', undefined],
    ['is unknown', null],
  ])('leaves the author out when it %s', (_, authorName) => {
    const { container } = render(
      <ArticleMeta publishedAt={publishedAt} readingMinutes={4} authorName={authorName} />,
    );

    expect(container).toHaveTextContent(/^Dec 1, 2026·4 min read$/);
  });

  it('shows the day in Eastern Time, where most readers are', () => {
    render(<ArticleMeta publishedAt={new Date('2026-12-01T03:00:00Z')} readingMinutes={1} />);

    expect(screen.getByText('Nov 30, 2026')).toBeInTheDocument();
  });

  it('takes extra classes', () => {
    const { container } = render(
      <ArticleMeta publishedAt={publishedAt} readingMinutes={4} className="mt-2" />,
    );

    expect(container.firstElementChild).toHaveClass('mt-2');
  });
});
