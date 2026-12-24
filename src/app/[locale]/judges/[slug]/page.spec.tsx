import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getJudge, getJudges } from '@/modules/fights';
import { aFight } from '@/modules/fights/testing/in-memory-fight-repository';
import { A_FIELD, aTally } from '@/modules/fights/testing/judge-fixtures';
import { renderServer } from '@/testing/render-server';
import JudgePage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getJudge: vi.fn(),
  getJudges: vi.fn(),
}));

const props = (slug = 'ann-abel') => ({
  params: Promise.resolve({ locale: 'en', slug }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

/** Braga beat Alves by split decision. */
const SPLIT = aFight({ slug: 'alves-vs-braga' });
const VIEW = { tally: aTally('Ann Abel'), field: A_FIELD, split: [] };
const LIST = { judges: [], field: A_FIELD, total: 0, fights: 0, rounds: 0, enough: 50 };

describe('/judges/[slug]', () => {
  beforeEach(() => {
    vi.mocked(getJudge).mockResolvedValue(VIEW);
  });

  it('shows the numbers of the judge next to all judges together', async () => {
    const page = within(await renderServer(<JudgePage {...props()} />));

    expect(getJudge).toHaveBeenCalledWith('ann-abel');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Ann Abel');
    expect(page.getByText(/100 UFC fights.*300 rounds.*from 2012 to 2026/)).toBeInTheDocument();
    const numbers = within(page.getByRole('list', { name: 'The numbers of Ann Abel' }));
    expect(numbers.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      expect.stringMatching(/^87\.0%.*another official judge.*All judges: 86\.0%/),
      expect.stringMatching(/^84\.0%.*our AI judge.*All judges: 83\.1%/),
      expect.stringMatching(/^5\.0%.*alone.*All judges: 6\.5%/),
    ]);
    expect(page.getByRole('link', { name: 'All judges' })).toHaveAttribute('href', '/judges');
  });

  it('lists the card of the judge on the fights that split the cards', async () => {
    vi.mocked(getJudge).mockResolvedValue({
      ...VIEW,
      split: [
        { fight: SPLIT, card: { a: 29, b: 28 } },
        { fight: aFight({ slug: 'second' }), card: { a: 28, b: 29 } },
        { fight: aFight({ slug: 'third', method: 'decision_majority' }), card: { a: 28, b: 28 } },
      ],
    });

    const page = within(await renderServer(<JudgePage {...props()} />));

    expect(
      page.getByText('3 fights. Had the winner ahead in 1, the loser in 1 and a draw in 1.'),
    ).toBeInTheDocument();
    const links = within(page.getByRole('list', { name: 'Split cards' })).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/fights/ufc-1/alves-vs-braga',
      '/fights/ufc-1/second',
      '/fights/ufc-1/third',
    ]);
    expect(links[0]).toHaveTextContent('Bia Braga beat Ana Alves');
    expect(links[0]).toHaveTextContent('Split decision. UFC 1, May 9, 2026');
    expect(links[0]).toHaveTextContent('29–28 AlvesHad the loser');
    expect(links[1]).toHaveTextContent('29–28 BragaHad the winner');
    expect(links[2]).toHaveTextContent('28–28Had a draw');
  });

  it('shows only the most recent split cards of a busy judge', async () => {
    const split = Array.from({ length: 31 }, () => ({ fight: aFight(), card: { a: 28, b: 29 } }));
    vi.mocked(getJudge).mockResolvedValue({ ...VIEW, split });

    const page = within(await renderServer(<JudgePage {...props()} />));

    expect(
      within(page.getByRole('list', { name: 'Split cards' })).getAllByRole('link'),
    ).toHaveLength(30);
    expect(page.getByText(/31 fights\. Had the winner ahead in 31\./)).toBeInTheDocument();
    expect(page.getByText('The 30 most recent.')).toBeInTheDocument();
  });

  it('says so when the judge never scored a split decision, and warns about few fights', async () => {
    vi.mocked(getJudge).mockResolvedValue({
      ...VIEW,
      tally: aTally('Ann Abel', { fights: 1, rounds: 3, first: '2026-05-09', last: '2026-05-09' }),
    });

    const page = within(await renderServer(<JudgePage {...props()} />));

    expect(page.getByText(/1 UFC fight.*3 rounds.*in 2026/)).toBeInTheDocument();
    expect(page.getByText(/With so few fights/)).toBeInTheDocument();
    expect(page.getByText(/No split or majority decision/)).toBeInTheDocument();
  });

  it('is not found for a judge we do not have', async () => {
    vi.mocked(getJudge).mockResolvedValue(null);

    await expect(renderServer(<JudgePage {...props('nobody')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    await expect(generateMetadata(props('nobody'))).resolves.toEqual({});
  });

  it('describes the judge for search engines', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('Ann Abel: UFC judge by the numbers');
    expect(metadata.description).toBe(
      'Ann Abel scored 100 UFC fights. Same round winner as another official judge 87.0% of the time, and as our AI judge 84.0%.',
    );
    expect(metadata.alternates?.canonical).toBe('/judges/ann-abel');
  });

  it('prerenders the busiest judges, or a placeholder before the first import', async () => {
    vi.mocked(getJudges).mockResolvedValue({
      ...LIST,
      judges: ['A', 'B', 'C', 'D', 'E', 'F'].map((name) => aTally(name)),
    });
    await expect(generateStaticParams()).resolves.toEqual(
      ['a', 'b', 'c', 'd', 'e'].map((slug) => ({ slug })),
    );

    vi.mocked(getJudges).mockResolvedValue(LIST);
    await expect(generateStaticParams()).resolves.toEqual([{ slug: 'none' }]);
  });
});
