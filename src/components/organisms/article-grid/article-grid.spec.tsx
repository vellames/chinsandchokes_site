import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { ArticleGrid } from './article-grid';

describe('ArticleGrid', () => {
  it('shows one card per story, each linking to its page, in the order given', () => {
    const articles = [
      aSummary(),
      aSummary({
        id: '22222222-2222-4222-8222-222222222222',
        slug: 'yan-is-back',
        title: 'Yan is back',
        dek: 'Three rounds in Abu Dhabi.',
      }),
    ];

    render(<ArticleGrid articles={articles} />);

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Gane keeps the belt', 'Yan is back']);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/news/gane-keeps-belt',
      '/news/yan-is-back',
    ]);
    expect(screen.getByText('Three rounds in Abu Dhabi.')).toBeInTheDocument();
  });

  it('shows no card without stories', () => {
    render(<ArticleGrid articles={[]} />);

    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
