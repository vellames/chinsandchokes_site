import { render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { describe, expect, it } from 'vitest';
import type { EventRef, FighterProfile } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import {
  aFight,
  aFighter,
  aProfile,
  UFC,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { FighterHeader } from './fighter-header';

const event = (date: string): EventRef => ({
  slug: 'ufc-1',
  name: 'UFC 1',
  date,
  venue: null,
  city: null,
  promotion: UFC,
});
/** Newest first: a win in 2026 that left Braga at 1560, after a loss in 2024 that left her at 1500. */
const FIGHTS = [
  anAnalysed({
    fight: aFight({ event: event('2026-05-09') }),
    elo: { before: 1500, after: 1560 },
  }),
  anAnalysed({
    fight: aFight({
      event: event('2024-06-01'),
      fighters: { a: aFighter('Caio Costa'), b: aFighter('Bia Braga') },
      winner: 'a',
    }),
    elo: { before: 1530, after: 1500 },
  }),
];
const RECORD = { wins: 20, losses: 3, draws: 0, noContests: 0, date: '2026-12-01' };

const show = (
  overrides: Partial<FighterProfile> = {},
  teams: ComponentProps<typeof FighterHeader>['teams'] = [],
) => render(<FighterHeader fighter={aProfile('Bia Braga', overrides)} teams={teams} />);

/** A fact or a detail reads as "label: value"; this is the box that holds both. */
const boxOf = (label: string) => screen.getByText(label).parentElement;

describe('FighterHeader', () => {
  it('shows only the name of a fighter we know nothing else about', () => {
    const { container } = show();

    expect(screen.getByRole('heading', { level: 1, name: 'Bia Braga' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(container.querySelectorAll('dt')).toHaveLength(0);
    expect(screen.queryByText(/Our Elo/)).not.toBeInTheDocument();
  });

  it('shows how the latest fights went', () => {
    render(
      <FighterHeader
        fighter={aProfile('Bia Braga', { fights: [anAnalysed(), anAnalysed()] })}
        teams={[]}
      />,
    );

    expect(boxOf('Last 2')).toContainElement(
      screen.getByRole('list', { name: 'Last 2 fights, newest first' }),
    );
  });

  it('shows our drawing of the fighter when there is one', () => {
    show({
      photo: {
        url: '/fighters/bia-braga.webp',
        author: 'Ana',
        license: 'CC BY 4.0',
        licenseUrl: null,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bia.jpg',
      },
    });

    expect(screen.getByRole('img', { name: 'Drawing of Bia Braga' })).toBeInTheDocument();
  });

  describe('under the name', () => {
    it('shows the division, each country with a link and the nickname', () => {
      show({
        rating: aRating(),
        country: 'England / Brazil',
        nickname: 'The Hammer',
      });

      const line = screen.getByRole('link', { name: 'England' }).closest('p');
      expect(line).toHaveTextContent('Lightweight · England · Brazil · “The Hammer”');
      expect(screen.getByRole('link', { name: 'England' })).toHaveAttribute(
        'href',
        '/countries/united-kingdom',
      );
      expect(screen.getByRole('link', { name: 'Brazil' })).toHaveAttribute(
        'href',
        '/countries/brazil',
      );
    });

    it('takes the division from the latest fight when there is no rating', () => {
      show({ fights: FIGHTS });

      expect(screen.getByText('Lightweight')).toBeInTheDocument();
    });
  });

  describe('the facts a fan looks for first', () => {
    it('shows our Elo, our ranking, the UFC ranking and the record of an active ranked fighter', () => {
      show({ rating: aRating({ elo: 1560 }), fights: FIGHTS, record: RECORD });

      expect(boxOf('our Elo')).toHaveTextContent('1560');
      expect(boxOf('Our ranking')).toHaveTextContent('No. 3 at Lightweight');
      expect(screen.getByRole('link', { name: 'No. 3 at Lightweight' })).toHaveAttribute(
        'href',
        '/rankings/lightweight',
      );
      expect(boxOf("in the UFC's own top 15")).toHaveTextContent('Not ranked');
      expect(boxOf('Record')).toHaveTextContent('20–3');
      expect(boxOf('Record')).toHaveTextContent('wins first');
    });

    it('says champion for the holder of the UFC belt', () => {
      const official = [{ division: 'Lightweight', rank: 0, asOf: '2026-12-01' }];

      show({ rating: aRating(), fights: FIGHTS, official });

      expect(boxOf("in the UFC's own ranking")).toHaveTextContent('Champion');
    });

    it('leaves both rankings out for a fighter who is not ranked yet', () => {
      show({ rating: aRating({ divisionRank: null }), fights: FIGHTS });

      expect(boxOf('our Elo')).toHaveTextContent('1600');
      expect(screen.queryByText(/Our ranking/)).not.toBeInTheDocument();
      expect(screen.queryByText(/in the UFC's own/)).not.toBeInTheDocument();
    });

    it('leaves the UFC ranking out for a fighter who is no longer active', () => {
      show({ rating: aRating({ active: false }), fights: FIGHTS });

      expect(boxOf('Our ranking')).toHaveTextContent('No. 3 at Lightweight');
      expect(screen.queryByText(/in the UFC's own/)).not.toBeInTheDocument();
    });

    it('shows the Elo an inactive fighter left with, not the one that kept moving', () => {
      show({ rating: aRating({ elo: 1590, active: false }), fights: FIGHTS });

      expect(boxOf('our Elo')).toHaveTextContent('1560');
    });

    it('leaves our Elo out when no fight counted for it', () => {
      show({ rating: aRating(), record: RECORD });

      expect(screen.queryByText('our Elo')).not.toBeInTheDocument();
      expect(boxOf('Our ranking')).toHaveTextContent('No. 3 at Lightweight');
    });

    it('says where the draws are in a record that has them', () => {
      show({ record: { ...RECORD, draws: 1 } });

      expect(boxOf('Record')).toHaveTextContent('20–3–1');
      expect(boxOf('Record')).toHaveTextContent('wins first and draws last');
    });

    it('adds the fights that came after the record was published', () => {
      show({ record: { ...RECORD, date: '2025-01-01' }, fights: FIGHTS });

      expect(boxOf('Record')).toHaveTextContent('21–3');
    });
  });

  describe('the details', () => {
    it("links a man in the top 50 to the men's pound for pound list", () => {
      show({ rating: aRating({ poundForPoundRank: 20 }) });

      expect(boxOf("Men's pound for pound")).toHaveTextContent('No. 20');
      expect(screen.getByRole('link', { name: 'No. 20' })).toHaveAttribute(
        'href',
        '/rankings/pound-for-pound',
      );
    });

    it("links a woman in the top 50 to the women's list", () => {
      show({ rating: aRating({ division: "Women's Flyweight", poundForPoundRank: 4 }) });

      expect(boxOf("Women's pound for pound")).toHaveTextContent('No. 4');
      expect(screen.getByRole('link', { name: 'No. 4' })).toHaveAttribute(
        'href',
        '/rankings/womens-pound-for-pound',
      );
    });

    it('leaves pound for pound out past the end of the list, or with no place at all', () => {
      const { unmount } = show({ rating: aRating({ poundForPoundRank: 51 }) });
      expect(screen.queryByText(/pound for pound/)).not.toBeInTheDocument();
      unmount();

      show({ rating: aRating({ poundForPoundRank: null }) });

      expect(screen.queryByText(/pound for pound/)).not.toBeInTheDocument();
    });

    it('shows the highest Elo and the day of it', () => {
      show({ rating: aRating({ elo: 1540 }), fights: FIGHTS });

      expect(boxOf('Highest Elo')).toHaveTextContent('1560, May 9, 2026');
    });

    it('shows the highest Elo without a day when it is today', () => {
      show({ rating: aRating({ elo: 1600 }), fights: FIGHTS });

      expect(boxOf('Highest Elo')).toHaveTextContent(/^Highest Elo1600$/);
    });

    it('shows the record inside each promotion we cover', () => {
      show({ fights: FIGHTS });

      expect(boxOf('In the UFC')).toHaveTextContent('1–1');
    });

    it('shows height, reach, stance and birthday', () => {
      show({ heightInches: 71, reachInches: 72, stance: 'Orthodox', birthDate: '1995-03-04' });

      expect(boxOf('Height')).toHaveTextContent('5′11″');
      expect(boxOf('Reach')).toHaveTextContent('72″');
      expect(boxOf('Stance')).toHaveTextContent('Orthodox');
      expect(boxOf('Born')).toHaveTextContent('Mar 4, 1995');
    });

    it('leaves out what we do not know', () => {
      show({ stance: 'Southpaw' });

      expect(boxOf('Stance')).toHaveTextContent('Southpaw');
      for (const label of ['Height', 'Reach', 'Born', 'Team', 'Teams', 'Highest Elo']) {
        expect(screen.queryByText(label)).not.toBeInTheDocument();
      }
    });

    it('links the team that has a page', () => {
      show({}, [{ name: 'Nova União', slug: 'nova-uniao' }]);

      expect(boxOf('Team')).toHaveTextContent('Nova União');
      expect(screen.getByRole('link', { name: 'Nova União' })).toHaveAttribute(
        'href',
        '/teams/nova-uniao',
      );
    });

    it('lists several teams, in plain text the ones with no page', () => {
      show({}, [
        { name: 'Nova União', slug: 'nova-uniao' },
        { name: 'Small Gym', slug: null },
      ]);

      expect(boxOf('Teams')).toHaveTextContent('Nova União, Small Gym');
      expect(screen.getAllByRole('link')).toHaveLength(1);
    });
  });

  describe('what the big number means', () => {
    it('says through which day the Elo of an active fighter counts', () => {
      show({ rating: aRating({ elo: 1560 }), fights: FIGHTS });

      expect(screen.getByText('Our Elo, fights through Dec 12, 2026.')).toBeInTheDocument();
    });

    it('says the number is final for a retired fighter', () => {
      show({ rating: aRating({ active: false, retired: true }), fights: FIGHTS });

      expect(
        screen.getByText('Final Elo before retiring, after the fight on May 9, 2026'),
      ).toBeInTheDocument();
    });

    it('says nothing when no fight counted for our Elo', () => {
      show({ rating: aRating() });

      expect(screen.queryByText(/^Our Elo, fights through/)).not.toBeInTheDocument();
    });
  });

  it('ends with whatever the page puts in it, like the way to each part', () => {
    render(
      <FighterHeader fighter={aProfile('Bia Braga')} teams={[]}>
        <a href="#fights">Every fight</a>
      </FighterHeader>,
    );

    expect(screen.getByRole('link', { name: 'Every fight' }).closest('header')).toBeInTheDocument();
  });
});
