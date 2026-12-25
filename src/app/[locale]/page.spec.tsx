import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type * as fightsModule from '@/modules/fights';
import { type FightsHome, getFightsHome } from '@/modules/fights';
import { movers } from '@/modules/fights/domain/headlines';
import { toRankings } from '@/modules/fights/domain/rating';
import {
  aCard,
  aFight,
  aFighter,
  anElo,
  aRanked,
  aRound,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { getHome } from '@/modules/news';
import { aPhoto } from '@/modules/fights/testing/fighter-fixtures';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import { structuredData } from '@/testing/structured-data';
import HomePage, { generateMetadata } from './page';

vi.mock('@/modules/fights', async (importOriginal) => ({
  ...(await importOriginal<typeof fightsModule>()),
  getFightsHome: vi.fn(),
}));
vi.mock('@/modules/news', () => ({ getHome: vi.fn() }));

const NO_FIGHTS: FightsHome = {
  leaders: null,
  rankings: null,
  peaks: [],
  moves: null,
  disagreement: null,
  era: null,
  question: null,
  upset: null,
};

const EVENT = { ...aFight().event, slug: 'ufc-325', name: 'UFC 325', fightCount: 12 };

const story = (n: number) =>
  aSummary({ id: `story-${n}`, slug: `story-${n}`, title: `Story number ${n}` });

const stories = (lead: ReturnType<typeof aSummary> | null, latest: number[]) => ({
  lead,
  latest: latest.map(story),
  hasMore: false,
});

describe('/', () => {
  beforeEach(() => {
    vi.mocked(getHome).mockResolvedValue(stories(null, []));
    vi.mocked(getFightsHome).mockResolvedValue(NO_FIGHTS);
  });

  it('says the first stories are on the way while there is nothing to show', async () => {
    const page = within(await renderServer(<HomePage />));

    expect(page.getByText('First stories are on the way')).toBeInTheDocument();
    expect(page.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
  });

  it("takes its words from the table of the reader's language", async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<HomePage />));

    expect(page.getByText(MESSAGES.pt.home.emptyTitle)).toBeInTheDocument();
  });

  it('opens with the pound for pound leaders and marks the champion of the division', async () => {
    const champion = aRanked('Ilia Topuria', {
      elo: 2301,
      official: [{ division: 'Lightweight', rank: 0, asOf: '2026-12-10' }],
    });
    const contender = aRanked('Arman Tsarukyan', {
      elo: 2250,
      divisionRank: 2,
      poundForPoundRank: 2,
      official: [{ division: 'Lightweight', rank: 1, asOf: '2026-12-10' }],
    });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: {
        fighters: [champion, contender],
        listed: 50,
        best: { 'ilia-topuria': 2301, 'arman-tsarukyan': 2290 },
      },
      rankings: toRankings([champion, contender], '2026-12-12'),
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      "Who's the best fighter in the UFC?",
    );
    const leaders = within(page.getByRole('region', { name: 'Best right now, at any weight' }));
    const [first, second] = leaders.getAllByRole('link');
    expect(first).toHaveAttribute('href', '/fighters/ilia-topuria');
    expect(first).toHaveTextContent(/Ilia TopuriaLightweight champion · At the career best2301$/);
    expect(second).toHaveTextContent(
      /Arman TsarukyanLightweight · 40 points below the career best2250$/,
    );
    expect(second).not.toHaveTextContent('champion');
    expect(page.getByRole('link', { name: 'See the top 50, pound for pound' })).toHaveAttribute(
      'href',
      '/rankings/pound-for-pound',
    );
    expect(page.getByRole('link', { name: 'How the number works' })).toHaveAttribute(
      'href',
      '/elo',
    );
    expect(page.getByRole('link', { name: 'Compare two fighters' })).toHaveAttribute(
      'href',
      '/compare',
    );
  });

  it('shows the drawing of each leader, and leaves the photo credits to their own page', async () => {
    const drawn = aRanked('Petr Yan', { fighter: { ...aFighter('Petr Yan'), photo: aPhoto() } });
    const plain = aRanked('Arman Tsarukyan', { divisionRank: 2, poundForPoundRank: 2 });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [drawn, plain], listed: 2, best: {} },
      rankings: toRankings([drawn, plain], '2026-12-12'),
    });

    const page = within(await renderServer(<HomePage />));

    const leaders = within(page.getByRole('region', { name: 'Best right now, at any weight' }));
    expect(leaders.getByRole('img', { name: 'Drawing of Petr Yan' })).toBeInTheDocument();
    expect(leaders.queryByRole('img', { name: /Arman Tsarukyan/ })).not.toBeInTheDocument();
    expect(page.queryByText(/made with AI from/)).not.toBeInTheDocument();
  });

  it('suggests every ranked name in the search box', async () => {
    const ranked = [aRanked('Ilia Topuria'), aRanked('Arman Tsarukyan', { divisionRank: 2 })];
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: ranked, listed: 2, best: {} },
      rankings: toRankings(ranked, '2026-12-12'),
    });

    const container = await renderServer(<HomePage />);

    const names = [...container.querySelectorAll('datalist option')].map((o) =>
      o.getAttribute('value'),
    );
    expect(names).toEqual(['Arman Tsarukyan', 'Ilia Topuria']);
    expect(within(container).getByRole('combobox', { name: 'Find a fighter' })).toHaveAttribute(
      'list',
      'home-search-names',
    );
  });

  it('shows what the last card changed, with the headline written from it', async () => {
    const fight = aFight({
      event: EVENT,
      method: 'ko_tko',
      winner: 'a',
      elo: anElo([1900, 1950], [1950, 1900]),
    });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
      moves: { event: EVENT, card: [fight], ...movers([fight], 4) },
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { name: 'Who moved at UFC 325' })).toBeInTheDocument();
    expect(
      page.getByText('Ana Alves just passed Bia Braga. Points won or lost on May 9, 2026.'),
    ).toBeInTheDocument();
    const climb = within(page.getByRole('list', { name: 'Biggest climbs' })).getByRole('link');
    expect(climb).toHaveAttribute('href', `/fights/ufc-325/${fight.slug}#elo`);
    expect(climb).toHaveTextContent(/Ana AlvesBeat Bia Braga\. KO\/TKO in round \d\+50$/);
    const drop = within(page.getByRole('list', { name: 'Biggest drops' })).getByRole('link');
    expect(drop).toHaveTextContent(/Bia BragaLost to Ana Alves\. Now 1900−50$/);
    expect(page.getByRole('link', { name: 'See all 12 fights' })).toHaveAttribute(
      'href',
      '/fights/ufc-325',
    );
  });

  it('leaves the headline out when nobody gained points on the card', async () => {
    const draw = aFight({ method: 'draw', winner: null, elo: anElo([1900, 1900], [1950, 1950]) });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
      moves: { event: EVENT, card: [draw], climbs: [], drops: [] },
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByText(/^Points won or lost on May 9, 2026/)).toBeInTheDocument();
    expect(page.queryByRole('list', { name: 'Biggest climbs' })).not.toBeInTheDocument();
  });

  it('features a fight our AI judge saw differently, the round that did it and two more', async () => {
    const feature = aFight({ event: EVENT, slug: 'alves-vs-braga' });
    const other = aFight({
      event: EVENT,
      slug: 'costa-vs-dias',
      fighters: { a: aFighter('Cia Costa'), b: aFighter('Dea Dias') },
    });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      disagreement: { feature, more: [other] },
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { name: 'Where our AI judge disagreed' })).toBeInTheDocument();
    expect(
      page.getByRole('heading', { name: 'Two judges had Braga. Our AI judge had Alves.' }),
    ).toBeInTheDocument();
    expect(page.getByText('UFC 325, May 9, 2026')).toBeInTheDocument();
    expect(
      page.getByText(/^Round 3 made the difference\..*gave it to Alves and was 80% sure\.$/),
    ).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'See this fight round by round' })).toHaveAttribute(
      'href',
      '/fights/ufc-325/alves-vs-braga',
    );
    expect(page.getByRole('heading', { name: 'It also disagreed here' })).toBeInTheDocument();
    const more = page.getByRole('link', { name: /Costa vs\. Dias/ });
    expect(more).toHaveAttribute('href', '/fights/ufc-325/costa-vs-dias');
    expect(more).toHaveTextContent('Official: Dias, split decision. Our AI judge: Costa 29–28.');
    expect(page.getByRole('link', { name: 'Every fight, round by round' })).toHaveAttribute(
      'href',
      '/fights',
    );
    expect(page.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(page.queryByText('First stories are on the way')).not.toBeInTheDocument();
  });

  it("falls back to the fight's own headline when there is no round to point at", async () => {
    const feature = aFight({
      headline: 'Alves took every round',
      winner: 'a',
      rounds: [aRound(1, 'a'), aRound(2, 'a'), aRound(3, 'a')],
      scorecards: [aCard('One', 'aaa'), aCard('Two', 'aaa'), aCard('Three', 'aaa')],
    });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      disagreement: { feature, more: [] },
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { name: 'Alves took every round' })).toBeInTheDocument();
    expect(page.queryByText(/made the difference|differently from most/)).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'It also disagreed here' })).not.toBeInTheDocument();
  });

  it('lists the top of each division next to the highest Elo ever reached', async () => {
    const ranked = [
      ...[1, 2, 3, 4, 5, 6].map((rank) =>
        aRanked(`Light ${'abcdef'[rank - 1]}`, {
          divisionRank: rank,
          official: [{ division: 'Lightweight', rank, asOf: '2026-12-10' }],
        }),
      ),
      aRanked('Feather One', { division: 'Featherweight' }),
    ];
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: ranked.slice(0, 1), listed: 7, best: {} },
      rankings: toRankings(ranked, '2026-12-12'),
      peaks: [
        { fighter: aFighter('Jon Jones'), elo: 2400, date: '2020-02-08', eventName: 'UFC 247' },
      ],
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByText(/UFC's own ranking of Dec 10, 2026 for reference\./)).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Lightweight' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(page.getByRole('button', { name: 'Featherweight' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(page.getByRole('link', { name: 'Full Lightweight ranking' })).toHaveAttribute(
      'href',
      '/rankings/lightweight',
    );
    expect(page.getByRole('link', { name: /Light e/ })).toBeInTheDocument();
    expect(page.queryByRole('link', { name: /Light f/ })).not.toBeInTheDocument();
    const peak = page.getByRole('link', { name: /Jon Jones/ });
    expect(peak).toHaveAttribute('href', '/fighters/jon-jones');
    expect(peak).toHaveTextContent('After UFC 247, Feb 8, 2020');
    expect(peak).toHaveTextContent('2400');
    expect(page.getByRole('link', { name: 'All records and the biggest upsets' })).toHaveAttribute(
      'href',
      '/records',
    );
  });

  it('leaves out the day of the UFC ranking and the peaks when there are none', async () => {
    const ranked = [aRanked('Ilia Topuria')];
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: ranked, listed: 1, best: {} },
      rankings: toRankings(ranked, '2026-12-12'),
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByText(/UFC's own ranking for reference\./)).toBeInTheDocument();
    expect(
      page.queryByRole('heading', { name: 'The highest Elo ever reached' }),
    ).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'News and breakdowns' })).not.toBeInTheDocument();
  });

  it('puts the four newest stories under the numbers, the lead first', async () => {
    vi.mocked(getHome).mockResolvedValue(stories(story(0), [1, 2, 3, 4]));
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
    });

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { name: 'News and breakdowns' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Story number 0/ })).toHaveAttribute(
      'href',
      '/news/story-0',
    );
    expect(page.getByRole('link', { name: /Story number 3/ })).toBeInTheDocument();
    expect(page.queryByRole('link', { name: /Story number 4/ })).not.toBeInTheDocument();
    expect(page.getByRole('link', { name: 'All stories' })).toHaveAttribute('href', '/news');
  });

  it('opens with the top story before the first ratings import, and does not repeat it below', async () => {
    vi.mocked(getHome).mockResolvedValue(stories(story(0), [1, 2, 3, 4, 5]));

    const page = within(await renderServer(<HomePage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Story number 0');
    expect(page.getAllByRole('link', { name: /Story number 0/ })).toHaveLength(1);
    expect(page.getByRole('link', { name: /Story number 4/ })).toBeInTheDocument();
    expect(page.queryByRole('link', { name: /Story number 5/ })).not.toBeInTheDocument();
  });

  it('names the site for search engines', async () => {
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
    });

    const page = await renderServer(<HomePage />);

    expect(structuredData(page, 'WebSite')).toMatchObject({ name: 'Chins & Chokes' });
  });

  it('opens straight with the question, with no line over it', async () => {
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
    });

    const page = within(await renderServer(<HomePage />));

    const title = page.getByRole('heading', { level: 1 });
    expect(title).toHaveTextContent("Who's the best fighter in the UFC?");
    expect(title.previousElementSibling).toBeNull();
  });

  it('teases the eras, asks which of two peaks was higher and shows the biggest upset', async () => {
    const peak = (name: string, elo: number) => ({
      fighter: aFighter(name),
      elo,
      date: '2026-01-01',
      eventName: 'UFC 1',
    });
    const REIGN = { fighter: aFighter('Jon Jones'), from: 2011, to: 2020, years: 10 };
    const upset = aFight({ slug: 'alves-vs-braga', elo: anElo([1700, 1640], [1500, 1560]) });
    vi.mocked(getFightsHome).mockResolvedValue({
      ...NO_FIGHTS,
      leaders: { fighters: [aRanked('Ilia Topuria')], listed: 1, best: {} },
      era: {
        division: { slug: 'light-heavyweight', name: 'Light Heavyweight', reigns: [REIGN] },
        reign: REIGN,
      },
      question: [peak('Ana Alves', 2726), peak('Bia Braga', 2669)],
      upset,
    });

    const page = within(await renderServer(<HomePage />));

    const era = page.getByRole('link', { name: /Who ruled each division/ });
    expect(era).toHaveAttribute('href', '/eras/light-heavyweight');
    expect(page.getByRole('link', { name: /Who's the fighter\?/ })).toHaveAttribute(
      'href',
      '/daily',
    );
    expect(era).toHaveTextContent(
      'Jon Jones was our No. 1 at light heavyweight for 10 years in a row, 2011 to 2020.',
    );
    expect(page.getByRole('heading', { name: 'Who reached the higher Elo?' })).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Ana Alves' })).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Bia Braga' })).toBeInTheDocument();
    expect(page.queryByText(/2726/)).not.toBeInTheDocument();
    const record = page.getByRole('link', { name: /The biggest upset on record/ });
    expect(record).toHaveAttribute('href', '/records');
    expect(record).toHaveTextContent(
      'Bia Braga beat Ana Alves. Our Elo gave the winner a 35% chance.',
    );
  });

  it('tells search engines what is here, with the name of the site after it', async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toEqual({
      absolute: 'UFC rankings by Elo, and every fight scored round by round | Chins & Chokes',
    });
    expect(metadata.description).toMatch(/^Who's the best fighter in the UFC\?/);
    expect(metadata.alternates?.canonical).toBe('/');
  });
});
