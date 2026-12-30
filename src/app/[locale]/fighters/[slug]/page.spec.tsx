import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type FighterProfile,
  getDivisionTable,
  getFighter,
  getFighterStyle,
  getFightsHub,
  getTitleStretches,
  getSignposts,
  getTeamLinks,
  group,
  linkTeams,
  rating,
} from '@/modules/fights';
import { aBout, anAnalysed, aRating, aStint } from '@/modules/fights/testing/fighter-fixtures';
import {
  aFight,
  aFighter,
  aProfile,
  aRanked,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { styleMap } from '@/modules/fights/domain/style';
import { aStyle } from '@/modules/fights/testing/style-fixtures';
import { getArticlesMentioning } from '@/modules/news';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import { structuredData } from '@/testing/structured-data';
import FighterPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFighter: vi.fn(),
  getDivisionTable: vi.fn(),
  getFighterStyle: vi.fn(async () => null),
  getFightsHub: vi.fn(),
  getSignposts: vi.fn(),
  getTitleStretches: vi.fn(),
  getTeamLinks: vi.fn(),
  linkTeams: vi.fn(),
}));
vi.mock('@/modules/news', () => ({ getArticlesMentioning: vi.fn() }));

const NO_SIGNPOSTS = { divisions: [], eras: [], upsets: [], peaks: [], highest: null };
/** Our lightweight list, in this order. */
const lightweights = (...names: string[]) =>
  rating.toRankings(
    names.map((name, i) => aRanked(name, { divisionRank: i + 1 })),
    '2026-12-12',
  ).divisions[0]!;

/** Bia Braga is corner b, the winner, of every `anAnalysed()`. */
const UNKNOWN = aProfile('Bia Braga');
const agreed = () => anAnalysed({ fight: aFight({ aiDisagrees: false }) });
const RATED = aProfile('Bia Braga', {
  nickname: 'The <Boss>',
  birthDate: '1995-04-03',
  country: 'Brazil',
  heightInches: 66,
  team: 'Nova União',
  record: { wins: 10, losses: 2, draws: 0, noContests: 0, date: '2026-12-01' },
  rating: aRating(),
  gyms: [aStint('Nova União'), aStint('Old Gym', { from: null, current: false })],
  fights: [
    anAnalysed({ elo: { before: 1560, after: 1600 } }),
    anAnalysed({ elo: { before: 1500, after: 1550 } }),
  ],
  bouts: [aBout()],
});

const RANKED = { ...UNKNOWN, rating: aRating({ division: 'Lightweight', divisionRank: 2 }) };

const props = (slug = 'bia-braga') => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve({ locale: 'en' }),
});
const show = async (fighter: FighterProfile) => {
  vi.mocked(getFighter).mockResolvedValue(fighter);
  return within(await renderServer(<FighterPage {...props(fighter.slug)} />));
};
const parts = (page: ReturnType<typeof within>) =>
  within(page.getByRole('navigation', { name: 'On this page' }))
    .getAllByRole('link')
    .map((link) => link.getAttribute('href'));

describe('/fighters/[slug]', () => {
  beforeEach(() => {
    vi.mocked(getDivisionTable).mockResolvedValue(null);
    vi.mocked(getSignposts).mockResolvedValue(NO_SIGNPOSTS);
    vi.mocked(getArticlesMentioning).mockResolvedValue([]);
    vi.mocked(getTitleStretches).mockResolvedValue([]);
    vi.mocked(getTeamLinks).mockResolvedValue([]);
    vi.mocked(linkTeams).mockImplementation(async (teams) =>
      group.linkTeams(teams, new Set(['nova-uniao'])),
    );
  });

  it('shows a rated fighter with the Elo, every fight, the teams and the stats', async () => {
    vi.mocked(getTeamLinks).mockResolvedValue([
      { key: 'nova união', name: 'Nova União', slug: 'nova-uniao' },
    ]);

    const page = await show(RATED);

    expect(getFighter).toHaveBeenCalledWith('bia-braga');
    expect(getTeamLinks).toHaveBeenCalledWith('Nova União');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Bia Braga');
    expect(page.getByRole('heading', { name: 'Every fight' })).toBeInTheDocument();
    expect(
      page.getByText(/What each night was worth in our Elo\..*Fights in other promotions/),
    ).toBeInTheDocument();
    expect(
      page.getByText(/The points and the Elo after use only what had happened/),
    ).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Teams over the years' })).toBeInTheDocument();
    expect(page.getAllByRole('link', { name: 'Nova União' })[0]).toHaveAttribute(
      'href',
      '/teams/nova-uniao',
    );
    expect(parts(page)).toEqual([
      '/compare?a=bia-braga',
      '#elo',
      '#fights',
      '#numbers',
      '#teams',
      '#explore',
    ]);
  });

  it('shows only the name and the way to compare when we know nothing else', async () => {
    const page = await show(UNKNOWN);

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Bia Braga');
    expect(parts(page)).toEqual(['/compare?a=bia-braga']);
    expect(page.queryByRole('heading', { name: /fight/i })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Teams over the years' })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Keep exploring' })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: /Stories about/ })).not.toBeInTheDocument();
  });

  it('lists the fights without Elo talk before the first ratings', async () => {
    const page = await show({ ...UNKNOWN, fights: [agreed()] });

    expect(page.getByRole('heading', { name: 'Every fight' })).toBeInTheDocument();
    expect(page.queryByText(/What each night was worth in our Elo/)).not.toBeInTheDocument();
    expect(page.queryByText(/Fights in other promotions/)).not.toBeInTheDocument();
    expect(page.queryByText(/The points and the Elo after use only/)).not.toBeInTheDocument();
    expect(parts(page)).toEqual(['/compare?a=bia-braga', '#fights', '#numbers']);
  });

  it('leaves the Elo chart out of the parts with a single rated night', async () => {
    const page = await show({ ...RATED, gyms: [], fights: RATED.fights.slice(0, 1) });

    expect(parts(page)).not.toContain('#elo');
    expect(parts(page)).not.toContain('#teams');
  });

  it('folds the older fights when there are many more than ten', async () => {
    const page = await show({
      ...UNKNOWN,
      fights: Array.from({ length: 14 }, agreed),
    });

    expect(page.getByText('Show 4 older fights')).toBeInTheDocument();
  });

  it('shows a few more than ten fights without folding', async () => {
    const page = await show({
      ...UNKNOWN,
      fights: Array.from({ length: 13 }, agreed),
    });

    expect(page.queryByText(/older fights/)).not.toBeInTheDocument();
  });

  it('offers the title fights, the finishes and the losses apart, when the career has them', async () => {
    const page = await show({
      ...UNKNOWN,
      fights: [
        agreed(),
        anAnalysed({ fight: aFight({ winner: 'a', isTitle: true, aiDisagrees: false }) }),
      ],
    });

    const cuts = within(page.getByRole('group', { name: 'Show' })).getAllByRole('button');
    expect(cuts.map((button) => button.getAttribute('aria-label'))).toEqual([
      'All, 2 fights',
      'Title fights, 1 fight',
      'Losses, 1 fight',
    ]);
  });

  it('has no cuts to offer when every fight is alike', async () => {
    const page = await show({ ...UNKNOWN, fights: [agreed(), agreed()] });

    expect(page.queryByRole('group', { name: 'Show' })).not.toBeInTheDocument();
  });

  it('suggests the closest rivals, the ranking and the record list the fighter is on', async () => {
    vi.mocked(getDivisionTable).mockResolvedValue(
      lightweights('Ana Alves', 'Bia Braga', 'Cia Costa'),
    );
    vi.mocked(getSignposts).mockResolvedValue({
      ...NO_SIGNPOSTS,
      peaks: ['ana-alves', 'bia-braga'],
      highest: aFighter('Ana Alves'),
    });

    const page = await show(RANKED);

    expect(getDivisionTable).toHaveBeenCalledWith('lightweight');
    const rival = page.getByRole('link', { name: /Bia Braga vs\. Ana Alves/ });
    expect(rival).toHaveAttribute('href', '/compare/ana-alves-vs-bia-braga');
    expect(rival).toHaveTextContent('Ana Alves is our No. 1.');
    expect(page.getByRole('link', { name: /Bia Braga vs\. Cia Costa/ })).toHaveAttribute(
      'href',
      '/compare/bia-braga-vs-cia-costa',
    );
    const ranking = page.getByRole('link', { name: /Lightweight ranking/ });
    expect(ranking).toHaveTextContent('All 3 fighters, by our Elo.');
    // The top three of the list, the leader of the records and the fighter: each link shows who it is about.
    expect(ranking).toHaveTextContent('AABBCC');
    expect(page.getByRole('link', { name: /No\. 2 on the highest Elo ever/ })).toHaveTextContent(
      'AABB',
    );
    expect(page.getByRole('link', { name: /No\. 2 on the highest Elo ever/ })).toHaveAttribute(
      'href',
      '/records',
    );
  });

  it('links the eras of the division, when it has a page of them', async () => {
    vi.mocked(getDivisionTable).mockResolvedValue(lightweights('Ana Alves', 'Bia Braga'));
    vi.mocked(getSignposts).mockResolvedValue({ ...NO_SIGNPOSTS, eras: ['lightweight'] });

    const page = await show(RANKED);

    const eras = page.getByRole('link', { name: /Lightweight eras/ });
    expect(eras).toHaveAttribute('href', '/eras/lightweight');
    expect(eras).toHaveTextContent(MESSAGES.en.fighter.explore.eras.note);
  });

  it('has no link to the eras of a division without them', async () => {
    vi.mocked(getDivisionTable).mockResolvedValue(lightweights('Ana Alves', 'Bia Braga'));

    const page = await show(RANKED);

    expect(page.queryByRole('link', { name: /Lightweight eras/ })).not.toBeInTheDocument();
  });

  it('asks for no list for a fighter without a place in our ranking', async () => {
    vi.mocked(getDivisionTable).mockClear();

    await show(UNKNOWN);

    expect(getDivisionTable).not.toHaveBeenCalled();
  });

  it.each([
    [1, '1 decision with a different winner.'],
    [2, '2 decisions with a different winner.'],
  ])('links the %i fights where our AI judge disagreed', async (count, note) => {
    const page = await show({
      ...UNKNOWN,
      fights: Array.from({ length: count }, () => anAnalysed()),
    });

    const link = page.getByRole('link', { name: /Where our AI judge disagreed/ });
    expect(link).toHaveAttribute('href', '/fights?fighter=Bia+Braga&show=disagreed#browse');
    expect(link).toHaveTextContent(note);
  });

  it('shows the stories about the fighter', async () => {
    vi.mocked(getArticlesMentioning).mockResolvedValue([aSummary()]);

    const page = await show(UNKNOWN);

    expect(getArticlesMentioning).toHaveBeenCalledWith(['Bia Braga']);
    expect(page.getByRole('heading', { name: 'Stories about Bia Braga' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Gane keeps the belt/ })).toBeInTheDocument();
  });

  it('says where the page is, for search engines', async () => {
    vi.mocked(getFighter).mockResolvedValue(RATED);
    const page = await renderServer(<FighterPage {...props()} />);

    expect(structuredData(page, 'BreadcrumbList')).toMatchObject({
      itemListElement: [{ name: 'Chins & Chokes' }, { name: 'Fighters' }, { name: 'Bia Braga' }],
    });
  });

  it('describes the person for search engines, without what we do not know', async () => {
    const data = async (fighter: FighterProfile) => {
      vi.mocked(getFighter).mockResolvedValue(fighter);
      const container = await renderServer(<FighterPage {...props()} />);
      const script = container.querySelector('script[type="application/ld+json"]');
      return { text: script?.textContent ?? '', json: JSON.parse(script?.textContent ?? '{}') };
    };

    const rated = await data(RATED);
    const unknown = await data(UNKNOWN);

    expect(rated.json.mainEntity).toEqual({
      '@type': 'Person',
      name: 'Bia Braga',
      alternateName: 'The <Boss>',
      birthDate: '1995-04-03',
      nationality: 'Brazil',
      height: '66 in',
      jobTitle: 'Mixed martial artist',
      url: 'http://localhost:3000/fighters/bia-braga',
    });
    expect(rated.text).not.toContain('<');
    expect(unknown.json.mainEntity).toEqual({
      '@type': 'Person',
      name: 'Bia Braga',
      jobTitle: 'Mixed martial artist',
      url: 'http://localhost:3000/fighters/bia-braga',
    });
  });

  it('is not found for a fighter we do not have', async () => {
    vi.mocked(getFighter).mockResolvedValue(null);

    await expect(renderServer(<FighterPage {...props('nobody')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('puts the record and the number of fights in the description', async () => {
    vi.mocked(getFighter).mockResolvedValue(RATED);

    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Bia Braga: record, stats and every fight');
    expect(metadata.description).toMatch(
      /^Bia Braga is 10–2 as a professional\. 2 fights round by round/,
    );
    expect(metadata.alternates?.canonical).toBe('/fighters/bia-braga');
  });

  it('describes a fighter with one fight and no record', async () => {
    vi.mocked(getFighter).mockResolvedValue({ ...UNKNOWN, fights: [agreed()] });

    const metadata = await generateMetadata(props());

    expect(metadata.description).toMatch(/^Bia Braga\. 1 fight round by round/);
  });

  it("takes its words from the table of the reader's language", async () => {
    testLocale.set('pt');

    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe(MESSAGES.pt.fighter.meta.title('Bia Braga'));
  });

  it('has no metadata for a fighter we do not have', async () => {
    vi.mocked(getFighter).mockResolvedValue(null);

    expect(await generateMetadata(props('nobody'))).toEqual({});
  });

  it('prerenders both fighters of each fight of the latest card', async () => {
    const fight = aFight();
    const event = { ...fight.event, fightCount: 1 };
    vi.mocked(getFightsHub).mockResolvedValue({
      events: [event],
      latest: { event, fights: [fight] },
      disagreements: [],
      agreement: { decisions: 0, sameWinner: 0 },
    });

    expect(await generateStaticParams()).toEqual([{ slug: 'ana-alves' }, { slug: 'bia-braga' }]);
  });

  it('prerenders a placeholder before the first card', async () => {
    vi.mocked(getFightsHub).mockResolvedValue({
      events: [],
      latest: null,
      disagreements: [],
      agreement: { decisions: 0, sameWinner: 0 },
    });

    expect(await generateStaticParams()).toEqual([{ slug: 'none' }]);
  });

  it('shades on the chart the days the fighter held a title, and keeps the menu inside the band', async () => {
    vi.mocked(getTitleStretches).mockResolvedValue([
      { division: 'Lightweight', from: '2026-05-09', to: null },
    ]);

    const page = await show(RATED);

    expect(getTitleStretches).toHaveBeenCalledWith('bia-braga');
    expect(page.getByText('Lightweight title, since May 9, 2026')).toBeInTheDocument();
    expect(
      page.getByRole('navigation', { name: 'On this page' }).closest('header'),
    ).toBeInTheDocument();
  });

  it('shows where the fights take place once we saw enough of the fighter', async () => {
    vi.mocked(getFighter).mockResolvedValue(RATED);
    const map = styleMap([aStyle('Bia Braga')], 'bia-braga');
    if (!map) throw new Error('no map');
    vi.mocked(getFighterStyle).mockResolvedValueOnce({ map, closest: null });

    const page = within(await renderServer(<FighterPage {...props()} />));

    expect(page.getByRole('heading', { name: 'Where that control happens' })).toBeInTheDocument();
  });
});
