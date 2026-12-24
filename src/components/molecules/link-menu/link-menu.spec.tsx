import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinkMenu } from './link-menu';

describe('LinkMenu', () => {
  it('shows the open choice and keeps the others one click away, the open one marked', () => {
    render(
      <LinkMenu
        label="Division"
        links={[
          { href: '/eras/lightweight', label: 'Lightweight' },
          { href: '/eras/heavyweight', label: 'Heavyweight' },
        ]}
        current="/eras/heavyweight"
      />,
    );

    const nav = within(screen.getByRole('navigation', { name: 'Division' }));
    expect(nav.getByText('Heavyweight', { selector: 'summary *' })).toBeInTheDocument();
    expect(nav.getByRole('link', { name: 'Heavyweight', hidden: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(nav.getByRole('link', { name: 'Lightweight', hidden: true })).toHaveAttribute(
      'href',
      '/eras/lightweight',
    );
  });
});
