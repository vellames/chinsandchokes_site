import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { toPage } from '@/application/pagination';
import { type FightSummary, getFightsHub, searchFights } from '@/modules/fights';
import { GetFightsHubUseCase } from '@/modules/fights/application/get-fights-hub.use-case';
import {
  aFight,
  aFighter,
  InMemoryFightRepository,
} from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import FightsPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFightsHub: vi.fn(),
  searchFights: vi.fn(),
}));

const hubOf = (fights: readonly FightSummary[] = []) =>
  new GetFightsHubUseCase(
    new InMemoryFightRepository(fights.map((fight) => aFight(fight))),
  ).execute();

const OLD = aFight({ slug: 'old-fight' });
const EVENT = { ...OLD.event, slug: 'ufc-2', name: 'UFC 2', date: '2026-06-13' };
const DISPUTED = aFight({ slug: 'alves-vs-braga', event: EVENT });
const CLEAR = aFight({
  slug: 'costa-vs-dias',
  event: EVENT,
  fighters: { a: aFighter('Cia Costa'), b: aFighter('Dani Dias') },
  method: 'decision_unanimous',
  winner: 'a',
  aiDisagrees: false,
});
const FIRST_CARD = aFight({
  slug: 'costa-vs-braga',
  event: { ...OLD.event, date: '2025-05-09' },
  fighters: { a: aFighter('Cia Costa'), b: aFighter('Bia Braga') },
  method: 'ko_tko',
  winner: 'a',
  endRound: 2,
  ai: null,
  aiDisagrees: false,
});

const props = (searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en' }),
  searchParams: Promise.resolve(searchParams),
});
const found = (items: readonly FightSummary[], total: number, page = 1) =>
  toPage({ items, total }, page, 40);

describe('/fights', () => {
  beforeEach(async () => {
    vi.mocked(getFightsHub).mockResolvedValue(await hubOf([DISPUTED, CLEAR, FIRST_CARD]));
  });

  it('opens on the latest card, with how often our AI judge agreed', async () => {
    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Every UFC fight since 2025, round by round',
    );
    expect(page.getByText('1 of 2')).toBeInTheDocument();
    expect(page.getByText(/UFC events through Jun 13, 2026/)).toBeInTheDocument();
    expect(page.getByRole('heading', { level: 2, name: 'UFC 2' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /Cia Costa.*Dani Dias/ })).toHaveAttribute(
      'href',
      '/fights/ufc-2/costa-vs-dias',
    );
    expect(page.queryByRole('link', { name: /Cia Costa.*Bia Braga/ })).not.toBeInTheDocument();
    expect(searchFights).not.toHaveBeenCalled();
  });

  it('sends the reader to the closest fights', async () => {
    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.getByRole('link', { name: 'The closest fights ever judged' })).toHaveAttribute(
      'href',
      '/closest-fights',
    );
  });

  it('shows the fights where our AI judge saw a different winner', async () => {
    const page = within(await renderServer(<FightsPage {...props()} />));

    const section = page.getByRole('heading', { name: 'Where it saw a different winner' });
    const card = within(section.parentElement ?? section).getByRole('link');
    expect(card).toHaveAttribute('href', '/fights/ufc-2/alves-vs-braga');
    expect(card).toHaveTextContent('Alves vs. Braga');
    expect(card).toHaveTextContent('Official: Braga, split decision');
    expect(card).toHaveTextContent('Our AI judge: Alves 29–28');
  });

  it('lists the events of the latest year and links to the earlier ones', async () => {
    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.getByRole('heading', { name: '2026 events' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /^UFC 2 ?Jun 13, 2026$/ })).toHaveAttribute(
      'href',
      '/fights/ufc-2',
    );
    expect(page.queryByRole('link', { name: /^UFC 1/ })).not.toBeInTheDocument();
    expect(page.getByRole('heading', { name: 'Earlier years' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: '2025' })).toHaveAttribute('href', '/fights/year/2025');
  });

  it('marks the filter in use and links to the others', async () => {
    const page = within(await renderServer(<FightsPage {...props()} />));

    const filters = within(page.getByRole('list', { name: 'Filter fights' }));
    expect(filters.getByRole('link', { name: 'All fights' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(filters.getByRole('link', { name: 'All fights' })).toHaveAttribute('href', '/fights');
    expect(filters.getByRole('link', { name: 'AI judge disagreed' })).toHaveAttribute(
      'href',
      '/fights?show=disagreed',
    );
    expect(filters.getByRole('link', { name: 'Finishes' })).not.toHaveAttribute('aria-current');
  });

  it('leaves out what there is nothing to say about', async () => {
    vi.mocked(getFightsHub).mockResolvedValue(await hubOf([FIRST_CARD]));

    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.queryByText(/decisions where our AI judge/)).not.toBeInTheDocument();
    expect(
      page.queryByRole('heading', { name: 'Where it saw a different winner' }),
    ).not.toBeInTheDocument();
    expect(page.getByRole('heading', { name: '2025 events' })).toBeInTheDocument();
    expect(page.queryByRole('heading', { name: 'Earlier years' })).not.toBeInTheDocument();
  });

  it('says the breakdowns are on the way before the first card', async () => {
    vi.mocked(getFightsHub).mockResolvedValue(await hubOf());

    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.getByText('Fight breakdowns are on the way')).toBeInTheDocument();
    expect(page.queryByRole('search')).not.toBeInTheDocument();
  });

  it("takes its words from the table of the reader's language", async () => {
    vi.mocked(getFightsHub).mockResolvedValue(await hubOf());
    testLocale.set('pt');

    const page = within(await renderServer(<FightsPage {...props()} />));

    expect(page.getByText(MESSAGES.pt.fights.empty.title)).toBeInTheDocument();
  });

  it('searches by fighter and filter, and keeps both in every link', async () => {
    vi.mocked(searchFights).mockResolvedValue(found([DISPUTED], 81, 2));

    const page = within(
      await renderServer(
        <FightsPage {...props({ fighter: '  ana   alves ', show: 'decisions', page: '2' })} />,
      ),
    );

    expect(searchFights).toHaveBeenCalledWith('ana alves', 'decisions', 2);
    expect(page.getByRole('heading', { name: '81 fights for “ana alves”' })).toBeInTheDocument();
    expect(page.getByRole('searchbox', { name: 'Find a fighter' })).toHaveValue('ana alves');
    expect(page.getByRole('search')).toHaveFormValues({ show: 'decisions' });
    expect(page.getByRole('link', { name: 'Went to the judges' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(page.getByRole('link', { name: 'Finishes' })).toHaveAttribute(
      'href',
      '/fights?fighter=ana+alves&show=finishes',
    );
    expect(page.getByRole('link', { name: /Newer/ })).toHaveAttribute(
      'href',
      '/fights?fighter=ana+alves&show=decisions',
    );
    expect(page.getByRole('link', { name: /Older/ })).toHaveAttribute(
      'href',
      '/fights?fighter=ana+alves&show=decisions&page=3',
    );
  });

  it('names the event of each fight it finds', async () => {
    vi.mocked(searchFights).mockResolvedValue(found([DISPUTED], 1));

    const page = within(await renderServer(<FightsPage {...props({ show: 'disagreed' })} />));

    expect(searchFights).toHaveBeenCalledWith(null, 'disagreed', 1);
    expect(page.getByRole('heading', { name: '1 fight' })).toBeInTheDocument();
    expect(page.getByRole('link', { name: /UFC 2, Jun 13, 2026.*Ana Alves/ })).toHaveAttribute(
      'href',
      '/fights/ufc-2/alves-vs-braga',
    );
    expect(page.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('says so when no fight matches, and offers to start over', async () => {
    vi.mocked(searchFights).mockResolvedValue(found([], 0));

    const page = within(await renderServer(<FightsPage {...props({ fighter: 'zzz' })} />));

    expect(page.getByRole('heading', { name: '0 fights for “zzz”' })).toBeInTheDocument();
    expect(page.getByText(/No UFC fight since 2025 matches/)).toBeInTheDocument();
    expect(page.getByRole('link', { name: 'start over' })).toHaveAttribute('href', '/fights');
  });

  it('is not found for a page that is not a number, without searching', async () => {
    await expect(renderServer(<FightsPage {...props({ page: 'abc' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(searchFights).not.toHaveBeenCalled();
  });

  it('is not found past the last page', async () => {
    vi.mocked(searchFights).mockResolvedValue(null);

    await expect(renderServer(<FightsPage {...props({ page: '99' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('says in the title since when we have fights', async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toBe('UFC fights since 2025, round by round');
    expect(metadata.description).toContain('every UFC fight since 2025.');
    expect(metadata.alternates?.canonical).toBe('/fights');
  });

  it('has a title before the first card too', async () => {
    vi.mocked(getFightsHub).mockResolvedValue(await hubOf());

    const metadata = await generateMetadata();

    expect(metadata.title).toBe('UFC fights, round by round');
    expect(metadata.description).toContain('every UFC fight. Find');
  });
});
