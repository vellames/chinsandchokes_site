import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { EventSummary } from '@/modules/fights';
import { UFC } from '@/modules/fights/testing/in-memory-fight-repository';
import { EventList, YearLinks } from './event-list';

const anEvent = (slug: string, name: string, date: string): EventSummary => ({
  slug,
  name,
  date,
  venue: null,
  city: null,
  promotion: UFC,
  fightCount: 12,
});

describe('EventList', () => {
  it('links each event to its page, with the day it happened', () => {
    render(
      <EventList
        events={[
          anEvent('ufc-328', 'UFC 328', '2026-05-09'),
          anEvent('ufc-327', 'UFC 327', '2026-04-11'),
        ]}
      />,
    );

    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/fights/ufc-328');
    expect(links[0]).toHaveTextContent('UFC 328');
    expect(links[0]).toHaveTextContent('May 9, 2026');
    expect(links[1]).toHaveAttribute('href', '/fights/ufc-327');
    expect(links[1]).toHaveTextContent('Apr 11, 2026');
  });

  it('shows an empty list without events', () => {
    render(<EventList events={[]} />);

    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });
});

describe('YearLinks', () => {
  it('links each year to its page', () => {
    render(<YearLinks years={['2026', '2025']} />);

    expect(screen.getByRole('list', { name: 'Events by year' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '2026' })).toHaveAttribute('href', '/fights/year/2026');
    expect(screen.getByRole('link', { name: '2025' })).toHaveAttribute('href', '/fights/year/2025');
  });

  it('marks no year when none is open', () => {
    render(<YearLinks years={['2026', '2025']} />);

    for (const link of screen.getAllByRole('link')) {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });

  it('marks only the year that is open', () => {
    render(<YearLinks years={['2026', '2025']} current="2025" />);

    expect(screen.getByRole('link', { name: '2025' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: '2026' })).not.toHaveAttribute('aria-current');
  });
});
