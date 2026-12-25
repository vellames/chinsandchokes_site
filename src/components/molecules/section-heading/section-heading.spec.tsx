import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Link } from '@/components/atoms/link/link';
import { SectionHeading } from './section-heading';

describe('SectionHeading', () => {
  it('is a second-level heading', () => {
    render(<SectionHeading>Latest fights</SectionHeading>);

    expect(screen.getByRole('heading', { level: 2, name: 'Latest fights' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('shows an action next to the title, outside the heading', () => {
    render(
      <SectionHeading action={<Link href="/fights">All fights</Link>}>
        Latest fights
      </SectionHeading>,
    );

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/^Latest fights$/);
    expect(screen.getByRole('link', { name: 'All fights' })).toHaveAttribute('href', '/fights');
  });
});
