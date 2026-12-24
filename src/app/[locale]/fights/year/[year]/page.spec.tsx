import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type EventSummary, getFightEvents } from '@/modules/fights';
import { UFC } from '@/modules/fights/testing/in-memory-fight-repository';
import { renderServer } from '@/testing/render-server';
import FightYearPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getFightEvents: vi.fn(),
}));

const CONTENDER = { slug: 'dwcs', shortName: 'Contender Series' };
const ROAD = { slug: 'road-to-ufc', shortName: 'Road to UFC' };

const anEvent = (overrides: Partial<EventSummary> = {}): EventSummary => ({
  slug: 'ufc-2',
  name: 'UFC 2',
  date: '2026-06-13',
  venue: null,
  city: null,
  promotion: UFC,
  fightCount: 12,
  ...overrides,
});

const EVENTS = [
  anEvent({ slug: 'road-4', name: 'Road to UFC 4', date: '2026-09-01', promotion: ROAD }),
  anEvent({ slug: 'dwcs-9', name: 'Contender Series 9', date: '2026-08-11', promotion: CONTENDER }),
  anEvent(),
  anEvent({ slug: 'ufc-1', name: 'UFC 1', date: '2025-05-09' }),
];

const props = (year: string) => ({
  params: Promise.resolve({ locale: 'en', year }),
  searchParams: Promise.resolve({ locale: 'en' }),
});

describe('/fights/year/[year]', () => {
  beforeEach(() => {
    vi.mocked(getFightEvents).mockResolvedValue(EVENTS);
  });

  it('lists the events of the year under their promotion, the UFC first and the others by name', async () => {
    const page = within(await renderServer(<FightYearPage {...props('2026')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Events in 2026');
    expect(
      page.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual([UFC.shortName, CONTENDER.shortName, ROAD.shortName, 'Other years']);
    expect(page.getByRole('link', { name: /UFC 2/ })).toHaveAttribute('href', '/fights/ufc-2');
    expect(page.getByRole('link', { name: /Contender Series 9/ })).toHaveAttribute(
      'href',
      '/fights/dwcs-9',
    );
    expect(page.queryByRole('link', { name: /UFC 1/ })).not.toBeInTheDocument();
  });

  it('links back to every fight and to the other years', async () => {
    const page = within(await renderServer(<FightYearPage {...props('2026')} />));

    expect(page.getByRole('link', { name: 'All fights' })).toHaveAttribute('href', '/fights');
    expect(page.getByRole('link', { name: '2025' })).toHaveAttribute('href', '/fights/year/2025');
  });

  it('is not found for a year with no event', async () => {
    await expect(renderServer(<FightYearPage {...props('1990')} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('describes the year with the number of events', async () => {
    const metadata = await generateMetadata(props('2026'));

    expect(metadata.title).toBe('UFC events in 2026: results and scorecards');
    expect(metadata.description).toContain('All 3 UFC');
    expect(metadata.alternates?.canonical).toBe('/fights/year/2026');
  });

  it('has no metadata for a year with no event', async () => {
    expect(await generateMetadata(props('1990'))).toEqual({});
  });

  it('prerenders every year with an event', async () => {
    expect(await generateStaticParams()).toEqual([{ year: '2026' }, { year: '2025' }]);
  });

  it('prerenders a placeholder before the first event', async () => {
    vi.mocked(getFightEvents).mockResolvedValue([]);

    expect(await generateStaticParams()).toEqual([{ year: 'none' }]);
  });
});
