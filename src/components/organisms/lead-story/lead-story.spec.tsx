import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { LeadStory } from './lead-story';

describe('LeadStory', () => {
  it('shows the headline as the link to the story, with its section, dek and date', () => {
    render(<LeadStory article={aSummary({ authorName: 'Alex Reyes' })} />);

    const headline = screen.getByRole('heading', { level: 1, name: 'Gane keeps the belt' });
    expect(screen.getByRole('link', { name: 'Gane keeps the belt' })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(headline).toContainElement(screen.getByRole('link'));
    expect(screen.getByText('News')).toBeInTheDocument();
    expect(screen.getByText('A split decision in Paris.')).toBeInTheDocument();
    expect(screen.getByText('Alex Reyes')).toBeInTheDocument();
    expect(screen.getByText('Dec 1, 2026')).toBeInTheDocument();
    expect(screen.getByText('2 min read')).toBeInTheDocument();
  });

  it('shows the cover with its description', () => {
    const cover = {
      url: 'https://example.com/covers/gane.jpg',
      alt: 'Gane with the belt',
      credit: null,
    };

    render(<LeadStory article={aSummary({ cover })} />);

    expect(screen.getByRole('img', { name: 'Gane with the belt' })).toHaveAttribute(
      'src',
      expect.stringContaining('gane.jpg'),
    );
  });

  it('has no picture to describe when the story has no cover', () => {
    render(<LeadStory article={aSummary({ cover: null })} />);

    expect(screen.queryByRole('img', { name: /./ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Gane keeps the belt' })).toBeInTheDocument();
  });
});
