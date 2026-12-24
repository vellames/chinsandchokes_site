import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { aStint } from '@/modules/fights/testing/fighter-fixtures';
import { TeamHistory } from './team-history';

const NOVA = {
  ...aStint('Nova União', { from: 2012, to: 2019, current: false }),
  slug: 'nova-uniao',
};
const ATT = { ...aStint('American Top Team', { from: 2020 }), slug: null };
const UNDATED = { ...aStint('Chute Boxe', { from: null, current: false }), slug: 'chute-boxe' };

describe('TeamHistory', () => {
  it('renders nothing when we have no years for any gym', () => {
    const { container } = render(<TeamHistory stays={[UNDATED]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('lists the gyms we have years for, newest first', () => {
    render(<TeamHistory stays={[NOVA, ATT]} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Teams over the years' })).toBeVisible();
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'American Top TeamSince 2020',
      'Nova União2012 to 2019',
    ]);
  });

  it('links a gym only when it has a page', () => {
    render(<TeamHistory stays={[NOVA, ATT]} />);

    expect(screen.getByRole('link', { name: 'Nova União' })).toHaveAttribute(
      'href',
      '/teams/nova-uniao',
    );
    expect(screen.queryByRole('link', { name: 'American Top Team' })).not.toBeInTheDocument();
  });

  it('names the gyms with no years in one line, outside the list', () => {
    const other = { ...aStint('Team Alpha Male', { from: null, current: false }), slug: null };

    render(<TeamHistory stays={[NOVA, UNDATED, other]} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(
      screen.getByText('Also listed, with no years: Chute Boxe, Team Alpha Male.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Chute Boxe' })).not.toBeInTheDocument();
  });

  it('has no such line when every gym has years', () => {
    render(<TeamHistory stays={[NOVA]} />);

    expect(screen.queryByText(/Also listed/)).not.toBeInTheDocument();
  });

  it('draws the stays on one line of years, and nothing for a single gym', () => {
    const { rerender } = render(<TeamHistory stays={[NOVA, ATT]} />);

    const bars = [...screen.getByTestId('team-timeline').querySelectorAll('[title]')];
    expect(
      bars.map((bar) => [
        bar.getAttribute('title'),
        Math.round(parseFloat((bar as HTMLElement).style.width)),
      ]),
    ).toEqual([
      ['American Top Team, Since 2020', 11],
      ['Nova União, 2012 to 2019', 89],
    ]);

    rerender(<TeamHistory stays={[NOVA]} />);
    expect(screen.queryByTestId('team-timeline')).not.toBeInTheDocument();
  });

  it('draws a stay with no last year up to the year of the latest fight', () => {
    render(<TeamHistory stays={[NOVA, ATT]} through={2027} />);

    const [att] = [...screen.getByTestId('team-timeline').querySelectorAll('[title]')];
    expect((att as HTMLElement).style.width).toBe('50%');
  });

  it("takes its words from the table of the page's language", () => {
    testLocale.set('pt');
    const { teamHistory } = MESSAGES.pt.fightParts;

    render(<TeamHistory stays={[NOVA, ATT, UNDATED]} />);

    expect(screen.getByRole('heading', { level: 2, name: teamHistory.title })).toBeVisible();
    expect(screen.getByText(teamHistory.alsoListed(['Chute Boxe']))).toBeVisible();
  });
});
