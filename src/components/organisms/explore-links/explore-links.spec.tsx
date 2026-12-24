import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { ExploreLinks } from './explore-links';

describe('ExploreLinks', () => {
  it('renders nothing without links', () => {
    const { container } = render(<ExploreLinks title="More about Alves" links={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows each link with its title and its note under the heading', () => {
    render(
      <ExploreLinks
        title="More about Alves"
        links={[
          { href: '/rankings/lightweight', title: 'Lightweight ranking', note: 'No. 3 today' },
          { href: '/records', title: 'Records', note: 'Peaks and upsets' },
        ]}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'More about Alves' })).toBeInTheDocument();
    const ranking = screen.getByRole('link', { name: /Lightweight ranking/ });
    expect(ranking).toHaveAttribute('href', '/rankings/lightweight');
    expect(ranking).toHaveTextContent('No. 3 today');
    const records = screen.getByRole('link', { name: /Records/ });
    expect(records).toHaveAttribute('href', '/records');
    expect(records).toHaveTextContent('Peaks and upsets');
  });

  it('puts no fighter beside a link that names none', () => {
    render(
      <ExploreLinks
        title="More"
        links={[{ href: '/records', title: 'Records', note: 'Peaks and upsets' }]}
      />,
    );

    expect(screen.queryByText('AA')).not.toBeInTheDocument();
  });

  it('puts one fighter beside a link about one fighter', () => {
    render(
      <ExploreLinks
        title="More"
        links={[
          {
            href: '/fighters/ana-alves',
            title: 'Ana Alves',
            note: 'Every fight',
            fighters: [aFighter('Ana Alves')],
          },
        ]}
      />,
    );

    expect(screen.getByText('AA')).toBeInTheDocument();
  });

  it('puts both fighters beside a link about a fight', () => {
    render(
      <ExploreLinks
        title="More"
        links={[
          {
            href: '/compare/ana-alves-vs-bia-braga',
            title: 'Alves vs. Braga',
            note: 'Side by side',
            fighters: [aFighter('Ana Alves'), aFighter('Bia Braga')],
          },
        ]}
      />,
    );

    expect(screen.getByText('AA')).toBeInTheDocument();
    expect(screen.getByText('BB')).toBeInTheDocument();
  });

  it('puts up to three fighters beside a link about a list', () => {
    render(
      <ExploreLinks
        title="More"
        links={[
          {
            href: '/rankings/lightweight',
            title: 'Lightweight ranking',
            note: 'All 52 fighters',
            fighters: [aFighter('Ana Alves'), aFighter('Bia Braga'), aFighter('Cia Costa')],
          },
        ]}
      />,
    );

    expect(screen.getByText('AA')).toBeInTheDocument();
    expect(screen.getByText('BB')).toBeInTheDocument();
    expect(screen.getByText('CC')).toBeInTheDocument();
  });
});
