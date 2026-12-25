import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type EventSummary,
  type FightSummary,
  getFightEvent,
  getFightEvents,
} from '@/modules/fights';
import { aFight, aFighter, UFC } from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import { structuredData } from '@/testing/structured-data';
import FightEventPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFightEvent: vi.fn(),
  getFightEvents: vi.fn(),
}));

const anEvent = (overrides: Partial<EventSummary> = {}): EventSummary => ({
  slug: 'ufc-1',
  name: 'UFC 1',
  date: '2026-05-09',
  venue: 'T-Mobile Arena',
  city: 'Las Vegas',
  promotion: UFC,
  fightCount: 2,
  ...overrides,
});

const DISPUTED = aFight({ slug: 'alves-vs-braga' });
const CLEAR = aFight({
  slug: 'costa-vs-dias',
  fighters: { a: aFighter('Cia Costa'), b: aFighter('Dani Dias') },
  method: 'decision_unanimous',
  winner: 'a',
  aiDisagrees: false,
});

const card = (fights: readonly FightSummary[], event = anEvent()) => ({ event, fights });
const props = (event = 'ufc-1') => ({
  params: Promise.resolve({ locale: 'en', event }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

describe('/fights/[event]', () => {
  beforeEach(() => {
    vi.mocked(getFightEvent).mockResolvedValue(card([DISPUTED, CLEAR]));
  });

  it('tells search engines what the event is and where the page is', async () => {
    const page = await renderServer(<FightEventPage {...props()} />);

    expect(structuredData(page, 'BreadcrumbList')).toMatchObject({
      itemListElement: [
        { name: 'Chins & Chokes' },
        { name: 'Fights, round by round' },
        { name: 'UFC 1' },
      ],
    });
    expect(structuredData(page, 'SportsEvent')).toMatchObject({ startDate: '2026-05-09' });
  });

  it('shows the card with the day, the place and where our AI judge disagreed', async () => {
    const page = within(await renderServer(<FightEventPage {...props()} />));

    expect(getFightEvent).toHaveBeenCalledWith('ufc-1');
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('UFC 1');
    expect(page.getByText(/May 9, 2026 · T-Mobile Arena, Las Vegas/)).toBeInTheDocument();
    expect(page.getByText('Our AI judge saw a different winner in Alves vs. Braga.')).toBeVisible();
    expect(page.getByRole('link', { name: 'All fights' })).toHaveAttribute('href', '/fights');
    expect(page.getByRole('link', { name: /Cia Costa.*Dani Dias/ })).toHaveAttribute(
      'href',
      '/fights/ufc-1/costa-vs-dias',
    );
  });

  it('leaves out the place we do not know and the note when our AI judge agreed', async () => {
    vi.mocked(getFightEvent).mockResolvedValue(card([CLEAR], anEvent({ venue: null, city: null })));

    const page = within(await renderServer(<FightEventPage {...props()} />));

    expect(page.getByText(/· May 9, 2026$/)).toBeInTheDocument();
    expect(page.queryByText(/saw a different winner/)).not.toBeInTheDocument();
  });

  it('is not found for an event we do not have', async () => {
    vi.mocked(getFightEvent).mockResolvedValue(null);

    await expect(renderServer(<FightEventPage {...props('ufc-0')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('describes the card with the number of fights', async () => {
    const metadata = await generateMetadata(props());

    expect(metadata.title).toBe('UFC 1 scorecards, round by round');
    expect(metadata.description).toContain('All 2 fights from UFC 1 (May 9, 2026)');
    expect(metadata.alternates?.canonical).toBe('/fights/ufc-1');
  });

  it('has no metadata for an event we do not have', async () => {
    vi.mocked(getFightEvent).mockResolvedValue(null);

    expect(await generateMetadata(props('ufc-0'))).toEqual({});
  });

  it('prerenders only the 20 newest cards', async () => {
    vi.mocked(getFightEvents).mockResolvedValue(
      Array.from({ length: 25 }, (_, i) => anEvent({ slug: `ufc-${25 - i}` })),
    );

    const params = await generateStaticParams();

    expect(params).toHaveLength(20);
    expect(params[0]).toEqual({ event: 'ufc-25' });
  });

  it('prerenders a placeholder before the first event', async () => {
    vi.mocked(getFightEvents).mockResolvedValue([]);

    expect(await generateStaticParams()).toEqual([{ event: 'none' }]);
  });
});
