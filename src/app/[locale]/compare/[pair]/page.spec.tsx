import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type FighterProfile, getFighter, getRankings, rating } from '@/modules/fights';
import { anAnalysed, aRating } from '@/modules/fights/testing/fighter-fixtures';
import {
  aFight,
  aFighter,
  aProfile,
  aRanked,
  aRound,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import MatchupPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFighter: vi.fn(),
  getRankings: vi.fn(),
}));

const ANA = aFighter('Ana Alves');
const BIA = aFighter('Bia Braga');
const CIA = aFighter('Cia Costa');
const DANI = aFighter('Dani Dias');

/** Ana and Bia met once (Bia won), and both beat Cia. Ana also beat Dani, whom Bia never fought. */
const MEETING = aFight({ slug: 'alves-vs-braga' });
const ANA_CIA = aFight({ fighters: { a: ANA, b: CIA }, winner: 'a', aiDisagrees: false });
const ANA_DANI = aFight({ fighters: { a: ANA, b: DANI }, winner: 'a', aiDisagrees: false });
const CIA_BIA = aFight({ fighters: { a: CIA, b: BIA }, winner: 'b', aiDisagrees: false });

const ana = (overrides: Partial<FighterProfile> = {}) =>
  aProfile('Ana Alves', {
    rating: aRating({ elo: 1700 }),
    fights: [
      anAnalysed({ fight: MEETING, corner: 'a', elo: { before: 1720, after: 1700 } }),
      anAnalysed({ fight: ANA_CIA, corner: 'a', elo: { before: 1680, after: 1720 } }),
      anAnalysed({ fight: ANA_DANI, corner: 'a' }),
    ],
    ...overrides,
  });
const bia = (overrides: Partial<FighterProfile> = {}) =>
  aProfile('Bia Braga', {
    rating: aRating({ elo: 1500 }),
    fights: [
      anAnalysed({ fight: MEETING, corner: 'b', elo: { before: 1460, after: 1500 } }),
      anAnalysed({ fight: CIA_BIA, corner: 'b', elo: { before: 1440, after: 1460 } }),
    ],
    ...overrides,
  });

/** The fighters we have, by address. */
const have = (...fighters: FighterProfile[]) =>
  vi
    .mocked(getFighter)
    .mockImplementation(async (slug) => fighters.find((f) => f.slug === slug) ?? null);

const props = (pair = 'ana-alves-vs-bia-braga') => ({
  params: Promise.resolve({ locale: 'en', pair }),
  searchParams: Promise.resolve({ locale: 'en' }),
});
const render = async () => within(await renderServer(<MatchupPage {...props()} />));

describe('/compare/[pair]', () => {
  beforeEach(() => {
    have(ana(), bia());
  });

  it('says who our Elo favors, with the chance of each and what to know before trusting it', async () => {
    const page = await render();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Ana Alves vs. Bia Braga');
    expect(page.getByRole('heading', { name: 'Alves is the clear favorite' })).toBeInTheDocument();
    expect(page.getByText('65%').closest('p')).toHaveTextContent('65% chance for Alves, Elo 1700');
    expect(page.getByText('35%').closest('p')).toHaveTextContent('35% chance for Braga, Elo 1500');
    expect(page.getByText(/Alves is 200 Elo points ahead/)).toBeInTheDocument();
    expect(
      page.getByText(/Ana Alves is new to our ranking.*Bia Braga is new to our ranking/),
    ).toBeInTheDocument();
    expect(page.getByText(/The chance comes only from our Elo/)).toHaveTextContent(
      'It is not betting advice.',
    );
    expect(page.getByRole('link', { name: 'Compare two others' })).toHaveAttribute(
      'href',
      '/compare',
    );
  });

  it('fills the side of the second fighter when our Elo favors her', async () => {
    have(ana({ rating: aRating({ elo: 1500 }) }), bia({ rating: aRating({ elo: 1700 }) }));

    const page = await render();

    expect(page.getByRole('heading', { name: 'Braga is the clear favorite' })).toBeInTheDocument();
    expect(page.getByText('35%').closest('p')).not.toHaveClass('bg-lime');
    expect(page.getByText('65%').closest('p')).toHaveClass('bg-lime');
    expect(page.getByRole('heading', { name: 'Two careers in our Elo' })).toBeInTheDocument();
  });

  it('shows the fight between them, the two careers and the opponent they share', async () => {
    const page = await render();

    expect(page.getByRole('heading', { name: 'They already met' })).toBeInTheDocument();
    const meeting = page.getByRole('link', { name: /Braga, split decision/ });
    expect(meeting).toHaveAttribute('href', '/fights/ufc-1/alves-vs-braga');
    expect(meeting).toHaveTextContent(`${MEETING.event.name}, May 9, 2026`);
    expect(page.getByRole('heading', { name: 'Two careers in our Elo' })).toBeInTheDocument();
    const common = page.getByRole('heading', { name: 'One opponent in common' });
    const shared = within(common.parentElement ?? common);
    expect(shared.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Against',
      'Ana Alves',
      'Bia Braga',
    ]);
    expect(shared.getByRole('link', { name: 'Cia Costa' })).toHaveAttribute(
      'href',
      '/fighters/cia-costa',
    );
    expect(shared.queryByRole('link', { name: 'Dani Dias' })).not.toBeInTheDocument();
  });

  it('opens with where the two differ most, then the tape, the latest fights and the way to each part', async () => {
    const tenMinutes = (landed: number) => {
      const rounds = [aRound(1, 'a', { a: { significantLanded: landed } }), aRound(2, 'a')];
      return anAnalysed({ fight: aFight({ rounds }), corner: 'a', rounds });
    };
    have(
      ana({ birthDate: '2001-10-10', fights: [...ana().fights, tenMinutes(80)] }),
      bia({ birthDate: '1990-10-12', fights: [...bia().fights, tenMinutes(30)] }),
    );

    const page = await render();

    const gaps = page.getByRole('heading', { name: 'Where they differ most' });
    const list = within(gaps.parentElement ?? gaps);
    expect(list.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Age11 yearsAlves was born in 2001, Braga in 1990.',
      // The other fights of each dilute the ten minutes above.
      'Volume1.5 vs. 0.8Alves lands 1.5 significant strikes a minute, Braga 0.8.',
    ]);
    expect(page.getByRole('heading', { name: 'Tale of the tape' })).toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Latest fights' })).toBeInTheDocument();
    const nav = within(page.getByRole('navigation', { name: 'On this page' }));
    expect(nav.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '#tape',
      '#meetings',
      '#shared',
      '#latest',
      '#careers',
    ]);
  });

  it('has no list of gaps when nothing sets the two apart, and credits the drawings at the end', async () => {
    const photo = {
      url: '/fighters/ana-alves.webp',
      author: 'Jo Lens',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ana.jpg',
    };
    have(ana({ photo }), bia());

    const page = await render();

    expect(page.queryByRole('heading', { name: 'Where they differ most' })).not.toBeInTheDocument();
    expect(page.getByRole('img', { name: 'Drawing of Ana Alves' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'Jo Lens' })).toHaveAttribute(
      'href',
      'https://commons.wikimedia.org/wiki/File:Ana.jpg',
    );
  });

  it('counts the meetings and the shared opponents when there are several', async () => {
    const rematch = aFight({ slug: 'alves-vs-braga-2' });
    const biaDani = aFight({ fighters: { a: BIA, b: DANI }, winner: 'b' });
    have(
      ana({ fights: [anAnalysed({ fight: rematch, corner: 'a' }), ...ana().fights] }),
      bia({
        fights: [
          anAnalysed({ fight: rematch }),
          anAnalysed({ fight: biaDani, corner: 'a' }),
          ...bia().fights,
        ],
      }),
    );

    const page = await render();

    expect(page.getByRole('heading', { name: 'They already met 2 times' })).toBeInTheDocument();
    expect(page.getByRole('heading', { name: '2 opponents in common' })).toBeInTheDocument();
  });

  it('puts the two side by side without a chance when one has no Elo', async () => {
    have(
      ana({
        fights: [anAnalysed({ fight: ANA_DANI, corner: 'a', elo: { before: 1680, after: 1700 } })],
      }),
      bia({ rating: null, fights: [] }),
    );

    const page = await render();

    expect(page.getByText(/Our Elo needs a rated fight from both/)).toBeInTheDocument();
    expect(page.queryByText(/chance for/)).not.toBeInTheDocument();
    expect(page.queryByText(/The chance comes only from our Elo/)).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Two careers in our Elo' })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: /They already met/ })).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: /in common/ })).not.toBeInTheDocument();
  });

  it('does not compare the Elo of a man and a woman', async () => {
    have(ana({ rating: aRating({ division: "Women's Strawweight" }) }), bia());

    const page = await render();

    expect(page.getByText(/Men and women never meet in the UFC/)).toBeInTheDocument();
    expect(page.queryByText(/chance for/)).not.toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Two careers in our Elo' })).not.toBeInTheDocument();
  });

  it('has nothing to warn about for two established fighters of the same division', async () => {
    const third = { before: 1400, after: 1440 };
    have(
      ana({ fights: [...ana().fights, anAnalysed({ fight: ANA_DANI, corner: 'a', elo: third })] }),
      bia({ fights: [...bia().fights, anAnalysed({ elo: third })] }),
    );

    const page = await render();

    expect(page.getByRole('heading', { name: 'Alves is the clear favorite' })).toBeInTheDocument();
    expect(page.queryByText(/new to our ranking/)).not.toBeInTheDocument();
  });

  it('moves a pair written the other way round to its one address', async () => {
    await expect(
      renderServer(<MatchupPage {...props('bia-braga-vs-ana-alves')} />),
    ).rejects.toMatchObject({
      digest: expect.stringMatching(/;\/compare\/ana-alves-vs-bia-braga;308/),
    });
  });

  it('is not found for an address that is not a pair, without looking anyone up', async () => {
    await expect(renderServer(<MatchupPage {...props('ana-alves')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(getFighter).not.toHaveBeenCalled();
  });

  it('is not found when we do not have one of the two', async () => {
    have(ana());

    await expect(renderServer(<MatchupPage {...props()} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('promises who our Elo favors in the title when there is a chance to show', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Ana Alves vs. Bia Braga: who our Elo favors');
    expect(metadata.description).toContain('Ana Alves and Bia Braga side by side');
    expect(metadata.alternates?.canonical).toBe('/compare/ana-alves-vs-bia-braga');
  });

  it('promises only a side by side in the title when there is no chance', async () => {
    have(ana(), bia({ rating: null, fights: [] }));

    const metadata = await generateMetadata(props('bia-braga-vs-ana-alves'));

    expect(metadata.title).toBe('Bia Braga vs. Ana Alves: side by side');
    expect(metadata.alternates?.canonical).toBe('/compare/ana-alves-vs-bia-braga');
  });

  it('has no metadata for a pair we do not have', async () => {
    expect(await generateMetadata(props('ana-alves-vs-nobody'))).toEqual({});
  });

  it('prerenders our top two of each division that has two', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [
          aRanked('Bia Braga'),
          aRanked('Ana Alves', { divisionRank: 2 }),
          aRanked('Lia Lima', { division: "Women's Strawweight" }),
        ],
        '2026-12-12',
      ),
    );

    expect(await generateStaticParams()).toEqual([{ pair: 'ana-alves-vs-bia-braga' }]);
  });

  it('prerenders a placeholder before the first ratings', async () => {
    vi.mocked(getRankings).mockResolvedValue(null);

    expect(await generateStaticParams()).toEqual([{ pair: 'none' }]);
  });
});
