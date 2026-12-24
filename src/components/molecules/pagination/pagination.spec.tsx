import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { Pagination } from './pagination';

const href = (page: number) => `/news?page=${page}`;

describe('Pagination', () => {
  it('renders nothing when there is one page', () => {
    const { container } = render(<Pagination page={1} pageCount={1} href={href} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('links to the pages around the current one', () => {
    render(<Pagination page={2} pageCount={3} href={href} />);

    expect(screen.getByRole('navigation', { name: 'Pagination' })).toHaveTextContent('Page 2 of 3');
    expect(screen.getByRole('link', { name: '← Newer' })).toHaveAttribute('href', '/news?page=1');
    expect(screen.getByRole('link', { name: 'Older →' })).toHaveAttribute('href', '/news?page=3');
  });

  it('has no link past either end', () => {
    const { rerender } = render(<Pagination page={1} pageCount={2} href={href} />);
    expect(screen.queryByRole('link', { name: /Newer/ })).not.toBeInTheDocument();

    rerender(<Pagination page={2} pageCount={2} href={href} />);
    expect(screen.queryByRole('link', { name: /Older/ })).not.toBeInTheDocument();
  });

  it('takes other labels', () => {
    render(<Pagination page={2} pageCount={3} href={href} labels={['Back', 'More']} />);

    expect(screen.getByRole('link', { name: '← Back' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'More →' })).toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', () => {
    testLocale.set('pt');
    const t = MESSAGES.pt.parts.pagination;

    render(<Pagination page={2} pageCount={3} href={href} />);

    expect(screen.getByRole('navigation', { name: t.label })).toHaveTextContent(t.pageOf(2, 3));
    expect(screen.getByRole('link', { name: `← ${t.newer}` })).toBeInTheDocument();
  });
});
