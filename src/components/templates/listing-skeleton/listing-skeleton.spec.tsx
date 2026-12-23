import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListingSkeleton } from './listing-skeleton';

describe('ListingSkeleton', () => {
  it('tells assistive technology the list is loading', () => {
    render(<ListingSkeleton />);

    expect(screen.getByLabelText('Loading')).toHaveAttribute('aria-busy', 'true');
  });

  it('holds the place of a title and six stories, with no text', () => {
    render(<ListingSkeleton />);

    const skeleton = screen.getByLabelText('Loading');
    expect(skeleton.querySelectorAll('.aspect-video')).toHaveLength(6);
    expect(skeleton).toHaveTextContent(/^$/);
  });
});
