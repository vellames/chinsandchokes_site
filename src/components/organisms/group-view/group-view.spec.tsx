import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { RatedFighter } from '@/modules/fights';
import { aGroupView, aRated, aTeamRecord } from '@/modules/fights/testing/group-fixtures';
import { aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { GroupView } from './group-view';

const boxOf = (label: string) => screen.getByText(label).parentElement;
const section = (name: string) => {
  const found = screen.getByRole('heading', { level: 2, name }).closest('section');
  if (!found) throw new Error(`no section called ${name}`);
  return within(found);
};
const many = (count: number): RatedFighter[] =>
  Array.from({ length: count }, (_, i) =>
    aRated(`Fighter ${String.fromCharCode(65 + i)}`, {
      peak: { elo: 1900 - i, date: '2024-03-09', eventName: 'UFC 299' },
    }),
  );
const TODAY = { slug: 'brazil', name: 'Brazil', place: 2, points: 40, top: [aRanked('Ana Alves')] };

describe('GroupView', () => {
  describe('a country', () => {
    it('shows the name with its flag, and the way back to every country', () => {
      const { container } = render(<GroupView view={aGroupView()} kind="country" />);

      expect(screen.getByRole('heading', { level: 1, name: 'Brazil' })).toBeInTheDocument();
      expect(container.querySelector('h1 [aria-hidden="true"] img')).toHaveAttribute(
        'alt',
        'Brazil',
      );
      expect(screen.getByRole('link', { name: 'All countries' })).toHaveAttribute(
        'href',
        '/countries',
      );
    });

    it('shows zeros and the number of fighters for a country outside both tables', () => {
      render(<GroupView view={aGroupView()} kind="country" />);

      expect(boxOf('in our top 15 of a division')).toHaveTextContent('0');
      expect(boxOf('among the 100 best men and 25 best women ever')).toHaveTextContent('0');
      expect(boxOf('fighters on this site')).toHaveTextContent('3');
      expect(screen.queryByText(/country today/)).not.toBeInTheDocument();
    });

    it('shows the place of today, the points and how many are in each table', () => {
      const ever = { slug: 'brazil', name: 'Brazil', place: 1, best: many(2) };

      render(<GroupView view={aGroupView({ today: TODAY, ever, size: 1234 })} kind="country" />);

      expect(boxOf('country today, with 40 points')).toHaveTextContent('No. 2');
      expect(boxOf('in our top 15 of a division')).toHaveTextContent('1');
      expect(boxOf('among the 100 best men and 25 best women ever')).toHaveTextContent('2');
      expect(boxOf('fighters on this site')).toHaveTextContent('1,234');
    });

    it('writes one fighter in the singular', () => {
      render(<GroupView view={aGroupView({ size: 1 })} kind="country" />);

      expect(boxOf('fighter on this site')).toHaveTextContent('1');
    });

    it('has no record, no fights and no note about gyms', () => {
      render(<GroupView view={aGroupView()} kind="country" />);

      expect(screen.queryByText(/wins and losses/)).not.toBeInTheDocument();
      expect(screen.queryByText(/trained here/)).not.toBeInTheDocument();
      expect(screen.queryByText('How its fights went')).not.toBeInTheDocument();
    });
  });

  describe('ranked today', () => {
    it('says so when nobody is ranked', () => {
      render(<GroupView view={aGroupView()} kind="country" />);

      expect(
        section('Ranked today').getByText('Nobody from Brazil is in our rankings right now.'),
      ).toBeInTheDocument();
    });

    it('lists men and women apart, each with the place in the division and the Elo', () => {
      const view = aGroupView({
        men: {
          ranked: [aRanked('Ana Alves', { elo: 1987, divisionRank: 3 })],
          best: [],
          total: 0,
        },
        women: {
          ranked: [aRanked('Bia Braga', { elo: 1850, division: "Women's Flyweight" })],
          best: [],
          total: 0,
        },
      });

      render(<GroupView view={view} kind="country" />);

      const ranked = section('Ranked today');
      expect(
        ranked.getByText('Active UFC fighters by our Elo, fights through Dec 12, 2026.'),
      ).toBeInTheDocument();
      expect(ranked.getByRole('heading', { level: 3, name: 'Men (1)' })).toBeInTheDocument();
      expect(ranked.getByRole('heading', { level: 3, name: 'Women (1)' })).toBeInTheDocument();
      const alves = ranked.getByRole('link', { name: /Ana Alves/ });
      expect(alves).toHaveAttribute('href', '/fighters/ana-alves');
      expect(alves).toHaveTextContent('No. 3 at Lightweight');
      expect(alves).toHaveTextContent('1987');
      expect(ranked.getByRole('link', { name: /Bia Braga/ })).toHaveTextContent(
        "No. 1 at Women's Flyweight",
      );
    });

    it('leaves out the list with nobody in it, and the day when there is none', () => {
      const view = aGroupView({
        asOf: null,
        men: { ranked: [aRanked('Ana Alves')], best: [], total: 0 },
      });

      render(<GroupView view={view} kind="country" />);

      const ranked = section('Ranked today');
      expect(ranked.getByText('Active UFC fighters by our Elo.')).toBeInTheDocument();
      expect(ranked.queryByRole('heading', { name: /^Women/ })).not.toBeInTheDocument();
    });
  });

  describe('the best ever', () => {
    it('is left out when nobody ever had an Elo', () => {
      render(<GroupView view={aGroupView()} kind="country" />);

      expect(screen.queryByRole('heading', { name: 'The best ever' })).not.toBeInTheDocument();
    });

    it('lists each fighter with the peak and the night of it, under how many there are in all', () => {
      const view = aGroupView({ men: { ranked: [], best: [aRated('Caio Costa')], total: 1240 } });

      render(<GroupView view={view} kind="country" />);

      const best = section('The best ever');
      expect(best.getByText(/It counts everyone, active\s+or not\.$/)).toBeInTheDocument();
      expect(best.getByRole('heading', { level: 3, name: 'Men (1,240)' })).toBeInTheDocument();
      const costa = best.getByRole('link', { name: /Caio Costa/ });
      expect(costa).toHaveAttribute('href', '/fighters/caio-costa');
      expect(costa).toHaveTextContent('After UFC 299, Mar 9, 2024');
      expect(costa).toHaveTextContent('1900');
    });

    it('shows a list of up to thirteen in full', () => {
      const view = aGroupView({ men: { ranked: [], best: many(13), total: 13 } });

      const { container } = render(<GroupView view={view} kind="country" />);

      expect(section('The best ever').getAllByRole('link')).toHaveLength(13);
      expect(container.querySelector('details')).toBeNull();
    });

    it('folds a longer list after the first ten and keeps the count going', () => {
      const view = aGroupView({ men: { ranked: [], best: many(14), total: 14 } });

      const { container } = render(<GroupView view={view} kind="country" />);

      const [first, rest] = container.querySelectorAll('ol');
      expect(first?.querySelectorAll('li')).toHaveLength(10);
      expect(rest?.closest('details')?.querySelector('summary')).toHaveTextContent('Show all 14');
      expect(rest).toHaveAttribute('start', '11');
      expect(rest?.querySelectorAll('li')).toHaveLength(4);
      expect(rest?.querySelector('li')).toHaveTextContent(/^11FKFighter K/);
    });

    it('says the list is only the top when the group has more fighters than it shows', () => {
      const view = aGroupView({ men: { ranked: [], best: many(14), total: 300 } });

      const { container } = render(<GroupView view={view} kind="country" />);

      expect(container.querySelector('summary')).toHaveTextContent('Show the top 14');
    });
  });

  describe('a team', () => {
    const team = aGroupView({ slug: 'nova-uniao', name: 'Nova União' });

    it('shows the name without a flag, and the way back to every team', () => {
      const { container } = render(<GroupView view={team} kind="team" />);

      expect(screen.getByRole('heading', { level: 1, name: 'Nova União' })).toBeInTheDocument();
      expect(container.querySelector('h1 img')).toBeNull();
      expect(screen.getByRole('link', { name: 'All teams' })).toHaveAttribute('href', '/teams');
    });

    it('has no place in the all-time table, which is only for countries', () => {
      render(<GroupView view={{ ...team, today: TODAY }} kind="team" />);

      expect(boxOf('team today, with 40 points')).toHaveTextContent('No. 2');
      expect(screen.queryByText(/best women ever/)).not.toBeInTheDocument();
    });

    it('says why there is no record when we do not know who trained there and when', () => {
      render(<GroupView view={team} kind="team" />);

      expect(
        screen.getByText(/^We don't know in which years the fighters trained here/),
      ).toBeInTheDocument();
      expect(screen.queryByText(/wins and losses/)).not.toBeInTheDocument();
      expect(screen.queryByText('How its fights went')).not.toBeInTheDocument();
    });

    it('shows the record, says what it counts and lists the fights', () => {
      render(<GroupView view={team} kind="team" record={aTeamRecord()} />);

      expect(boxOf('wins and losses')).toHaveTextContent('4–2');
      expect(
        screen.getByText(
          /^The record counts only the fights when we know the fighter trained here/,
        ),
      ).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'How its fights went' })).toBeInTheDocument();
      expect(screen.getByText(/6 fights from\s+2019 to 2026/)).toBeInTheDocument();
    });

    it('leaves the share of wins and the title fights out when there are too few', () => {
      render(<GroupView view={team} kind="team" record={aTeamRecord()} />);

      expect(screen.queryByText('of the fights won')).not.toBeInTheDocument();
      expect(screen.queryByText('in title fights')).not.toBeInTheDocument();
    });

    it('shows the share of wins, the draws and the record in title fights', () => {
      const record = aTeamRecord({
        record: { wins: 8, losses: 3, draws: 1, noContests: 0 },
        winRate: 8 / 12,
        titles: { wins: 1, losses: 1, draws: 0, noContests: 0 },
      });

      render(<GroupView view={team} kind="team" record={record} />);

      expect(boxOf('of the fights won')).toHaveTextContent('67%');
      expect(boxOf('wins and losses, draws last')).toHaveTextContent('8–3–1');
      expect(boxOf('in title fights')).toHaveTextContent('1–1');
    });

    it('calls the list of peaks by what it is: everyone, whenever the peak was', () => {
      const view = { ...team, men: { ranked: [], best: [aRated('Caio Costa')], total: 1 } };

      render(<GroupView view={view} kind="team" />);

      expect(
        section('Everyone listed here').getByText(
          /even when that night came before or after this gym\.$/,
        ),
      ).toBeInTheDocument();
      expect(screen.queryByRole('heading', { name: 'The best ever' })).not.toBeInTheDocument();
    });
  });
});
