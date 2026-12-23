import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('says what is missing and what to do next', () => {
    render(
      <EmptyState title="No fights found">
        <p>Try another name.</p>
      </EmptyState>,
    );

    expect(screen.getByText('No fights found')).toBeInTheDocument();
    expect(screen.getByText('Try another name.')).toBeInTheDocument();
  });

  it('shows only the title when there is nothing to add', () => {
    render(<EmptyState title="No stories yet" />);

    const title = screen.getByText('No stories yet');
    expect(title.nextElementSibling).toBeNull();
  });

  it('keeps the brand mark out of what a screen reader says', () => {
    const { container } = render(<EmptyState title="No stories yet" />);

    expect(container.querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
