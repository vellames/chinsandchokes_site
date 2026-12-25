import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type FighterSummary,
  findFighterByName,
  findPath,
  getRankings,
  getStrangePaths,
} from '@/modules/fights';
import { aFight, aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import PathPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  findFighterByName: vi.fn(),
  findPath: vi.fn(),
  getRankings: vi.fn(),
  getStrangePaths: vi.fn(),
}));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));

const aListed = (name: string): FighterSummary => ({
  ...aFighter(name),
  nickname: null,
  record: null,
});
const PEOPLE = ['Ana Alves', 'Bia Braga', 'Cia Costa'].map(aListed);
const beat = (winner: string, loser: string) =>
  aFight({
    fighters: { a: aFighter(winner), b: aFighter(loser) },
    winner: 'a',
    method: 'ko_tko',
    endRound: 1,
  });
const show = async (searchParams: Record<string, string> = {}) =>
  within(
    await renderServer(
      <PathPage
        params={Promise.resolve({ locale: 'en' })}
        searchParams={Promise.resolve(searchParams)}
      />,
    ),
  );
const PAIR = { from: 'ana-alves', to: 'Cia Costa' };

describe('/compare/path', () => {
  beforeEach(() => {
    vi.mocked(getRankings).mockResolvedValue(null);
    vi.mocked(findFighterByName).mockImplementation(async (name) => {
      const found = PEOPLE.filter((f) => f.slug === name || f.name === name);
      return { fighter: found[0] ?? null, choices: name === 'a' ? PEOPLE : found };
    });
    vi.mocked(findPath).mockResolvedValue({
      fights: [beat('Ana Alves', 'Bia Braga'), beat('Bia Braga', 'Cia Costa')],
      met: false,
    });
    vi.mocked(getStrangePaths).mockResolvedValue({
      featured: [
        {
          from: aFighter('Matt Serra'),
          to: aFighter('Jon Jones'),
          steps: 3,
          through: [aFighter('Georges Pierre'), aFighter('Matt Hamill')],
        },
      ],
      surprises: [{ from: 'x', to: 'y' }],
    });
  });

  it('opens on the first strange path, with the boxes filled in', async () => {
    vi.mocked(findFighterByName).mockImplementation(async (name) => {
      const fighter = aListed(name === 'matt-serra' ? 'Matt Serra' : 'Jon Jones');
      return { fighter, choices: [fighter] };
    });

    const page = await show();

    expect(findPath).toHaveBeenCalledWith('matt-serra', 'jon-jones');
    expect(page.getByRole('combobox', { name: 'From' })).toHaveValue('Matt Serra');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Matt Serra beat Jon Jones, in 2 steps',
    );
  });

  it('shows the chain of wins, each with how and where', async () => {
    const page = await show(PAIR);

    expect(findPath).toHaveBeenCalledWith('ana-alves', 'cia-costa');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ana Alves beat Cia Costa, in 2 steps',
    );
    expect(page.getByText(/A chain of 2 wins.*never fought each other/)).toBeInTheDocument();
    const steps = within(page.getByRole('list', { name: 'Path to a win' })).getAllByRole(
      'listitem',
    );
    expect(steps.map((li) => li.textContent)).toEqual([
      expect.stringMatching(/Ana Alves.*beat.*KO\/TKO in round 1.*UFC 1, May 9, 2026/),
      expect.stringMatching(/Bia Braga.*beat/),
      expect.stringMatching(/Cia Costa$/),
    ]);
    expect(page.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
  });

  it('offers the way back when there is no path', async () => {
    vi.mocked(findPath).mockResolvedValue({ fights: null, met: false });

    const page = await show(PAIR);

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'No path from Ana Alves to Cia Costa',
    );
    expect(page.getByRole('link', { name: 'Try the other way around' })).toHaveAttribute(
      'href',
      '/compare/path?from=cia-costa&to=ana-alves',
    );
  });

  it('asks which one when a name means several, and says when it means nobody', async () => {
    const page = await show({ from: 'a', to: 'zzz' });

    expect(findPath).not.toHaveBeenCalled();
    expect(page.getByText('Which “a”?')).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Bia Braga/ })).toHaveAttribute(
      'href',
      '/compare/path?from=bia-braga&to=zzz',
    );
    expect(page.getByText(/No fighter matches “zzz”/)).toBeInTheDocument();
  });

  it('does not look for a path to the same fighter', async () => {
    const page = await show({ from: 'ana-alves', to: 'Ana Alves' });

    expect(findPath).not.toHaveBeenCalled();
    expect(page.getByText(/same fighter twice/)).toBeInTheDocument();
  });

  it('lists more strange paths and has a surprise', async () => {
    const page = await show(PAIR);

    expect(page.getByRole('link', { name: /^Matt Serra to Jon Jones/ })).toHaveAttribute(
      'href',
      '/compare/path?from=matt-serra&to=jon-jones',
    );
    expect(page.getByText('Through Pierre and Hamill')).toBeInTheDocument();
    expect(page.getByText('3 steps')).toBeInTheDocument();
    expect(page.getByRole('button', { name: 'Surprise me' })).toBeInTheDocument();
  });

  it('takes its words from the language of the page, and has a canonical address', async () => {
    testLocale.set('pt');

    const page = await show(PAIR);

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      MESSAGES.pt.path.found.title('Ana Alves', 'Cia Costa', 2),
    );
    expect((await generateMetadata()).alternates?.canonical).toBe('/pt/compare/path');
  });
});
