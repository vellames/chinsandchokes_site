import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type Fight,
  type FightSummary,
  getEras,
  getFight,
  getFightsHub,
  getRankings,
  getRecords,
  group,
  linkTeams,
  rating,
} from '@/modules/fights';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import {
  aFight,
  aFighter,
  anElo,
  aRanked,
  aRound,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { getArticlesMentioning } from '@/modules/news';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import { structuredData } from '@/testing/structured-data';
import FightPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
  getFight: vi.fn(),
  getFightsHub: vi.fn(),
  getRankings: vi.fn(),
  getRecords: vi.fn(),
  linkTeams: vi.fn(),
}));
vi.mock('@/modules/news', () => ({ getArticlesMentioning: vi.fn() }));

const DECISION = aFight({ slug: 'alves-vs-braga' });
/** A title fight stopped in round 2, with Elo, teams and a place among the upsets. */
const FINISH = aFight({
  slug: 'alves-vs-braga',
  isTitle: true,
  method: 'ko_tko',
  methodDetail: 'Punches',
  winner: 'a',
  endRound: 2,
  endSecond: 95,
  ai: { a: 10, b: 9 },
  aiDisagrees: false,
  elo: anElo([1500, 1560], [1700, 1640]),
  teams: {
    a: [
      { name: 'Nova União', move: null },
      { name: 'Team Alpha', move: 'joined' },
      { name: 'Third Gym', move: null },
    ],
    b: [],
  },
  rounds: [aRound(1, 'a'), aRound(2, null)],
  scorecards: [],
});

const shown = (fight: Fight, more: readonly FightSummary[] = []) => ({ fight, more });
const props = (fight = 'alves-vs-braga') => ({
  params: Promise.resolve({ locale: 'en', event: 'ufc-1', fight }),
  searchParams: Promise.resolve({ locale: 'en' }),
});
const render = async () => within(await renderServer(<FightPage {...props()} />));

describe('/fights/[event]/[fight]', () => {
  beforeEach(() => {
    vi.mocked(getFight).mockResolvedValue(shown(DECISION));
    vi.mocked(getRankings).mockResolvedValue(null);
    vi.mocked(getEras).mockResolvedValue([]);
    vi.mocked(getRecords).mockResolvedValue({ peaks: [], upsets: [], years: [] });
    vi.mocked(getArticlesMentioning).mockResolvedValue([]);
    vi.mocked(linkTeams).mockImplementation(async (teams) =>
      group.linkTeams(teams, new Set(['nova-uniao'])),
    );
  });

  it('says where the page is, for search engines', async () => {
    const page = await renderServer(<FightPage {...props()} />);

    expect(structuredData(page, 'BreadcrumbList')).toMatchObject({
      itemListElement: [
        { name: 'Chins & Chokes' },
        { name: 'Fights, round by round' },
        { name: 'UFC 1' },
        { name: 'Alves vs. Braga' },
      ],
    });
  });

  it('tells a decision from the event to the round that decided it', async () => {
    const page = await render();

    expect(getFight).toHaveBeenCalledWith('ufc-1', 'alves-vs-braga');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Alves vs. Braga came down to one round',
    );
    expect(page.getByText(/Round 3 split them, and it decided the fight\./)).toBeInTheDocument();
    expect(page.getByText(/· Lightweight · May 9, 2026/)).toBeInTheDocument();
    expect(page.getByRole('link', { name: DECISION.event.name })).toHaveAttribute(
      'href',
      '/fights/ufc-1',
    );
    expect(page.getByRole('heading', { name: 'The scorecards' })).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Round by round' })).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'The whole fight' })).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'What to watch for next time' })).toBeInTheDocument();
    expect(page.getByRole('tab', { selected: true })).toHaveTextContent('3');
  });

  it('links the parts of the page it has, and a rematch on paper', async () => {
    const page = await render();

    const actions = within(page.getByRole('navigation', { name: 'On this page' }));
    expect(actions.getByRole('link', { name: 'Who wins if they fight today?' })).toHaveAttribute(
      'href',
      '/compare/ana-alves-vs-bia-braga',
    );
    expect(actions.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
      '/compare/ana-alves-vs-bia-braga',
      '#strip',
      '#scorecards',
      '#rounds',
      '#explore',
    ]);
    expect(page.getByRole('heading', { name: 'The fight in one strip' })).toBeInTheDocument();
  });

  it('has no strip for a fight with a single round our AI judge scored', async () => {
    vi.mocked(getFight).mockResolvedValue(shown(FINISH));

    const page = await render();

    expect(page.queryByRole('heading', { name: 'The fight in one strip' })).toBeNull();
  });

  it('offers both careers and the rematch to keep exploring', async () => {
    const page = await render();

    const heading = page.getByRole('heading', { name: 'Keep exploring' });
    const links = within(heading.parentElement ?? heading).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/compare/ana-alves-vs-bia-braga',
      '/fighters/ana-alves',
      '/fighters/bia-braga',
      '/fights?show=disagreed#browse',
    ]);
    expect(links[0]).toHaveTextContent('If they fought today');
    expect(links[3]).toHaveTextContent('More decisions like this one');
  });

  it('does not point at other disagreements from a fight our AI judge agreed with', async () => {
    vi.mocked(getFight).mockResolvedValue(shown({ ...DECISION, aiDisagrees: false }));

    const page = await render();

    expect(page.queryByRole('link', { name: /More decisions like this one/ })).toBeNull();
  });

  it('looks for stories by the full names and hides the section when there is none', async () => {
    const page = await render();

    expect(getArticlesMentioning).toHaveBeenCalledWith(['Ana Alves', 'Bia Braga']);
    expect(
      page.queryByRole('heading', { name: 'Stories with both fighters' }),
    ).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: /More from/ })).not.toBeInTheDocument();
    expect(page.queryByText(/Trained at|know the team/)).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'What it did to our Elo' })).not.toBeInTheDocument();
  });

  it('says a finish is a title fight and that the cards stopped when it ended', async () => {
    vi.mocked(getFight).mockResolvedValue(shown(FINISH));

    const page = await render();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Alves stopped Braga in round 2',
    );
    expect(page.getByText(/· Lightweight title fight · May 9, 2026/)).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'The scorecards when it ended' })).toBeInTheDocument();
    expect(page.getByRole('tab', { selected: true })).toHaveTextContent('2');
    expect(page.getByRole('heading', { name: 'What it did to our Elo' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'Elo points' })).toHaveAttribute('href', '#elo');
  });

  it('shows at most two teams of the night for each one, linked when the team has a page', async () => {
    vi.mocked(getFight).mockResolvedValue(shown(FINISH));

    const page = await render();

    expect(page.getByRole('link', { name: 'Nova União' })).toHaveAttribute(
      'href',
      '/teams/nova-uniao',
    );
    expect(page.getByText(/Team Alpha/)).toHaveTextContent('Team Alpha');
    expect(page.getByText(/\(joined that year\)/)).toBeInTheDocument();
    expect(page.queryByText(/Third Gym/)).not.toBeInTheDocument();
    expect(page.getByText("We don't know the team at the time")).toBeInTheDocument();
  });

  it('links the eras of the division, when it has a page of them', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = await render();

    const eras = page.getByRole('link', { name: /Lightweight eras/ });
    expect(eras).toHaveAttribute('href', '/eras/lightweight');
    expect(eras).toHaveTextContent(MESSAGES.en.fight.explore.eras.note);
  });

  it('has no link to the eras of a division without them', async () => {
    const page = await render();

    expect(page.queryByRole('link', { name: /Lightweight eras/ })).not.toBeInTheDocument();
  });

  it('links the division ranking and the place among the upsets', async () => {
    vi.mocked(getFight).mockResolvedValue(shown(FINISH));
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [aRanked('Ana Alves'), aRanked('Bia Braga', { divisionRank: 2 })],
        '2026-12-12',
      ),
    );
    vi.mocked(getRecords).mockResolvedValue({
      peaks: [],
      upsets: [aFight(), FINISH],
      years: [],
    });

    const page = await render();

    expect(page.getByRole('link', { name: /Lightweight ranking/ })).toHaveAttribute(
      'href',
      '/rankings/lightweight',
    );
    expect(page.getByText('All 2 fighters, by our Elo.')).toBeInTheDocument();
    expect(page.getByRole('link', { name: /No. 2 on the biggest upsets/ })).toHaveAttribute(
      'href',
      '/records',
    );
  });

  it('shows the stories with both fighters and five more fights of the card', async () => {
    const others = Array.from({ length: 6 }, (_, i) =>
      aFight({
        slug: `other-${i + 1}`,
        fighters: { a: aFighter(`Cia Costa ${'I'.repeat(i + 1)}`), b: aFighter('Dani Dias') },
      }),
    );
    vi.mocked(getFight).mockResolvedValue(shown(DECISION, others));
    vi.mocked(getArticlesMentioning).mockResolvedValue([aSummary()]);

    const page = await render();

    expect(page.getByRole('heading', { name: 'Stories with both fighters' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Gane keeps the belt/ })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    const more = page.getByRole('heading', { name: 'More from UFC 1' });
    const section = within(more.parentElement ?? more);
    expect(section.getAllByRole('listitem')).toHaveLength(5);
    expect(section.getByRole('link', { name: 'See the full card' })).toHaveAttribute(
      'href',
      '/fights/ufc-1',
    );
  });

  it('keeps only the result when there are no rounds and no cards', async () => {
    vi.mocked(getFight).mockResolvedValue(
      shown({ ...FINISH, ai: null, elo: null, rounds: [], scorecards: [] }),
    );

    const page = await render();

    expect(page.queryByRole('heading', { name: /The scorecards/ })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Round by round' })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'The whole fight' })).not.toBeInTheDocument();
    expect(
      page.queryByRole('heading', { name: 'What to watch for next time' }),
    ).not.toBeInTheDocument();
    const actions = within(page.getByRole('navigation', { name: 'On this page' }));
    expect(actions.getAllByRole('link')).toHaveLength(2);
  });

  it('is not found for a fight we do not have', async () => {
    vi.mocked(getFight).mockResolvedValue(null);

    await expect(renderServer(<FightPage {...props('nope')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('describes the fight for search engines and shared links', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Alves vs. Braga scorecard, round by round');
    expect(metadata.description).toMatch(
      /^Alves vs\. Braga came down to one round\. .* UFC 1, May 9, 2026\.$/,
    );
    expect(metadata.alternates?.canonical).toBe('/fights/ufc-1/alves-vs-braga');
    expect(metadata.openGraph).toMatchObject({ type: 'article', title: metadata.title });
  });

  it("takes its words from the table of the reader's language", async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<FightPage {...props()} />));

    expect(
      page.getByRole('heading', { name: MESSAGES.pt.fight.keepExploring }),
    ).toBeInTheDocument();
  });

  it('has no metadata for a fight we do not have', async () => {
    vi.mocked(getFight).mockResolvedValue(null);

    expect(await generateMetadata(props('nope'))).toEqual({});
  });

  it('prerenders the fights of the latest card', async () => {
    const event = { ...DECISION.event, fightCount: 1 };
    vi.mocked(getFightsHub).mockResolvedValue({
      events: [event],
      latest: { event, fights: [DECISION] },
      disagreements: [],
      agreement: { decisions: 0, sameWinner: 0 },
    });

    expect(await generateStaticParams()).toEqual([{ event: 'ufc-1', fight: 'alves-vs-braga' }]);
  });

  it('prerenders a placeholder before the first card', async () => {
    vi.mocked(getFightsHub).mockResolvedValue({
      events: [],
      latest: null,
      disagreements: [],
      agreement: { decisions: 0, sameWinner: 0 },
    });

    expect(await generateStaticParams()).toEqual([{ event: 'none', fight: 'none' }]);
  });
});
